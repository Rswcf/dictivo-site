import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { PRICING_LASTMOD, introOfferActive } from "../../data/local-offer.mjs";
import { LOCALES } from "../../data/site-content.mjs";
import { firstPublished } from "../../data/first-published.mjs";
import { buildLocaleRoutes } from "../../lib/locale-routing/build-routes.mjs";
import {
  DE_NO_SUBSCRIPTION_GUIDE_CHECKED,
  DE_NO_SUBSCRIPTION_GUIDE_LASTMOD,
  deNoSubscriptionGuideCopy,
} from "../../data/de-no-subscription-guide.mjs";

// The German "ohne Abo" guide (2026-12-29), paired with the English and Japanese no-subscription
// guides: pairing, reach, the short answer, the dated fact table, prices and links.
const dist = new URL("../../dist/", import.meta.url).pathname;
const read = (path) => readFileSync(`${dist}${path}`, "utf8");
const path = "/de/guides/mac-dictation-app-no-subscription/";
const url = `https://dictivo.app${path}`;
const enUrl = "https://dictivo.app/guides/mac-dictation-app-no-subscription/";
const jaUrl = "https://dictivo.app/ja/guides/mac-dictation-app-no-subscription/";
const page = () => read(`${path.slice(1)}index.html`);
const release = JSON.parse(readFileSync(new URL("../../data/release.json", import.meta.url), "utf8"));
const windows = release.publicWindowsDownloads === true && Boolean(release.windows?.exe?.url && release.windows?.msi?.url);
const copy = deNoSubscriptionGuideCopy({ windows });
const between = (html, from, to) => html.slice(html.indexOf(from), html.indexOf(to, html.indexOf(from)));
const main = (html) => html.split("<main")[1].split("</main>")[0];
const footer = (html) => html.split("<footer")[1].split("</footer>")[0];
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ");
const tableAfter = (html, id) => html.slice(html.indexOf(`id="${id}"`)).match(/<table class="compare-table">[\s\S]*?<\/table>/)[0];
const rows = (table) => [...table.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(([, row]) => [...row.matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map(([, cell]) => cell.trim()));
const jsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, body]) => [JSON.parse(body)].flat());
const deDate = (iso) => new Intl.DateTimeFormat("de-DE", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
const DICTIVO = "Dictivo (Produkt dieser Website)";
const APPS = ["Apple Diktierfunktion", "Handy", "JesType", "MacWhisper", "Spokenly", "Superwhisper", "Voibe", "Voice Type", "VoiceInk", "Voicetypr", "Wispr Flow", DICTIVO];

test("the German guide is self-canonical, asks the query as its heading and joins the hreflang set", () => {
  const html = page();
  assert.ok(html.includes('<html lang="de">'));
  assert.ok(html.includes("<h1>Welche Mac-Diktat-Apps gibt es ohne Abo?</h1>"));
  assert.match(html, /<title>Mac-Diktat-App ohne Abo[^<]*<\/title>/);
  assert.ok(html.includes(`<link rel="canonical" href="${url}" />`));
  const set = [["en", enUrl], ["de", url], ["ja", jaUrl], ["x-default", enUrl]];
  for (const file of [path, "/guides/mac-dictation-app-no-subscription/", "/ja/guides/mac-dictation-app-no-subscription/"]) {
    const found = [...read(`${file.slice(1)}index.html`).matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(([, lang, href]) => [lang, href]);
    assert.deepEqual(found, set, file);
  }
  assert.equal(buildLocaleRoutes({ distDir: dist, locales: LOCALES }).pages["/guides/mac-dictation-app-no-subscription/"]?.alternates?.de, path);
});

test("the short answer starts with one-time apps that work on the Mac, and discloses Dictivo", () => {
  const section = between(main(page()), 'id="de-no-subscription-answer"', "</section>");
  const answer = text(section.match(/<p>([\s\S]*?)<\/p>/)[1]).trim();
  assert.match(answer, /^Mac-Diktat-Apps zum Einmalkauf/);
  for (const fact of ["JesType (ab €14.95)", "Voice Type ($19.99)", "VoiceInk (ab $25)", "Voicetypr (ab $39)", "MacWhisper Pro (€64)", "Dictivo Local, das Produkt dieser Website", "12 Monaten Updates", "Handy", "Wispr Flow", `Von den ${APPS.length}`, `brauchen ${APPS.length - 1} kein Abo`, deDate(DE_NO_SUBSCRIPTION_GUIDE_CHECKED)]) {
    assert.ok(answer.includes(fact), fact);
  }
  assert.ok(!section.includes('class="price"'), "no Dictivo price in the answer");
  assert.match(text(page().match(/<p class="doc-lede">([\s\S]*?)<\/p>/)[1]), /^Dictivo schreibt diese Seite/);
});

test("the fact table lists twelve apps with Dictivo last, dated per row, with token prices for Dictivo only", () => {
  const [header, ...body] = rows(tableAfter(page(), "de-no-subscription-table"));
  assert.deepEqual(header.map((cell) => text(cell).trim()), copy.factHeaders);
  assert.deepEqual(body.map((row) => text(row[0]).trim()), APPS);
  for (const row of body) {
    const name = text(row[0]).trim();
    assert.equal(row.length, copy.factHeaders.length, name);
    assert.ok(row.at(-1).includes(`<time datetime="${DE_NO_SUBSCRIPTION_GUIDE_CHECKED}">`), name);
    assert.equal(row.join(" ").split('<span class="price">').length - 1, name === DICTIVO ? (introOfferActive() ? 3 : 2) : 0, `${name}: price spans`);
    if (name !== DICTIVO) assert.doesNotMatch(row.join(" "), /US\$/, name);
  }
  const price = (name) => text(body.find((row) => text(row[0]).trim() === name)[3]);
  assert.match(price("Spokenly"), /^Spokenly: Local\+ einmalig \$39\..*\$15.*\$144.*\$12/);
  assert.match(price("VoiceInk"), /^VoiceInk: .*\$25.*\$39.*\$49/);
  assert.match(price("JesType"), /€14\.95.*€34\.95.*€49\.95/);
  assert.match(price("Superwhisper"), /\$249\.99.*\$8\.49.*\$84\.99/);
  assert.match(price("Voibe"), /\$199.*\$9\.90.*\$99/);
  assert.match(price("Wispr Flow"), /^Keiner.*\$15.*\$12/);
});

test("Dictivo's update terms never read as forever, and the copy makes no quality claim", () => {
  const html = page();
  const visible = text(main(html));
  assert.ok(visible.includes("Ohne Verlängerung läuft die gekaufte Version weiter."));
  assert.doesNotMatch(visible, /lebenslange Updates|unbegrenzte Updates|genaueste|schnellste|beste App|tippt direkt/i);
  assert.doesNotMatch(html, /FILL_IN|TODO|undefined|\{\{price\./);
  // "inkl. MwSt." already ends in a full stop, so a price never closes a sentence.
  assert.doesNotMatch(visible, /MwSt\.\s?\./);
  assert.equal(main(html).split("<code>brew install --cask deepviewsdev/tap/dictivo</code>").length - 1, 1);
});

test("the structured data repeats the visible FAQ and table", () => {
  const html = page();
  const nodes = jsonLd(html);
  assert.deepEqual(nodes.map((node) => node["@type"]), ["Organization", "TechArticle", "FAQPage", "ItemList", "BreadcrumbList"]);
  const article = nodes.find((node) => node["@type"] === "TechArticle");
  assert.equal(article.inLanguage, "de");
  assert.equal(article.datePublished, firstPublished("guides/mac-dictation-app-no-subscription", "de"));
  assert.equal(article.dateModified, DE_NO_SUBSCRIPTION_GUIDE_LASTMOD);
  const questions = [...main(html).matchAll(/<span class="faq-question">([^<]+)<\/span>/g)].map(([, question]) => text(question).trim());
  assert.equal(questions.length, 8);
  assert.deepEqual(nodes.find((node) => node["@type"] === "FAQPage").mainEntity.map((item) => item.name), questions);
  assert.deepEqual(nodes.find((node) => node["@type"] === "ItemList").itemListElement.map((item) => item.name), APPS);
});

test("readers and crawlers reach the page from the German footer, offline guide, llms.txt and sitemap", () => {
  assert.ok(footer(read("de/index.html")).includes(`href="${path}"`), "German footer");
  for (const file of ["index.html", "ja/index.html", "fr/index.html"]) assert.ok(!footer(read(file)).includes(`href="${path}"`), file);
  assert.ok(main(read("de/guides/offline-dictation-on-mac/index.html")).includes(`href="${path}"`), "German offline guide");
  assert.ok(read("de/llms.txt").includes(`[${copy.navLabel}](${url})`), "German llms.txt");
  const lastmod = [DE_NO_SUBSCRIPTION_GUIDE_LASTMOD, PRICING_LASTMOD].sort().at(-1);
  assert.match(read("sitemap.xml"), new RegExp(`<loc>${url.replaceAll(".", "\\.")}</loc>\\s*<lastmod>${lastmod}</lastmod>`));
});

test("every in-site link lands on a built page", () => {
  for (const [, href] of main(page()).matchAll(/href="([^"]+)"/g)) {
    if (!/^(\/(?!\/)|https:\/\/dictivo\.app\/)/.test(href)) continue;
    const target = href.replace(/^https:\/\/dictivo\.app/, "").replaceAll("&amp;", "&").split("#")[0].split("?")[0];
    assert.ok(existsSync(`${dist}${target.slice(1)}${target.endsWith("/") ? "index.html" : ""}`), href);
  }
});

test("the German offline guide's short answer has at most three sentences and names Dictivo as this site's product", () => {
  const section = between(main(read("de/guides/offline-dictation-on-mac/index.html")), 'id="offline-guide-answer"', "</section>");
  const answer = text(section.match(/<p>([\s\S]*?)<\/p>/)[1]).trim();
  assert.ok(answer.split(/\.\s+/).length <= 3, answer);
  for (const name of ["VoiceInk", "Voice Type", "MacWhisper", "Aiko", "Dictivo Local, das Produkt dieser Website", "Superwhisper", "Voibe", "Apple Dictation", "Wispr Flow"]) assert.ok(answer.includes(name), name);
});
