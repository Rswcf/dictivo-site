import { COMPARE_PAGES, compareLastUpdated } from "../data/compare-pages.mjs";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { LOCALES } from "../data/site-content.mjs";
import { toHant } from "./lib/hant.mjs";
import { html } from "./lib/html.mjs";
import { releaseNotesFor } from "../data/release-notes.mjs";
import { TRUST_PAGES } from "../data/trust-pages.mjs";
import { LOCAL_OFFER, introPriceExpired } from "../data/local-offer.mjs";
import { readyDocsEntries } from "../data/docs-index.mjs";
import { JA_SPEECH_GUIDE_READY } from "../data/ja-speech-to-text-mac-guide.mjs";
import { JA_NO_SUBSCRIPTION_GUIDE_READY } from "../data/ja-no-subscription-guide.mjs";

const root = resolve(new URL("..", import.meta.url).pathname);
const publicRoot = resolve(root, "dist");
const release = JSON.parse(readFileSync(resolve(root, "data/release.json"), "utf8"));
const hasWindowsArtifacts = Boolean(release.windows?.exe?.url && release.windows?.msi?.url);
const hasWindowsRelease = release.publicWindowsDownloads === true && hasWindowsArtifacts;

const tombstoneRoots = ["data/", "scripts/", "tmp/", ".github/"];
const tombstoneFiles = new Set([".gitignore", "README.md", "wrangler.toml"]);
const textExtensions = new Set([".html", ".js", ".css", ".vtt", ".xml", ".txt", ".json"]);
const forbiddenContentSource = [
  /sources checked/i,
  /source links/i,
  /source section/i,
  /facts re-?checked/i,
  /price\/trial\/privacy sources/i,
  /GitHub Release/i,
  /Lemon Squeezy/i,
  /request metadata/i,
  /client-side analytics/i,
  /provider-facing/i,
  /provider details/i,
  /closed-source/i,
  /public-code/i,
  /source-auditable/i,
  /source available/i,
  /Cloudflare/i,
  /\bR2\b/i,
  /api token/i,
  /private github/i,
  /scripts\/generate-site/i,
  /data\/compare-pages/i,
  /tmp\//i,
  /事实核对/,
  /公開コード/,
  /公开代码/,
  /공개 코드/,
];
// Ordinary translated words for sources are allowed: readers need visible
// primary references. Keep bans on internal implementation/process copy above.
// downloads.json may be named on technical surfaces (llms.txt, security page)
// but stays banned in marketing copy.
const downloadsJsonPattern = /downloads\.json/i;
const downloadsJsonExemptFiles = /(^|\/)llms\.txt$|^security\.html$|^security\/index\.html$/;
// The reproducible benchmark needs the engine name/version and data links.
// Keep these implementation terms out of general marketing surfaces.
const benchmarkTerms = [/machine-readable/i, /whisper\.cpp/i];
const benchmarkEvidenceFile = "guides/mac-dictation-benchmark-method/index.html";
const forbiddenCompareContentSource = [
  /as of May 25, 2026/i,
  /May 25, 2026/i,
  /facts re-?checked/i,
  /事实核对/,
];
const staleWindowsHomeContentSource = [
  /Windows version coming later/i,
  /Not yet\. Dictivo is available/i,
  /Mac is available now\. Windows/i,
  /Mac public beta - 2026/i,
  /Windows-Version folgt später/i,
  /Noch nicht\. Dictivo/i,
  /Windows folgt später/i,
  /Windows arrive plus tard/i,
  /Pas encore\. Dictivo/i,
  /Windows llegará más adelante/i,
  /Todavía no\. Dictivo/i,
  /Windows arriverà più avanti/i,
  /Non ancora\. Dictivo/i,
  /Windows komt later/i,
  /Nog niet\. Dictivo/i,
  /Windows virá depois/i,
  /Ainda não\. O Dictivo/i,
  /Windows 版本稍后推出/,
  /还没有。Dictivo/,
  /Windows 版は今後提供予定/,
  /まだです。Dictivo/,
  /Windows 버전은 나중에 제공/,
  /아직은 아닙니다\. Dictivo/,
];
const publicWindowsLaunchContentSource = [
  /Mac and Windows x64 are available now/i,
  /Mac and Windows public beta/i,
  /Download for Windows/i,
  /Windows x64 public beta/i,
  /Dictivo is available for macOS and Windows x64 public beta/i,
  /Windows x64 downloads and in-app updates are available/i,
  /Mac 与 Windows x64 现已可用/,
  /Mac 与 Windows 公测版/,
  /Windows x64 公测版/,
  /下载 Windows 版/,
  /Mac と Windows x64 が利用可能/,
  /Windows x64 公開ベータ/,
  /Windows 版をダウンロード/,
  /Mac과 Windows x64를 지금 사용할 수 있습니다/,
  /Windows x64 공개 베타/,
  /Windows용 다운로드/,
];
const homeFiles = ["index.html", "de/index.html", "fr/index.html", "es/index.html", "it/index.html", "nl/index.html", "pt/index.html", "zh/index.html", "ja/index.html", "ko/index.html", "zh-hant/index.html"];
const requiredLocalizedTrustFiles = TRUST_PAGES.filter((page) => page.locales).flatMap((page) =>
  LOCALES.filter((locale) => locale.code !== "en").map((locale) => `${locale.code}/${page.slug}/index.html`),
);
const requiredCleanTrustFiles = [
  "privacy/index.html",
  "privacy/where-dictation-audio-goes/index.html",
  "privacy/local-dictation-network-test/index.html",
  ...requiredLocalizedTrustFiles,
  "terms/index.html",
  "refund/index.html",
  "contact/index.html",
  "about/index.html",
  "security/index.html",
  "changelog/index.html",
];
const requiredGeoFiles = [
  "llms.txt",
  "de/llms.txt",
  "fr/llms.txt",
  "es/llms.txt",
  "it/llms.txt",
  "nl/llms.txt",
  "pt/llms.txt",
  "zh/llms.txt",
  "ja/llms.txt",
  "ko/llms.txt",
  "zh-hant/llms.txt",
  "privacy-proof/index.html",
  "de/privacy-proof/index.html",
  "fr/privacy-proof/index.html",
  "es/privacy-proof/index.html",
  "it/privacy-proof/index.html",
  "nl/privacy-proof/index.html",
  "pt/privacy-proof/index.html",
  "zh/privacy-proof/index.html",
  "ja/privacy-proof/index.html",
  "ko/privacy-proof/index.html",
  "zh-hant/privacy-proof/index.html",
  "guides/offline-dictation-on-mac/index.html",
  "de/guides/offline-dictation-on-mac/index.html",
  "fr/guides/offline-dictation-on-mac/index.html",
  "es/guides/offline-dictation-on-mac/index.html",
  "it/guides/offline-dictation-on-mac/index.html",
  "nl/guides/offline-dictation-on-mac/index.html",
  "pt/guides/offline-dictation-on-mac/index.html",
  "zh/guides/offline-dictation-on-mac/index.html",
  "ja/guides/offline-dictation-on-mac/index.html",
  "ko/guides/offline-dictation-on-mac/index.html",
  "zh-hant/guides/offline-dictation-on-mac/index.html",
  "guides/mac-dictation-benchmark-method/index.html",
  "guides/best-speech-to-text-apps-for-mac/index.html",
  "guides/mac-dictation-app-no-subscription/index.html",
  "guides/mac-dictation-not-working/index.html",
  "guides/mac-dictation-shortcut/index.html",
  "ja/guides/mac-dictation-shortcut/index.html",
  // The Japanese answer guides (Batch B3), once their data files say ready.
  ...(JA_SPEECH_GUIDE_READY ? ["ja/guides/best-speech-to-text-apps-for-mac/index.html"] : []),
  "de/guides/mac-dictation-app-no-subscription/index.html",
  ...(JA_NO_SUBSCRIPTION_GUIDE_READY ? ["ja/guides/mac-dictation-app-no-subscription/index.html"] : []),
  "guides/dictate-into-claude-code-and-cursor-on-mac/index.html",
  "guides/dragon-pricing/index.html",
  "guides/wispr-flow-pricing/index.html",
  "guides/windows-voice-typing-not-working/index.html",
  "guides/best-dictation-software/index.html",
  "guides/dictation-app-mac-windows-one-time-license/index.html",
  "ja/guides/mac-dictation-not-working/index.html",
  "media-kit/index.html",
  "pricing/index.html",
  // The docs index and every docs page whose copy says ready: true (data/docs-index.mjs).
  "docs/index.html",
  ...readyDocsEntries({ windows: hasWindowsRelease }).map((entry) => `docs/${entry.slug}/index.html`),
];

