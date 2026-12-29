import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LOCALES } from "../../data/site-content.mjs";
import { MAC_APP_STORE_URL } from "../../data/mac-app-store.mjs";

const read = (path) => readFileSync(new URL(`../../dist/${path}`, import.meta.url), "utf8");
const STORE = "https://apps.apple.com/app/dictivo-offline-dictation/id6837973186?mt=12";

test("every homepage but Simplified Chinese offers the Mac App Store after the direct download", () => {
  assert.equal(MAC_APP_STORE_URL, STORE);
  for (const locale of LOCALES) {
    const page = read(`${locale.path.slice(1)}index.html`);
    const card = page.match(/<article class="download-card" data-platform-card="macos">[\s\S]*?<\/article>/)?.[0];
    assert.ok(card, `${locale.code}: no Mac card`);
    const buttons = [...card.matchAll(/<a class="button[^>]*>/g)].map(([tag]) => tag);
    // The app is not sold in mainland China's store.
    assert.equal(buttons.length, locale.code === "zh" ? 1 : 2, `${locale.code}: ${buttons.length} buttons`);
    assert.match(buttons[0], /href="https:\/\/api\.dictivo\.app\/download\/mac\?/, `${locale.code}: the direct download comes first`);
    if (locale.code === "zh") {
      assert.ok(!page.includes("id6837973186"), "zh names the store");
      continue;
    }
    for (const part of [`href="${STORE}"`, 'rel="noopener"', 'data-platform="macos"', 'data-artifact="app_store"', 'data-download-content="downloads_mac_app_store"', "download-link"]) {
      assert.ok(buttons[1].includes(part), `${locale.code}: ${part}`);
    }
  }
});

test("the English llms.txt names the store and says a license key does not unlock that edition", () => {
  const llms = read("llms.txt");
  assert.ok(llms.includes(STORE));
  assert.match(llms, /a license key bought on dictivo\.app does not unlock it/);
});
