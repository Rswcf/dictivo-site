// Live probe of the public checkout routes. The deploy workflow runs it after
// the tests; it calls production, so do not run it from tests.
//
// First hop: dictivo.app/checkout/<route> must answer 302/303 to an allowed host
// (or to a same-site pending anchor).
// - app.dictivo.app (the checkout Worker): do NOT request the Worker's route. In
//   "stripe" mode each request creates a checkout session and uses the rate
//   limit, and this check runs on every deploy and once a day. Request
//   GET /checkout/health instead, which creates nothing.
// - *.lemonsqueezy.com (rollback target): follow the chain with cookie replay.
//   Lemon Squeezy stores the cart in a cookie set on the 302, so a cookie-less
//   client lands on a bare /checkout and gets 404 on every store.
// - checkout.stripe.com: accepted, not followed.
// When the build in dist/ sends a route to the Worker, /checkout/health is also
// checked, even while production still shows the old targets (the check runs
// before the deploy). Fails only on a definitive dead end: 404/410, a page
// instead of a redirect, a redirect loop, a disallowed host, a missing Location,
// or a Worker health route that is missing (404/410) or not ready. Network
// errors, timeouts (10 s per request), 5xx and bot walls only warn.

import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { isLemonSqueezyHost } from "./lib/checkout-target.mjs";

export const ROUTES = [
  ["local", "https://dictivo.app/checkout/local"],
  ["cloud-fast", "https://dictivo.app/checkout/cloud-fast"],
  ["local-renewal", "https://dictivo.app/checkout/local-renewal"],
];

export const WORKER_HEALTH_URL = "https://app.dictivo.app/checkout/health";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

export function allowedCheckoutHost(hostname) {
  return hostname === "app.dictivo.app" || hostname === "checkout.stripe.com" || isLemonSqueezyHost(hostname);
}

export const FETCH_TIMEOUT_MS = 10_000;
const HEALTH_ATTEMPTS = 3;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

const isRedirect = (status) => status >= 300 && status < 400;