// Traditional Chinese pages are converted from Simplified copy, so guard both scripts.
function withHantTwins(patterns) {
  const twins = patterns
    .filter((pattern) => /[\u4e00-\u9fff]/.test(pattern.source))
    .map((pattern) => new RegExp(toHant(pattern.source), pattern.flags))
    .filter((twin) => !patterns.some((pattern) => pattern.source === twin.source));
  return [...patterns, ...twins];
}

const forbiddenContent = withHantTwins(forbiddenContentSource);
const forbiddenCompareContent = withHantTwins(forbiddenCompareContentSource);
const staleWindowsHomeContent = withHantTwins(staleWindowsHomeContentSource);
const publicWindowsLaunchContent = withHantTwins(publicWindowsLaunchContentSource);

function extension(file) {
  const index = file.lastIndexOf(".");
  return index === -1 ? "" : file.slice(index);
}

function listFiles(dir = publicRoot, prefix = "") {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const relative = `${prefix}${entry.name}`;
    if (entry.isDirectory()) {
      files.push(...listFiles(resolve(dir, entry.name), `${relative}/`));
      continue;
    }
    if (entry.isFile()) files.push(relative);
  }
  return files;
}

if (!existsSync(publicRoot)) {
  fail("Missing dist/. Run node scripts/generate-site.mjs first.");
}

