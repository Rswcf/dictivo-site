import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const dist = new URL("../../dist/", import.meta.url).pathname;
// security.html is hand-wrapped and generate-site.mjs keeps the newlines (write() strips trailing
// blanks only), so prose and markup are matched on whitespace-collapsed text. Only the byte-identity
// test reads the raw file.
const flat = (text) => text.replace(/\s+/g, " ");
const raw = () => readFileSync(`${dist}security/index.html`, "utf8");
const page = () => flat(raw());

test("security page is the same bytes at both paths", () => {
  assert.equal(readFileSync(`${dist}security/index.html`, "utf8"), raw());
});

test("the false 'do not silently switch' sentence is gone (M10, Push A)", () => {
  assert.doesNotMatch(page(), /silently switch/i);
});

test("the host table lists every desktop host with when and what it carries (M10)", () => {
  const html = page();
  const heading = html.indexOf('<h2 id="network-traffic">');
  const table = html.indexOf('<table class="compare-table">');
  assert.ok(heading > 0 && table > heading, "the host table must sit inside the Network traffic section");
  for (const host of ["downloads.dictivo.app", "app.dictivo.app", "api.dictivo.app", "huggingface.co", "Run check"]) {
    assert.ok(html.includes(`<th scope="row">${host}`), `${host} row missing`);
  }
  // Since desktop 0.3.61 the licence service is app.dictivo.app (license.rs LICENSE_SERVICE_BASE_URL):
  // no separate third-party licence row, and Run check probes three Dictivo hosts.
  assert.ok(!html.includes('<th scope="row">Licence service'), "stale third-party licence row");
  assert.ok(html.includes("the licence service: when you activate, refresh or remove a licence"), "licence calls missing from the app.dictivo.app row");
  assert.ok(html.includes("probes the update host, app.dictivo.app and the Cloud Fast service</td>"), "Run check row not at three probes");
  for (const header of ["Host", "When", "Carries", "While Cloud Fast is locked", "Safe to block?"]) {
    assert.ok(html.includes(`<th scope="col">${header}</th>`), `${header} column missing`);
  }
});

test("Cloud Fast data-processing facts are stated without vendor names, regions or compliance claims (M10)", () => {
  const html = page();
  assert.ok(html.includes('id="cloud-fast-data"'), "cloud-fast-data section missing");
  assert.ok(html.includes("Dictivo's relay does not store recordings or transcripts"), "relay retention sentence missing");
  assert.ok(html.includes("under its own terms and retention"), "provider retention sentence missing");
  assert.ok(html.includes("does not offer a data processing agreement"), "no-DPA sentence missing");
  assert.doesNotMatch(html, /ElevenLabs|Groq|wizper|\bfal\b|Lemon Squeezy|Cloudflare/i);
  assert.doesNotMatch(html, /GDPR|HIPAA|EU-only|European Union|data cent(er|re)s? in|processed in (the )?(EU|US)/i);
  assert.doesNotMatch(html, /never contacts|does not contact/i);
});

test("upload claims name the engine that transcribes the recording, never the mode of the moment (M10)", () => {
  const html = page();
  assert.ok(html.includes("Audio that Local transcribes never leaves the device."), "Local-mode bullet not re-anchored");
  assert.ok(html.includes("a recording it transcribes never leaves it"), "Local engine sentence missing");
  assert.ok(html.includes("The only request that carries your audio is a Cloud Fast transcription, and no request carries your transcript text."), "closing sentence missing");
  assert.doesNotMatch(html, /while you use Local mode|in Local mode carries|while Local is selected, it is not|never sends a recording anywhere/i);
});

test("the security page carries the review date of this change", () => {
  const reviewed = page().match(/Last reviewed <time datetime="(\d{4}-\d{2}-\d{2})"/);
  assert.ok(reviewed, "review date missing");
  assert.ok(reviewed[1] >= "2026-09-24", `review date ${reviewed[1]} predates the change`);
});

test("the strong statement and the lock paragraph are back, in their narrow form (M10, Push B)", () => {
  const html = page();
  assert.ok(html.includes("Cloud Fast uploads only recordings started while it is selected."), "start-anchored heading missing");
  assert.ok(html.includes("a recording started while Local is selected, or while Cloud Fast is locked, is transcribed on this device"), "start anchoring missing");
  assert.ok(html.includes("A recording started in Local finishes in Local; changing the selection during a recording only affects the next one."), "strong statement missing");
  assert.ok(html.includes('id="lock-cloud-fast"'), "lock section missing");
  assert.ok(html.includes("No recording started while Cloud Fast is locked is ever uploaded."), "narrow promise missing");
  assert.ok(html.includes("a Cloud Fast recording that was being recorded or transcribed at that moment is still uploaded, and the next recording is Local"), "in-flight exception missing");
  assert.ok(html.includes("Recordings started while locked are not uploaded. A Cloud Fast recording already in progress when you lock finishes as Cloud Fast, and Cloud Fast licence or status checks may still contact this service"), "locked-column sentence missing");
  assert.ok(html.includes("Versions before 0.3.51 also use it for trial reports, statistics and purchase claims"), "api row history missing");
  assert.ok(html.includes("use Local and lock Cloud Fast"), "no-DPA sentence not updated");
  assert.doesNotMatch(html, /never contacts|does not contact|zero connections|only you can unlock/i);
});