async function get(fetchImpl, url, cookies) {
  const cookieHeader = cookies ? [...cookies.entries()].map(([k, v]) => `${k}=${v}`).join("; ") : "";
  return fetchImpl(url, {
    redirect: "manual",
    headers: { "user-agent": UA, ...(cookieHeader ? { cookie: cookieHeader } : {}) },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
}

async function followLemonSqueezy(fetchImpl, label, startUrl) {
  let url = startUrl;
  const cookies = new Map();
  for (let hop = 0; hop < 8; hop += 1) {
    let res;
    try {
      res = await get(fetchImpl, url, cookies);
    } catch (error) {
      return { label, url, status: 0, verdict: "inconclusive", error: String(error) };
    }
    for (const raw of res.headers.getSetCookie?.() ?? []) {
      const [pair] = raw.split(";");
      const eq = pair.indexOf("=");
      if (eq > 0) cookies.set(pair.slice(0, eq).trim(), pair.slice(eq + 1).trim());
    }
    if (isRedirect(res.status)) {
      const location = res.headers.get("location");
      if (!location) return { label, url, status: res.status, verdict: "fail", reason: "redirect without Location" };
      url = new URL(location, url).toString();
      continue;
    }
    if (res.status === 200) return { label, url, status: 200, verdict: "pass" };
    if (res.status === 404 || res.status === 410) return { label, url, status: res.status, verdict: "fail" };
    return { label, url, status: res.status, verdict: "inconclusive" };
  }
  return { label, url, status: 0, verdict: "fail", reason: "redirect loop" };
}

// Checks one public route. Never requests a checkout route on the Worker.
export async function probeRoute(fetchImpl, label, startUrl) {
  let res;
  try {
    res = await get(fetchImpl, startUrl);
  } catch (error) {
    return { label, url: startUrl, status: 0, verdict: "inconclusive", error: String(error) };
  }
  if (res.status === 404 || res.status === 410) return { label, url: startUrl, status: res.status, verdict: "fail" };
  if (res.status >= 200 && res.status < 300) {
    return { label, url: startUrl, status: res.status, verdict: "fail", reason: "a page instead of a redirect" };
  }
  if (res.status !== 302 && res.status !== 303) {
    // 403, 429, 5xx, 301: a bot wall or an outage, not proof of a dead route.
    return { label, url: startUrl, status: res.status, verdict: "inconclusive", reason: "expected a 302 or 303 redirect" };
  }
  const location = res.headers.get("location");
  if (!location) return { label, url: startUrl, status: res.status, verdict: "fail", reason: "redirect without Location" };
  const target = new URL(location, startUrl);
  // The --pending placeholder of set-*-checkout.mjs is a same-site anchor.
  if (target.origin === new URL(startUrl).origin) {
    return { label, url: target.toString(), status: res.status, verdict: "pass", pending: true };
  }
  if (target.protocol !== "https:" || !allowedCheckoutHost(target.hostname)) {
    return { label, url: target.toString(), status: res.status, verdict: "fail", reason: "redirect to a host that is not allowed" };
  }
  if (target.hostname === "app.dictivo.app") {
    return { label, url: target.toString(), status: res.status, verdict: "pass", worker: true };
  }
  if (isLemonSqueezyHost(target.hostname)) return followLemonSqueezy(fetchImpl, label, target.toString());
  return { label, url: target.toString(), status: res.status, verdict: "pass" };
}

// GET /checkout/health on the Worker. It reports the mode and creates nothing.
// A network error, timeout or 5xx is retried (3 attempts, short backoff) and then
// only warns, like the public routes, so a Worker blip cannot block an unrelated
// site deploy. A 404/410 (route missing) or "ready": false (misconfigured) fails.
export async function probeWorkerHealth(fetchImpl, url = WORKER_HEALTH_URL, { backoffMs = 1000 } = {}) {
  let res;
  let lastError = null;
  for (let attempt = 1; attempt <= HEALTH_ATTEMPTS; attempt += 1) {
    lastError = null;
    try {
      res = await get(fetchImpl, url);
    } catch (error) {
      res = null;
      lastError = String(error);
    }
    if (res && res.status < 500) break;
    if (attempt < HEALTH_ATTEMPTS) await sleep(backoffMs * attempt);
  }
  if (!res) return { label: "worker-health", url, status: 0, verdict: "inconclusive", error: lastError };
  if (res.status !== 200) {
    const verdict = res.status === 404 || res.status === 410 ? "fail" : "inconclusive";
    return { label: "worker-health", url, status: res.status, verdict };
  }
  // Body: {"ok":true,"mode":"lemon"|"stripe"|"stripe-only",...,"ready":bool}.
  // "ready" is false when the current mode lacks a key, price or buy URL; the
  // Worker then answers every checkout route with 503.
  let body = null;
  try {
    body = await res.json();
  } catch {
    return { label: "worker-health", url, status: 200, verdict: "inconclusive", reason: "answer is not JSON" };
  }
  const mode = body?.mode ?? null;
  if (body?.ready === false) {
    return { label: "worker-health", url, status: 200, verdict: "fail", mode, reason: `mode ${mode} is not ready (missing configuration)` };
  }
  return { label: "worker-health", url, status: 200, verdict: "pass", mode };
}

// True when the build about to be deployed sends a checkout route to the Worker.
// The check runs before the deploy, so production may still show the previous
// targets; the Worker must be healthy for the build that is being shipped.
export function buildTargetsWorker(redirectsText) {
  return redirectsText
    .split(/\r?\n/)
    .some((line) => /^\/checkout\/\S+\s+https:\/\/app\.dictivo\.app\//.test(line.trim()));
}

export async function checkCheckoutLive(fetchImpl = fetch, log = console, { shipsWorker = false, backoffMs } = {}) {
  const results = [];
  for (const [label, route] of ROUTES) results.push(await probeRoute(fetchImpl, label, route));
  if (shipsWorker || results.some((result) => result.worker)) results.push(await probeWorkerHealth(fetchImpl, WORKER_HEALTH_URL, { backoffMs }));
  let failed = false;
  for (const result of results) {
    const detail = result.reason || result.error || "";
    if (result.verdict === "fail") {
      failed = true;
      log.error(`FAIL ${result.label}: ${result.status} at ${result.url}${detail ? ` (${detail})` : ""} — checkout appears dead.`);
    } else if (result.verdict === "inconclusive") {
      log.warn(`WARN ${result.label}: ${result.status} at ${result.url} — inconclusive${detail ? ` (${detail})` : " (bot mitigation?)"}, not failing.`);
    } else if (result.label === "worker-health") {
      log.log(`OK worker-health: ${result.url}${result.mode ? ` (mode ${result.mode})` : ""}.`);
    } else if (result.pending) {
      log.log(`OK ${result.label}: checkout is pending (${result.url}).`);
    } else if (result.worker) {
      log.log(`OK ${result.label}: ${result.status} to the checkout Worker (${result.url}), not followed.`);
    } else {
      log.log(`OK ${result.label}: checkout renders (${result.url}).`);
    }
  }
  return !failed;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const builtRedirects = resolve(new URL("..", import.meta.url).pathname, "dist/_redirects");
  const shipsWorker = existsSync(builtRedirects) && buildTargetsWorker(readFileSync(builtRedirects, "utf8"));
  if (!(await checkCheckoutLive(fetch, console, { shipsWorker }))) process.exit(1);
}