const failures = [];

for (const file of requiredCleanTrustFiles) {
  if (!existsSync(resolve(publicRoot, file))) {
    failures.push(`${file}: required clean trust page is missing`);
  }
}

for (const file of requiredGeoFiles) {
  if (!existsSync(resolve(publicRoot, file))) {
    failures.push(`${file}: required GEO page is missing`);
  }
}

for (const file of listFiles()) {
  if (isLegacyTombstone(file)) {
    failures.push(`${file}: legacy private path must not be published`);
    continue;
  }
  if (!textExtensions.has(extension(file))) continue;
  const body = readFileSync(resolve(publicRoot, file), "utf8");
  for (const pattern of [...forbiddenContent, ...(file === benchmarkEvidenceFile ? [] : benchmarkTerms)]) {
    if (pattern.test(body)) {
      failures.push(`${file}: matched ${pattern}`);
    }
  }
  if (body.includes("{{price.")) {
    failures.push(`${file}: unresolved price placeholder`);
  }
  if (!downloadsJsonExemptFiles.test(file) && downloadsJsonPattern.test(body)) {
    failures.push(`${file}: matched ${downloadsJsonPattern} (allowed only on llms.txt and the security page)`);
  }
  if (isComparePage(file)) {
    for (const pattern of forbiddenCompareContent) {
      if (pattern.test(body)) {
        failures.push(`${file}: matched compare-only ${pattern}`);
      }
    }
    if (isCompareSpokePage(file) && !/class="compare-updated"/.test(body)) {
      failures.push(`${file}: missing visible comparison update marker`);
    }
    if (isCompareSpokePage(file)) {
      const [prefix, rest] = file.split("compare/");
      const page = COMPARE_PAGES.find((page) => page.slug === rest.split("/")[0]);
      const expected = compareLastUpdated(page, prefix.replace(/\/$/, "") || "en");
      if (!body.includes(`datetime="${expected}"`)) failures.push(`${file}: missing comparison update date ${expected}`);
    }
  }
  if (hasWindowsRelease && homeFiles.includes(file)) {
    for (const pattern of staleWindowsHomeContent) {
      if (pattern.test(body)) {
        failures.push(`${file}: matched stale Windows copy ${pattern}`);
      }
    }
  }
  if (!hasWindowsRelease) {
    for (const pattern of publicWindowsLaunchContent) {
      if (pattern.test(body)) {
        failures.push(`${file}: matched public Windows launch copy ${pattern}`);
      }
    }
  }
}

