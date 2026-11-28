import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { VENDOR_PRICE_LOGS } from "../../data/vendor-price-log.mjs";

const read = (path) => readFileSync(new URL(`../../dist/${path}`, import.meta.url), "utf8");

const PAGES = [
  ["guides/dragon-pricing/index.html", "dragon-pricing", VENDOR_PRICE_LOGS.dragonPricing],
  ["guides/wispr-flow-pricing/index.html", "wispr-pricing", VENDOR_PRICE_LOGS.wisprFlowPricing],
  ["guides/mac-dictation-app-no-subscription/index.html", "no-subscription", VENDOR_PRICE_LOGS.noSubscription],
  ["guides/dictation-app-mac-windows-one-time-license/index.html", "one-time-license", VENDOR_PRICE_LOGS.oneTimeLicense],
  ["guides/best-dictation-software/index.html", "best-software", VENDOR_PRICE_LOGS.bestDictationSoftware],
];

test("every pricing and buying guide renders a dated vendor price-check log before References", () => {
  for (const [file, idPrefix, log] of PAGES) {
    const html = read(file);
    const logMarker = `id="${idPrefix}-price-log"`;
    const refMarker = `id="${idPrefix}-references"`;
    const logPos = html.indexOf(logMarker);
    const refPos = html.indexOf(refMarker);
    assert.ok(logPos > 0, `${file}: missing ${logMarker}`);
    assert.ok(refPos > logPos, `${file}: ${logMarker} must appear before ${refMarker}`);
    const section = html.slice(logPos, html.indexOf("</section>", logPos));
    const rows = section.split("<tbody>")[1].split("<tr>").slice(1);
    assert.equal(rows.length, log.rows.length, `${file}: expected ${log.rows.length} rows`);
    for (const [vendor, checkedDate, , , url] of log.rows) {
      assert.match(checkedDate, /^\d{4}-\d{2}-\d{2}$/, `${file}: ${vendor} date format`);
      assert.ok(url.startsWith("https://"), `${file}: ${vendor} URL must be https`);
      assert.ok(section.includes(checkedDate), `${file}: missing ${checkedDate}`);
      assert.ok(section.includes(`href="${url.replaceAll("&", "&amp;")}"`), `${file}: missing link ${url}`);
    }
  }
});
