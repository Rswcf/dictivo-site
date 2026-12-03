import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkoutTargetError } from "../../scripts/lib/checkout-target.mjs";
import { FETCH_TIMEOUT_MS, allowedCheckoutHost, buildTargetsWorker, checkCheckoutLive, probeRoute, probeWorkerHealth } from "../../scripts/check-checkout-live.mjs";

// Payment migration (2026-12): the three checkout routes and /billing point to the
// checkout Worker on app.dictivo.app. The Worker picks the processor, so the site
// needs no change at the switch. A lemonsqueezy.com target stays valid for rollback.
const root = new URL("../../", import.meta.url).pathname;
const ROUTES = ["/checkout/local", "/checkout/cloud-fast", "/checkout/local-renewal"];

test("every checkout route and /billing redirect to the checkout Worker with a 302", () => {
  const lines = readFileSync(`${root}dist/_redirects`, "utf8").split("\n");
  for (const route of ROUTES) assert.ok(lines.includes(`${route} https://app.dictivo.app${route} 302`), route);
  assert.ok(lines.includes("/billing https://app.dictivo.app/billing 302"));
  assert.ok(lines.includes("/billing/ https://app.dictivo.app/billing 302"));
  // The target carries no query, so Pages keeps the visitor's query string
  // (checkout[custom][claim_nonce], checkout[custom][channel], app).
  for (const line of lines.filter((item) => /^\/(checkout|billing)/.test(item))) assert.ok(!line.split(" ")[1].includes("?"), line);
});

test("the root _redirects still holds only the three checkout lines", () => {
  const rules = readFileSync(`${root}_redirects`, "utf8").split("\n").filter((line) => line.trim() && !line.startsWith("#"));
  assert.deepEqual(rules.map((line) => line.split(" ")[0]), ROUTES);
});

test("a checkout target is the Worker route itself or a Lemon Squeezy URL", () => {
  for (const route of ROUTES) assert.equal(checkoutTargetError(route, `https://app.dictivo.app${route}`), null, route);
  assert.equal(checkoutTargetError("/checkout/local", "https://dictivo.lemonsqueezy.com/checkout/buy/d4cb72ba"), null);
  for (const bad of [
    "https://app.dictivo.app/checkout/cloud-fast",
    "https://app.dictivo.app/checkout/local?x=1",
    "http://app.dictivo.app/checkout/local",
    "https://checkout.stripe.com/c/pay/cs_live_x",
    "https://evil.example/checkout/local",
    "https://lemonsqueezy.com.evil.example/checkout/buy/x",
    "https://user:pw@app.dictivo.app/checkout/local",
    "https://app.dictivo.app/checkout/local#x",
    "not a url",
  ]) assert.ok(checkoutTargetError("/checkout/local", bad), bad);
});

test("the live check allows only the Worker, Stripe checkout and Lemon Squeezy", () => {
  for (const host of ["app.dictivo.app", "checkout.stripe.com", "dictivo.lemonsqueezy.com"]) assert.ok(allowedCheckoutHost(host), host);
  for (const host of ["dictivo.app", "evil.example", "lemonsqueezy.com.evil.example", "stripe.com"]) assert.ok(!allowedCheckoutHost(host), host);
});

// A fake fetch: tests never call the network.
function fakeFetch(answers) {
  const calls = [];
  const impl = async (url) => {
    calls.push(url);
    const answer = answers[url];
    if (!answer) throw new Error(`unexpected request ${url}`);
    const headers = new Headers(answer.headers || {});
    return { status: answer.status, headers, json: async () => answer.json };
  };
  return { impl, calls };
}

test("a 302 to the Worker passes without requesting the Worker route", async () => {
  const { impl, calls } = fakeFetch({
    "https://dictivo.app/checkout/local": { status: 302, headers: { location: "https://app.dictivo.app/checkout/local" } },
  });
  const result = await probeRoute(impl, "local", "https://dictivo.app/checkout/local");
  assert.equal(result.verdict, "pass");
  assert.deepEqual(calls, ["https://dictivo.app/checkout/local"]);
});

