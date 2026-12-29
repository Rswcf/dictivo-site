import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

// 2026-12-29: tryvoiceink.com states macOS 15 or later, recommends cloud transcription on Intel Macs,
// and says optional cloud transcription sends audio while optional AI enhancement sends text.
const dist = new URL("../../dist/", import.meta.url);
const read = (path) => readFileSync(new URL(path, dist), "utf8");
const pages = readdirSync(dist, { recursive: true }).filter((path) => path.endsWith(".html"));
const AUDIO = /audio|áudio|音频|音頻|音訊|音声|음성/i;

test("no page repeats VoiceInk's old requirements or its old cloud wording", () => {
  const mentions = pages.filter((path) => read(path).includes("VoiceInk"));
  assert.ok(mentions.length > 30, `${mentions.length} pages name VoiceInk`);
  for (const path of mentions) {
    assert.doesNotMatch(read(path), /macOS 14\.4|Cloud Enhancement|VoiceInk runs only on|VoiceInkはApple Silicon/, path);
  }
});

test("every VoiceInk comparison states macOS 15, Intel Macs and that cloud transcription sends audio", () => {
  for (const code of ["", "de/", "fr/", "es/", "it/", "nl/", "pt/", "zh/", "zh-hant/", "ja/", "ko/"]) {
    const table = [...read(`${code}compare/voiceink-alternative/index.html`).matchAll(/<tr\b[\s\S]*?<\/tr>/g)].map(([row]) => row.slice(row.lastIndexOf("<td")).replace(/<[^>]+>/g, " ")); // the VoiceInk cell
    const platform = table.find((row) => row.includes("macOS 15"));
    assert.ok(platform, `${code}: macOS 15`);
    assert.match(platform, /Intel/, code);
    assert.ok(table.some((row) => /cloud|nube|nuvem|云端|雲端|クラウド|클라우드/i.test(row) && AUDIO.test(row)), `${code}: cloud transcription sends audio`);
  }
});