verifyAnalyticsInstrumentation();
verifyWindowsDownloads();
verifyReleaseNotes();

// The pricing copy promises $49 from LOCAL_OFFER.regularPriceFrom: the daily deploy fails until that is true.
if (introPriceExpired()) {
  failures.push(`data/local-offer.mjs: the introductory price ended on ${LOCAL_OFFER.introPriceUntil}; ship the regular price of $${LOCAL_OFFER.regularPrice} in the offer and pricing copy (then raise the store price)`);
}

if (failures.length > 0) {
  fail(`Public output check failed:\n${failures.map((line) => `  - ${line}`).join("\n")}`);
}

console.log("Public output check passed.");

function fail(message) {
  console.error(message);
  process.exit(1);
}

function isLegacyTombstone(file) {
  return tombstoneFiles.has(file) || tombstoneRoots.some((root) => file.startsWith(root));
}

function isComparePage(file) {
  return file.startsWith("compare/") || file.includes("/compare/");
}

function isCompareSpokePage(file) {
  return isComparePage(file) && !file.endsWith("compare/index.html");
}

function verifyAnalyticsInstrumentation() {
  const siteJsPath = resolve(publicRoot, "assets/site.js");
  if (!existsSync(siteJsPath)) {
    failures.push("assets/site.js: missing analytics client");
    return;
  }
  const siteJs = readFileSync(siteJsPath, "utf8");
  const requiredPatterns = [
    /analyticsInstrumentationVersion\s*=\s*["']web-linked-v1["']/,
    /event:\s*["']page_view["'][\s\S]{0,160}instrumentationVersion:\s*analyticsInstrumentationVersion/,
    /event:\s*["']download_cta_clicked["'][\s\S]{0,160}instrumentationVersion:\s*analyticsInstrumentationVersion/,
    /searchParams\.set\(["']instrumentationVersion["'],\s*analyticsInstrumentationVersion\)/,
  ];
  for (const pattern of requiredPatterns) {
    if (!pattern.test(siteJs)) failures.push(`assets/site.js: missing current analytics contract ${pattern}`);
  }

  // Every published page loads the same client: generated pages through
  // assetTags(), these three through their own <head>. Before fingerprinting the
  // reference is /assets/site.js?v=…, afterwards /assets/site.<fingerprint>.js.
  // A tag inside an HTML comment loads nothing, so comments are removed first.
  const scriptReference = /\/assets\/site\.js\?v=|\/assets\/site\.[0-9a-f]{12}\.js/;
  for (const file of ["changelog/index.html", "security/index.html", "404.html"]) {
    const path = resolve(publicRoot, file);
    if (!existsSync(path)) {
      failures.push(`${file}: page is missing, so it cannot load assets/site.js`);
      continue;
    }
    const html = readFileSync(path, "utf8").replace(/<!--[\s\S]*?-->/g, "");
    if (!scriptReference.test(html)) failures.push(`${file}: does not load assets/site.js`);
  }

  // The visitor's opt-out flag: read from local storage, set or cleared from ?self=.
  for (const pattern of [/localStorage\.getItem\(["']dictivo-self["']\)/, /searchParams\.get\(["']self["']\)|\.get\(["']self["']\)/]) {
    if (!pattern.test(siteJs)) failures.push(`assets/site.js: missing self-exclusion handling ${pattern}`);
  }

  // The flag is honoured, not only read: analyticsEnabled combines it with the
  // public host. The declaration has to be a line of its own, so a commented-out
  // copy does not count.
  const enabled = "const analyticsEnabled = isPublicSite && !selfExcluded;";
  if (!siteJs.split("\n").some((line) => line.trimEnd() === enabled)) {
    failures.push(`assets/site.js: analyticsEnabled must be declared on its own line as ${JSON.stringify(enabled)}`);
  }

  // The gate comes first: a non-public host or an excluded browser must neither
  // decorate the download link nor send a beacon. Both function bodies open with
  // the gate itself, so a comment above it, or one that quotes it, fails the check.
  const gate = "if (!analyticsEnabled) return;";
  const decorate = 'searchParams.set("visitId"';
  const downloadClick = topLevelFunction(siteJs, "sendDownloadClick");
  if (!downloadClick) {
    failures.push("assets/site.js: cannot find the top-level function sendDownloadClick declaration");
  } else if (!downloadClick.includes(gate) || !downloadClick.includes(decorate)) {
    failures.push(`assets/site.js: sendDownloadClick must contain both ${JSON.stringify(gate)} and ${JSON.stringify(decorate)}`);
  } else if (downloadClick.indexOf(gate) > downloadClick.indexOf(decorate)) {
    failures.push("assets/site.js: sendDownloadClick decorates the link before checking analyticsEnabled");
  } else if (!bodyBeginsWith(downloadClick, gate)) {
    failures.push(`assets/site.js: sendDownloadClick must open with ${JSON.stringify(gate)} (nothing, not even a comment, may come before it)`);
  }
  const pageView = topLevelFunction(siteJs, "sendPageView");
  if (!pageView) {
    failures.push("assets/site.js: cannot find the top-level function sendPageView declaration");
  } else if (!pageView.includes(gate)) {
    failures.push(`assets/site.js: sendPageView must contain ${JSON.stringify(gate)}`);
  } else if (!bodyBeginsWith(pageView, gate)) {
    failures.push(`assets/site.js: sendPageView must open with ${JSON.stringify(gate)} (nothing, not even a comment, may come before it)`);
  }
}

// The text from `function <name>(` at column 0 up to the next top-level function declaration.
function topLevelFunction(source, name) {
  const start = source.indexOf(`\nfunction ${name}(`);
  if (start === -1) return "";
  const next = source.indexOf("\nfunction ", start + 1);
  return source.slice(start, next === -1 ? source.length : next);
}

// Whether a declaration from topLevelFunction() opens its body with `statement`:
// only whitespace may sit between the opening brace and the statement.
function bodyBeginsWith(declaration, statement) {
  return declaration.slice(declaration.indexOf("{") + 1).trimStart().startsWith(statement);
}

function verifyTombstone(file) {
  const abs = resolve(publicRoot, file);
  if (file.endsWith(".png") || file.endsWith(".jpg") || file.endsWith(".jpeg")) {
    const bytes = readFileSync(abs);
    if (bytes.length < 32 || bytes.length > 1024) failures.push(`${file}: unexpected tombstone image size`);
    return;
  }

  const body = readFileSync(abs, "utf8");
  const expected = file.endsWith(".mjs") || file.endsWith(".js") ? "// Not available.\n" : file.endsWith(".json") ? "{}\n" : "Not available.\n";
  if (body !== expected) failures.push(`${file}: unexpected tombstone body`);
}

function verifyWindowsDownloads() {
  if (release.publicWindowsDownloads === true && !hasWindowsArtifacts) {
    failures.push(
      "release.json: publicWindowsDownloads is true but Windows exe/msi assets are missing — refusing to silently un-launch Windows; fix the release assets or set the flag to false deliberately",
    );
  }

  const redirectsPath = resolve(publicRoot, "_redirects");
  const downloadsPath = resolve(publicRoot, "downloads.json");

  if (hasWindowsRelease) {
    if (existsSync(redirectsPath)) {
      const redirects = readFileSync(redirectsPath, "utf8");
      const requiredRedirects = [
        /^\/download\/windows\s+https:\/\/api\.dictivo\.app\/download\/windows\?(?!\S*artifact=msi)\S+\s+302/im,
        /^\/download\/windows-msi\s+https:\/\/api\.dictivo\.app\/download\/windows\?\S*artifact=msi\S*\s+302/im,
        /^\/downloads\/Dictivo-Windows-x64\.exe\s+https:\/\/api\.dictivo\.app\/download\/windows\?(?!\S*artifact=msi)\S+\s+302/im,
        /^\/downloads\/Dictivo-Windows-x64\.msi\s+https:\/\/api\.dictivo\.app\/download\/windows\?\S*artifact=msi\S*\s+302/im,
      ];
      for (const pattern of requiredRedirects) {
        if (!pattern.test(redirects)) failures.push(`_redirects: Windows public download did not match ${pattern}`);
      }
    }

    if (!existsSync(downloadsPath)) return;

    const manifest = JSON.parse(readFileSync(downloadsPath, "utf8"));
    for (const artifact of manifest.artifacts ?? []) {
      if (artifact.platform !== "windows") continue;
      if (artifact.status === "coming-later") {
        failures.push(`downloads.json: Windows artifact ${artifact.label ?? artifact.fileName} is still coming-later`);
      }
      if (!/^https:\/\/downloads\.dictivo\.app/i.test(String(artifact.url ?? ""))) {
        failures.push(`downloads.json: Windows artifact ${artifact.label ?? artifact.fileName} does not point at downloads.dictivo.app`);
      }
    }
    return;
  }

  if (existsSync(redirectsPath)) {
    const redirects = readFileSync(redirectsPath, "utf8");
    const forbiddenRedirects = [
      /^\/download\/windows\s+https?:\/\/\S+/im,
      /^\/download\/windows-msi\s+https?:\/\/\S+/im,
      /^\/downloads\/Dictivo-Windows-x64\.(exe|msi)\s+https?:\/\/\S+/im,
    ];
    for (const pattern of forbiddenRedirects) {
      if (pattern.test(redirects)) failures.push(`_redirects: Windows public download matched ${pattern}`);
    }
  }

  if (!existsSync(downloadsPath)) return;

  const manifest = JSON.parse(readFileSync(downloadsPath, "utf8"));
  for (const artifact of manifest.artifacts ?? []) {
    if (artifact.platform !== "windows") continue;
    failures.push(`downloads.json: Windows artifact ${artifact.label ?? artifact.fileName} is exposed while public Windows downloads are disabled`);
  }
}

function verifyReleaseNotes() {
  const changelogPath = resolve(publicRoot, "changelog/index.html");
  if (!existsSync(changelogPath)) {
    failures.push("changelog/index.html: missing release notes page");
    return;
  }

  const changelog = readFileSync(changelogPath, "utf8");
  const current = releaseNotesFor(release.version, hasWindowsRelease);
  // Escape with the generator's own html(): body text keeps ' as is, so "Microsoft's" must match.
  for (const text of [current.title, ...current.bullets]) {
    if (!changelog.includes(html(text))) {
      failures.push(`changelog/index.html: missing current release note ${JSON.stringify(text)}`);
    }
  }

  const future = releaseNotesFor("9.9.9", true);
  if (future.title !== "New Dictivo release." || !future.bullets.some((line) => line.includes("version 9.9.9"))) {
    failures.push("release-notes.mjs: unknown versions must use the generic version-specific fallback");
  }
  if ([future.title, ...future.bullets].some((line) => /0\.3\.39|Windows hotkey|long recordings/i.test(line))) {
    failures.push("release-notes.mjs: unknown versions inherited v0.3.39-specific details");
  }
}