test("a redirect to another host, a 404 or a 200 page fails", async () => {
  for (const [answer, reason] of [
    [{ status: 302, headers: { location: "https://evil.example/pay" } }, "other host"],
    [{ status: 302 }, "no Location"],
    [{ status: 404 }, "404"],
    [{ status: 200 }, "page instead of redirect"],
  ]) {
    const { impl } = fakeFetch({ "https://dictivo.app/checkout/local": answer });
    assert.equal((await probeRoute(impl, "local", "https://dictivo.app/checkout/local")).verdict, "fail", reason);
  }
});

test("a bot wall or an outage on the first hop only warns", async () => {
  for (const status of [301, 403, 429, 500, 503]) {
    const { impl } = fakeFetch({ "https://dictivo.app/checkout/local": { status, headers: { location: "https://app.dictivo.app/checkout/local" } } });
    assert.equal((await probeRoute(impl, "local", "https://dictivo.app/checkout/local")).verdict, "inconclusive", status);
  }
});

test("the pending placeholder passes", async () => {
  const { impl } = fakeFetch({ "https://dictivo.app/checkout/local": { status: 302, headers: { location: "/#checkout-local-pending" } } });
  assert.equal((await probeRoute(impl, "local", "https://dictivo.app/checkout/local")).verdict, "pass");
});

test("a Lemon Squeezy target is followed with cookie replay", async () => {
  const { impl, calls } = fakeFetch({
    "https://dictivo.app/checkout/local": { status: 302, headers: { location: "https://dictivo.lemonsqueezy.com/checkout/buy/x" } },
    "https://dictivo.lemonsqueezy.com/checkout/buy/x": { status: 302, headers: { location: "/checkout", "set-cookie": "cart=1; Path=/" } },
    "https://dictivo.lemonsqueezy.com/checkout": { status: 200 },
  });
  assert.equal((await probeRoute(impl, "local", "https://dictivo.app/checkout/local")).verdict, "pass");
  assert.equal(calls.length, 3);
});

test("the Worker health check passes when ready and fails when not ready, 404 or 5xx", async () => {
  const url = "https://app.dictivo.app/checkout/health";
  const ok = await probeWorkerHealth(fakeFetch({ [url]: { status: 200, json: { ok: true, mode: "lemon", ready: true } } }).impl);
  assert.equal(ok.verdict, "pass");
  assert.equal(ok.mode, "lemon");
  const notReady = await probeWorkerHealth(fakeFetch({ [url]: { status: 200, json: { ok: true, mode: "stripe", ready: false } } }).impl);
  assert.equal(notReady.verdict, "fail");
  for (const status of [404, 410]) assert.equal((await probeWorkerHealth(fakeFetch({ [url]: { status } }).impl, url, fast)).verdict, "fail", status);
});

const fast = { backoffMs: 0 };

// A fetch that answers a sequence for one URL; "throw" stands for a network error or timeout.
function sequenceFetch(url, sequence) {
  const calls = [];
  const impl = async (target, init) => {
    calls.push({ target, init });
    assert.equal(target, url);
    const next = sequence[Math.min(calls.length - 1, sequence.length - 1)];
    if (next === "throw") throw new DOMException("The operation was aborted due to timeout", "TimeoutError");
    return { status: next.status, headers: new Headers(), json: async () => next.json };
  };
  return { impl, calls };
}

test("a 5xx or timeout on health is retried 3 times, then only warns", async () => {
  const url = "https://app.dictivo.app/checkout/health";
  for (const answer of [{ status: 500 }, { status: 503 }, "throw"]) {
    const { impl, calls } = sequenceFetch(url, [answer]);
    const result = await probeWorkerHealth(impl, url, fast);
    assert.equal(result.verdict, "inconclusive", JSON.stringify(answer));
    assert.equal(calls.length, 3);
  }
});

test("health recovers on a retry and stops retrying on a definite answer", async () => {
  const url = "https://app.dictivo.app/checkout/health";
  const recovered = sequenceFetch(url, [{ status: 503 }, "throw", { status: 200, json: { ok: true, mode: "lemon", ready: true } }]);
  assert.equal((await probeWorkerHealth(recovered.impl, url, fast)).verdict, "pass");
  assert.equal(recovered.calls.length, 3);
  const missing = sequenceFetch(url, [{ status: 503 }, { status: 404 }]);
  assert.equal((await probeWorkerHealth(missing.impl, url, fast)).verdict, "fail");
  assert.equal(missing.calls.length, 2);
  const notReady = sequenceFetch(url, [{ status: 200, json: { ok: true, mode: "stripe", ready: false } }]);
  assert.equal((await probeWorkerHealth(notReady.impl, url, fast)).verdict, "fail");
  assert.equal(notReady.calls.length, 1);
});

