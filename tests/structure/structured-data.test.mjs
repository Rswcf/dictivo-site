import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { LOCALES } from "../../data/site-content.mjs";
import { LOCAL_OFFER, introOfferActive } from "../../data/local-offer.mjs";
import { COMPARE_PAGES } from "../../data/compare-pages.mjs";
import { firstPublished } from "../../data/first-published.mjs";
import { JA_SPEECH_GUIDE_READY } from "../../data/ja-speech-to-text-mac-guide.mjs";
import { JA_NO_SUBSCRIPTION_GUIDE_READY } from "../../data/ja-no-subscription-guide.mjs";
import { readyDocsEntries } from "../../data/docs-index.mjs";

const dist = new URL("../../dist/", import.meta.url).pathname;
const ORG_ID = "https://dictivo.app/#org";
const SAME_AS = ["https://www.producthunt.com/products/dictivo", "https://trustmrr.com/startup/dictivo"];
const HOME_LABELS = { en: "Home", de: "Startseite", fr: "Accueil", es: "Inicio", it: "Home", nl: "Home", pt: "Início", zh: "首页", "zh-hant": "首頁", ja: "ホーム", ko: "홈" };

const files = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? files(path) : [path];
});
const htmlFiles = () => files(dist).filter((path) => path.endsWith(".html"));
const nodes = (file) => [...readFileSync(file, "utf8").matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .flatMap(([, json]) => [JSON.parse(json)].flat());
const walk = (value, visit, key = "") => {
  if (Array.isArray(value)) value.forEach((item) => walk(item, visit, key));
  else if (value && typeof value === "object") {
    visit(value, key);
    Object.entries(value).forEach(([child, item]) => walk(item, visit, child));
  }
};
const prefix = (code) => (code === "en" ? "" : `${code}/`);
const release = JSON.parse(readFileSync(new URL("../../data/release.json", import.meta.url), "utf8"));
const windows = release.publicWindowsDownloads === true && Boolean(release.windows?.exe?.url && release.windows?.msi?.url);
const page = (path) => `${dist}${path}`;

const LOGO = { "@type": "ImageObject", "@id": "https://dictivo.app/#logo", url: "https://dictivo.app/assets/favicon.svg", contentUrl: "https://dictivo.app/assets/favicon.svg", caption: "Dictivo" };
const ARTICLE_TYPES = new Set(["Article", "TechArticle", "BlogPosting", "NewsArticle"]);
const isArticle = (value) => [value["@type"]].flat().some((type) => ARTICLE_TYPES.has(type));

// Articles repeat the Organization in place (same @id, with name and logo) for validators that do
// not follow @id; every other publisher or author is the bare reference.
test("every page names one Organization and points publisher and author at it", () => {
  let pagesWithOrg = 0;
  for (const file of htmlFiles()) {
    const organizations = [];
    const references = [];
    for (const node of nodes(file)) {
      walk(node, (value, key) => {
        if (value["@type"] === "Organization" && key !== "publisher" && key !== "author") organizations.push(value);
        for (const role of ["publisher", "author"]) if (value[role]) references.push([role, value[role], isArticle(value)]);
      });
    }
    if (!organizations.length && !references.length) continue;
    pagesWithOrg += 1;
    assert.equal(organizations.length, 1, `${file}: ${organizations.length} Organization nodes`);
    const [org] = organizations;
    assert.equal(org["@id"], ORG_ID, file);
    assert.equal(org.name, "Dictivo", file);
    assert.equal(org.url, "https://dictivo.app/", file);
    assert.equal(org.email, "support@dictivo.app", file);
    assert.deepEqual(org.logo, LOGO, file);
    assert.deepEqual(org.sameAs, SAME_AS, file);
    for (const [role, reference, inArticle] of references) {
      if (!inArticle) {
        assert.deepEqual(reference, { "@id": ORG_ID }, `${file}: inline ${role} outside an Article`);
        continue;
      }
      const expected = { "@type": "Organization", "@id": ORG_ID, name: org.name, url: org.url };
      assert.deepEqual(reference, role === "publisher" ? { ...expected, logo: org.logo } : expected, `${file}: Article ${role}`);
    }
  }
  assert.ok(pagesWithOrg >= 11 + 66 + 11 + 5, `only ${pagesWithOrg} pages carry the Organization`);
});

test("sameAs appears only on the Organization", () => {
  for (const file of htmlFiles()) {
    for (const node of nodes(file)) {
      walk(node, (value) => {
        if (value.sameAs) assert.equal(value["@type"], "Organization", `${file}: sameAs on ${value["@type"]}`);
      });
    }
  }
});

const appNode = (file) => nodes(file).find((node) => node["@type"] === "SoftwareApplication");
const localOffers = (app) => [app.offers].flat().filter((offer) => offer.name === "Dictivo Local");

test("comparison pages describe the software itself, as the homepage does", () => {
  for (const locale of LOCALES) {
    const home = appNode(page(`${prefix(locale.code)}index.html`));
    assert.deepEqual(home.publisher, { "@id": ORG_ID }, `${locale.code}: homepage app publisher`);
    for (const compare of COMPARE_PAGES) {
      const file = page(`${prefix(locale.code)}compare/${compare.slug}/index.html`);
      const app = appNode(file);
      assert.equal(app.description, home.description, `${file}: description is not the product description`);
      assert.equal(app.url, home.url, file);
      assert.deepEqual(app.publisher, { "@id": ORG_ID }, file);
    }
  }
});

// Two dated Offers while the introductory offer runs; one undated Offer after the 2026-11-01 rollover.
test("the Local offers follow LOCAL_OFFER: introductory and regular while the offer runs, then one undated", () => {
  const targets = [
    ...LOCALES.flatMap((locale) => [
      `${prefix(locale.code)}index.html`,
      ...COMPARE_PAGES.map((compare) => `${prefix(locale.code)}compare/${compare.slug}/index.html`),
    ]),
    "pricing/index.html",
  ];
  for (const path of targets) {
    const offers = localOffers(appNode(page(path)));
    if (!introOfferActive()) {
      assert.equal(offers.length, 1, `${path}: ${offers.length} Local offers`);
      assert.equal(offers[0].price, String(LOCAL_OFFER.price), path);
      assert.equal(offers[0].priceSpecification.price, String(LOCAL_OFFER.price), path);
      assert.ok(!("priceValidUntil" in offers[0]) && !("priceValidFrom" in offers[0]), `${path}: ${JSON.stringify(offers[0])}`);
      continue;
    }
    assert.equal(offers.length, 2, `${path}: ${offers.length} Local offers`);
    const intro = offers.find((offer) => offer.priceValidUntil);
    const regular = offers.find((offer) => offer.priceValidFrom);
    assert.equal(intro?.price, String(LOCAL_OFFER.price), path);
    assert.equal(intro.priceValidUntil, LOCAL_OFFER.introPriceUntil, path);
    assert.equal(regular?.price, String(LOCAL_OFFER.regularPrice), path);
    assert.equal(regular.priceValidFrom, LOCAL_OFFER.regularPriceFrom, path);
    assert.equal(regular.priceValidUntil, undefined, path);
  }
});

test("breadcrumbs start at the language's homepage with its own label", () => {
  let crumbs = 0;
  for (const file of htmlFiles()) {
    const code = LOCALES.find((locale) => locale.code !== "en" && file.startsWith(`${dist}${locale.code}/`))?.code || "en";
    for (const node of nodes(file)) {
      if (node["@type"] !== "BreadcrumbList") continue;
      const [first] = node.itemListElement;
      crumbs += 1;
      assert.equal(first.item, `https://dictivo.app/${prefix(code)}`, file);
      assert.equal(first.name, HOME_LABELS[code], file);
    }
  }
  assert.ok(crumbs > 100, `only ${crumbs} breadcrumbs`);
});

const publishedRoutes = () => [
  ...LOCALES.map((locale) => [`${prefix(locale.code)}guides/offline-dictation-on-mac/index.html`, "guides/offline-dictation-on-mac", locale.code]),
  ["guides/best-speech-to-text-apps-for-mac/index.html", "guides/best-speech-to-text-apps-for-mac", "en"],
  ["guides/mac-dictation-app-no-subscription/index.html", "guides/mac-dictation-app-no-subscription", "en"],
  ["guides/mac-dictation-benchmark-method/index.html", "guides/mac-dictation-benchmark-method", "en"],
  ["guides/offline-dictation-on-windows/index.html", "guides/offline-dictation-on-windows", "en"],
  ["guides/first-local-dictation/index.html", "guides/first-local-dictation", "en"],
  ["ja/guides/first-local-dictation/index.html", "guides/first-local-dictation", "ja"],
  ["guides/mac-dictation-not-working/index.html", "guides/mac-dictation-not-working", "en"],
  ["guides/mac-dictation-shortcut/index.html", "guides/mac-dictation-shortcut", "en"],
  ["guides/dragon-pricing/index.html", "guides/dragon-pricing", "en"],
  ["guides/wispr-flow-pricing/index.html", "guides/wispr-flow-pricing", "en"],
  ["guides/windows-voice-typing-not-working/index.html", "guides/windows-voice-typing-not-working", "en"],
  ["guides/best-dictation-software/index.html", "guides/best-dictation-software", "en"],
  ["guides/dictation-app-mac-windows-one-time-license/index.html", "guides/dictation-app-mac-windows-one-time-license", "en"],
  ["ja/guides/mac-dictation-not-working/index.html", "guides/mac-dictation-not-working", "ja"],
  ["ja/guides/mac-dictation-shortcut/index.html", "guides/mac-dictation-shortcut", "ja"],
  // The Japanese answer guides (Batch B3), once built.
  ...(JA_SPEECH_GUIDE_READY ? [["ja/guides/best-speech-to-text-apps-for-mac/index.html", "guides/best-speech-to-text-apps-for-mac", "ja"]] : []),
  ["de/guides/mac-dictation-app-no-subscription/index.html", "guides/mac-dictation-app-no-subscription", "de"],
  ...(JA_NO_SUBSCRIPTION_GUIDE_READY ? [["ja/guides/mac-dictation-app-no-subscription/index.html", "guides/mac-dictation-app-no-subscription", "ja"]] : []),
  ["guides/dictate-into-claude-code-and-cursor-on-mac/index.html", "guides/dictate-into-claude-code-and-cursor-on-mac", "en"],
  // Every docs page that is built (data/docs-index.mjs).
  ...readyDocsEntries({ windows }).map((entry) => [`${entry.route}/index.html`, entry.route, "en"]),
  ...LOCALES.flatMap((locale) => [
    ...COMPARE_PAGES.map((compare) => [`${prefix(locale.code)}compare/${compare.slug}/index.html`, `compare/${compare.slug}`, locale.code]),
    ...["privacy/where-dictation-audio-goes", "privacy/local-dictation-network-test"].map((slug) => [`${prefix(locale.code)}${slug}/index.html`, slug, locale.code]),
  ]),
];

test("guides, comparisons and privacy answers carry datePublished from their first commit", () => {
  const routes = publishedRoutes();
  assert.ok(routes.length >= 11 + 5 + 66 + 22, `only ${routes.length} routes`);
  for (const [path, route, code] of routes) {
    const dated = nodes(page(path)).filter((node) => node.datePublished);
    assert.equal(dated.length, 1, `${path}: ${dated.length} nodes with datePublished`);
    assert.equal(dated[0].datePublished, firstPublished(route, code), path);
    assert.ok(dated[0].dateModified >= dated[0].datePublished, `${path}: modified ${dated[0].dateModified} before published`);
  }
  assert.equal(firstPublished("compare/dragon-alternative", "de"), "2026-07-12");
  assert.equal(firstPublished("compare/wispr-flow-alternative", "zh-hant"), "2026-09-14");
  assert.throws(() => firstPublished("guides/unknown"));
  // The troubleshooting guide shipped in Japanese first; each language keeps its own date.
  assert.equal(firstPublished("guides/mac-dictation-not-working", "ja"), "2026-09-26");
  assert.equal(firstPublished("guides/mac-dictation-not-working", "en"), "2026-10-09");
  assert.throws(() => firstPublished("guides/mac-dictation-not-working", "de"), /mac-dictation-not-working \(de\)/);
  assert.equal(firstPublished("guides/mac-dictation-shortcut", "en"), "2026-10-09");
  assert.equal(firstPublished("guides/mac-dictation-shortcut", "ja"), "2026-10-09");
  assert.throws(() => firstPublished("guides/mac-dictation-shortcut", "de"), /mac-dictation-shortcut \(de\)/);
});
