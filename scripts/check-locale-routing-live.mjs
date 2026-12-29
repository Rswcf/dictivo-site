// Live language-routing checks. Usage:
//   node scripts/check-locale-routing-live.mjs https://dictivo.app
//   node scripts/check-locale-routing-live.mjs https://<branch>.dictivo-app.pages.dev --country-override
import { JA_SPEECH_GUIDE_READY } from "../data/ja-speech-to-text-mac-guide.mjs";
import { JA_NO_SUBSCRIPTION_GUIDE_READY } from "../data/ja-no-subscription-guide.mjs";

const base = process.argv[2] || "https://dictivo.app";
const override = process.argv.includes("--country-override");
const CHROME = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";
const GOOGLEBOT = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
const failures = [];

async function visit(path, { headers = {}, country, region, method = "GET" } = {}) {
  const request = { "user-agent": CHROME, accept: "text/html", "sec-fetch-dest": "document", "sec-fetch-site": "none", ...headers };
  if (country) request["x-dictivo-test-country"] = country;
  if (region) request["x-dictivo-test-region"] = region;
  const response = await fetch(new URL(path, base), { method, headers: request, redirect: "manual" });
  const body = method === "HEAD" ? "" : await response.text();
  return { status: response.status, headers: response.headers, body };
}

async function expect(name, pending, assertions) {
  try {
    const problems = assertions(await pending).filter(Boolean);
    if (problems.length) failures.push(`${name}: ${problems.join("; ")}`);
    else console.log(`OK ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
  }
}

// Right after `wrangler pages deploy`, the custom domain can briefly serve the previous deployment.
for (let attempt = 1; attempt <= 12; attempt++) {
  const probe = await visit("/de/").catch(() => null);
  if (probe?.headers.has("x-dictivo-locale-route")) break;
  console.log(`Waiting for the language routing deployment (attempt ${attempt}/12)…`);
  await new Promise((done) => setTimeout(done, 10_000));
}

const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const status = (r, code) => r.status !== code && `status ${r.status} != ${code}`;
const header = (r, name, pattern) => !pattern.test(r.headers.get(name) || "") && `${name}=${r.headers.get(name)} !~ ${pattern}`;
const location = (r, path) => header(r, "location", new RegExp(`^(${escape(base)})?${escape(path)}$`));
const route = (r, reason) => header(r, "x-dictivo-locale-route", new RegExp(`^${escape(reason)}$`));
const noPrompt = (r) => r.body.includes('class="locale-suggestion"') && "unexpected language prompt";
const prompt = (r, locale) => [
  status(r, 200),
  route(r, `suggest:${locale}`),
  !r.body.includes(`<aside class="locale-suggestion" lang="${locale}"`) && `no ${locale} prompt in body`,
  header(r, "cache-control", /^private, no-store$/),
  r.headers.has("etag") && "prompt response has an ETag",
];

await expect("explicit language URL is served", visit("/de/"), (r) => [status(r, 200), route(r, "explicit-locale"), header(r, "content-security-policy", /default-src 'self'/), noPrompt(r)]);
await expect("Traditional Chinese homepage is published", visit("/zh-hant/"), (r) => [status(r, 200), !r.body.includes('<html lang="zh-Hant">') && "missing zh-Hant html lang"]);
await expect("saved choice redirects English entry", visit("/", { headers: { cookie: "dictivo_lang=fr" } }), (r) => [status(r, 302), location(r, "/fr/"), header(r, "cache-control", /no-store/)]);
await expect("saved English choice stays", visit("/", { headers: { cookie: "dictivo_lang=en" } }), (r) => [status(r, 200), route(r, "cookie:en"), noPrompt(r)]);
await expect("deep page follows saved choice", visit("/compare/wispr-flow-alternative/?utm_source=x", { method: "HEAD", headers: { cookie: "dictivo_lang=ja" } }), (r) => [status(r, 302), location(r, "/ja/compare/wispr-flow-alternative/?utm_source=x")]);
await expect("?lang= stores choice", visit("/zh-hant/?lang=zh-hant&utm_source=x"), (r) => [status(r, 302), location(r, "/zh-hant/?utm_source=x"), header(r, "set-cookie", /^dictivo_lang=zh-hant;.*HttpOnly/)]);
await expect("?lang= works on English-only pages", visit("/guides/mac-dictation-benchmark-method/?lang=en", { headers: { "sec-fetch-site": "same-origin" } }), (r) => [status(r, 302), location(r, "/guides/mac-dictation-benchmark-method/"), header(r, "set-cookie", /^dictivo_lang=en;/)]);
await expect("?lang= works on pages outside translated sections", visit("/media-kit/?lang=en", { headers: { "sec-fetch-site": "same-origin" } }), (r) => [status(r, 302), location(r, "/media-kit/"), header(r, "set-cookie", /^dictivo_lang=en;/)]);
await expect("crawler is never redirected", visit("/", { headers: { cookie: "dictivo_lang=fr", "user-agent": GOOGLEBOT } }), (r) => [status(r, 200), route(r, "automated"), noPrompt(r)]);
await expect("internal click is never redirected", visit("/", { headers: { cookie: "dictivo_lang=fr", "sec-fetch-site": "same-origin" } }), (r) => [status(r, 200), route(r, "internal")]);
await expect("checkout stays a static redirect", visit("/checkout/local"), (r) => [status(r, 302), header(r, "location", /^https:\/\/(app\.dictivo\.app\/checkout\/local$|dictivo\.lemonsqueezy\.com\/)/), r.headers.has("x-dictivo-locale-route") && "Function ran on checkout"]);
await expect("billing stays a static redirect", visit("/billing"), (r) => [status(r, 302), header(r, "location", /^https:\/\/app\.dictivo\.app\/billing$/), r.headers.has("x-dictivo-locale-route") && "Function ran on billing"]);
await expect("download stays a static redirect", visit("/download/mac"), (r) => [status(r, 302), header(r, "location", /^https:\/\/api\.dictivo\.app\//)]);
await expect("assets do not invoke the Function", visit("/assets/site.css", { headers: { accept: "text/css", "sec-fetch-dest": "style" } }), (r) => [status(r, 200), r.headers.has("x-dictivo-locale-route") && "Function ran on asset"]);
await expect("slash canonicalization still works", visit("/de"), (r) => [status(r, 308), location(r, "/de/")]);

if (override) {
  const redirects = [
    ["DE", "", "", "/", "/de/"], ["CH", "", "", "/", "/de/"], ["CH", "", "fr-CH", "/", "/fr/"], ["CA", "QC", "", "/", "/fr/"],
    ["SN", "", "", "/", "/fr/"], ["PF", "", "", "/", "/fr/"], ["MX", "", "", "/", "/es/"], ["BR", "", "", "/", "/pt/"],
    ["AO", "", "", "/", "/pt/"], ["CN", "", "", "/", "/zh/"], ["TW", "", "", "/", "/zh-hant/"], ["HK", "", "", "/", "/zh-hant/"],
    ["MO", "", "", "/", "/zh-hant/"], ["SG", "", "zh-CN", "/", "/zh/"], ["JP", "", "", "/", "/ja/"], ["KR", "", "", "/", "/ko/"],
    ["JP", "", "", "/guides/first-local-dictation/", "/ja/guides/first-local-dictation/"],
    ["JP", "", "", "/guides/mac-dictation-not-working/", "/ja/guides/mac-dictation-not-working/"],
    ["JP", "", "", "/guides/mac-dictation-shortcut/", "/ja/guides/mac-dictation-shortcut/"],
    // The Japanese answer guides (Batch B3) are routed once they are built.
    ...(JA_SPEECH_GUIDE_READY ? [["JP", "", "", "/guides/best-speech-to-text-apps-for-mac/", "/ja/guides/best-speech-to-text-apps-for-mac/"]] : []),
    ...(JA_NO_SUBSCRIPTION_GUIDE_READY ? [["JP", "", "", "/guides/mac-dictation-app-no-subscription/", "/ja/guides/mac-dictation-app-no-subscription/"]] : []),
    ["DE", "", "", "/guides/mac-dictation-app-no-subscription/", "/de/guides/mac-dictation-app-no-subscription/"],
    ["TW", "", "", "/privacy/where-dictation-audio-goes/", "/zh-hant/privacy/where-dictation-audio-goes/"],
  ];
  for (const [country, region, acceptLanguage, path, target] of redirects) {
    const label = `${country}${region ? `-${region}` : ""}${acceptLanguage ? ` (${acceptLanguage})` : ""} ${path} → ${target}`;
    await expect(label, visit(path, { country, region, headers: acceptLanguage ? { "accept-language": acceptLanguage } : {} }), (r) => [status(r, 302), location(r, target)]);
  }

  const stays = [["CA", "/"], ["SG", "/"], ["US", "/"], ["GB", "/"], ["IN", "/"], ["XX", "/"], ["FR", "/de/"], ["DE", "/about/"], ["DE", "/guides/first-local-dictation/"], ["DE", "/guides/mac-dictation-not-working/"], ["DE", "/guides/mac-dictation-shortcut/"], ["DE", "/guides/best-speech-to-text-apps-for-mac/"]];
  for (const [country, path] of stays) {
    await expect(`${country} ${path} stays`, visit(path, { country }), (r) => [status(r, 200), noPrompt(r)]);
  }
  // English-only pages are not in the routing map, so the Function passes them through.
  await expect("DE /pricing/ stays on the English-only page", visit("/pricing/", { country: "DE" }), (r) => [status(r, 200), route(r, "unmapped"), noPrompt(r)]);

  const prompts = [["FR", "", "fr"], ["AT", "", "de"], ["BE", "", "nl"], ["BE", "fr-BE", "fr"], ["LU", "", "fr"], ["ES", "", "es"], ["IT", "", "it"], ["NL", "", "nl"], ["PT", "", "pt"], ["LI", "", "de"], ["RE", "", "fr"]];
  for (const [country, acceptLanguage, locale] of prompts) {
    await expect(`${country}${acceptLanguage ? ` (${acceptLanguage})` : ""} / prompts ${locale}`, visit("/", { country, headers: acceptLanguage ? { "accept-language": acceptLanguage } : {} }), (r) => prompt(r, locale));
  }
  await expect("FR internal click still prompts", visit("/compare/", { country: "FR", headers: { "sec-fetch-site": "same-origin" } }), (r) => prompt(r, "fr"));
  await expect("FR prompt ignores conditional requests", visit("/", { country: "FR", headers: { "if-none-match": "*" } }), (r) => prompt(r, "fr"));
  await expect("FR after accepting redirects", visit("/", { country: "FR", headers: { cookie: "dictivo_lang=fr" } }), (r) => [status(r, 302), location(r, "/fr/")]);
  await expect("FR after staying in English", visit("/", { country: "FR", headers: { cookie: "dictivo_lang=en" } }), (r) => [status(r, 200), route(r, "cookie:en"), noPrompt(r)]);
  await expect("FR crawler sees no prompt", visit("/", { country: "FR", headers: { "user-agent": GOOGLEBOT } }), (r) => [status(r, 200), noPrompt(r)]);
} else {
  const plain = await visit("/");
  await expect("test country header is ignored in production", visit("/", { country: "JP" }), (r) => [
    r.status !== plain.status && `status ${r.status} != ${plain.status}`,
    r.headers.get("x-dictivo-locale-route") !== plain.headers.get("x-dictivo-locale-route") && "route header differs",
  ]);
}

if (failures.length) {
  console.error(`Language routing check failed:\n${failures.map((line) => `  - ${line}`).join("\n")}`);
  process.exit(1);
}
console.log(`Language routing check passed against ${base}.`);