test("every request carries a 10-second timeout", async () => {
  assert.equal(FETCH_TIMEOUT_MS, 10_000);
  const url = "https://app.dictivo.app/checkout/health";
  const { impl, calls } = sequenceFetch(url, [{ status: 200, json: { ready: true } }]);
  await probeWorkerHealth(impl, url, fast);
  assert.ok(calls[0].init.signal instanceof AbortSignal);
  const route = fakeFetch({ "https://dictivo.app/checkout/local": { status: 302, headers: { location: "https://app.dictivo.app/checkout/local" } } });
  let seen = null;
  await probeRoute(async (target, init) => { seen = init; return route.impl(target, init); }, "local", "https://dictivo.app/checkout/local");
  assert.ok(seen.signal instanceof AbortSignal);
});

test("a Worker outage during a deploy warns instead of blocking it", async () => {
  const answers = { "https://app.dictivo.app/checkout/health": { status: 502 } };
  for (const route of ROUTES) answers[`https://dictivo.app${route}`] = { status: 302, headers: { location: `https://app.dictivo.app${route}` } };
  const quiet = { log() {}, warn() {}, error() {} };
  assert.equal(await checkCheckoutLive(fakeFetch(answers).impl, quiet, { shipsWorker: true, backoffMs: 0 }), true);
});

test("the full live check asks the Worker only for /checkout/health", async () => {
  const answers = { "https://app.dictivo.app/checkout/health": { status: 200, json: { ok: true, mode: "stripe", ready: true } } };
  for (const route of ROUTES) answers[`https://dictivo.app${route}`] = { status: 302, headers: { location: `https://app.dictivo.app${route}` } };
  const { impl, calls } = fakeFetch(answers);
  const quiet = { log() {}, warn() {}, error() {} };
  assert.equal(await checkCheckoutLive(impl, quiet), true);
  assert.deepEqual(calls.filter((url) => url.startsWith("https://app.dictivo.app/")), ["https://app.dictivo.app/checkout/health"]);
});

// The check runs before the deploy. When the build in dist/ targets the Worker, the Worker
// must answer /checkout/health even while production still redirects to Lemon Squeezy.
test("the health check runs for a build that targets the Worker, whatever production shows", async () => {
  assert.equal(buildTargetsWorker(readFileSync(`${root}dist/_redirects`, "utf8")), true);
  assert.equal(buildTargetsWorker("/checkout/local https://dictivo.lemonsqueezy.com/checkout/buy/x 302\n"), false);
  const answers = {};
  for (const route of ROUTES) answers[`https://dictivo.app${route}`] = { status: 302, headers: { location: "https://dictivo.lemonsqueezy.com/checkout/buy/x" } };
  answers["https://dictivo.lemonsqueezy.com/checkout/buy/x"] = { status: 200 };
  const quiet = { log() {}, warn() {}, error() {} };
  const missing = fakeFetch({ ...answers, "https://app.dictivo.app/checkout/health": { status: 404 } });
  assert.equal(await checkCheckoutLive(missing.impl, quiet, { shipsWorker: true, backoffMs: 0 }), false, "Worker not deployed");
  const unused = fakeFetch(answers);
  assert.equal(await checkCheckoutLive(unused.impl, quiet), true, "Lemon Squeezy build needs no Worker");
  assert.ok(!unused.calls.some((url) => url.startsWith("https://app.dictivo.app/")));
});

test("robots.txt keeps every crawler out of /checkout/", () => {
  const robots = readFileSync(`${root}dist/robots.txt`, "utf8");
  const groups = robots.split(/\n\s*\n/).filter((group) => /^User-agent:/m.test(group));
  assert.ok(groups.length > 0);
  for (const group of groups) assert.match(group, /^Disallow: \/checkout\/$/m, group.split("\n")[0]);
});
