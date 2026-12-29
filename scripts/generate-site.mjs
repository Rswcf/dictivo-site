import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { COMPARE_HUB, compareLastUpdated, COMPARE_NAV_LINKS, COMPARE_PAGES } from "../data/compare-pages.mjs";
import { COMPARE_HUB_GUIDANCE, COMPARE_HUB_GUIDANCE_LASTMOD, COMPARE_HUB_LOCALE_LASTMOD } from "../data/compare-hub-guidance.mjs";
import { COMPARE_SELECTION_GUIDES } from "../data/compare-selection-guides.mjs";
import {
  BENCHMARK_METHOD_GUIDE_COPY,
  BENCHMARK_METHOD_GUIDE_LASTMOD,
  BENCHMARK_METHOD_GUIDE_REFERENCES,
} from "../data/benchmark-method-guide.mjs";
import { MEDIA_KIT_COPY, MEDIA_KIT_LASTMOD } from "../data/media-kit.mjs";
import {
  MAC_ADVISOR_COPY,
  MAC_ADVISOR_FAMILIES,
  MAC_ADVISOR_LASTMOD,
  MAC_ADVISOR_MEMORY,
  MAC_ADVISOR_PROFILES,
} from "../data/mac-model-advisor.mjs";
import {
  OFFLINE_DICTATION_GUIDE_COPY,
  OFFLINE_DICTATION_GUIDE_EN_REFERENCES,
  offlineDictationGuideEnCopy,
  offlineDictationGuideLastmod,
  offlineDictationGuideReferences,
  OFFLINE_GUIDE_PRICES_CHECKED,
} from "../data/offline-dictation-guide.mjs";
import { PRIVACY_PROOF_COPY, PRIVACY_PROOF_LASTMOD } from "../data/privacy-proof-pages.mjs";
import { earlierReleaseNotes, releaseNotesFor } from "../data/release-notes.mjs";
import { BASE_URL, LOCALES } from "../data/site-content.mjs";
import { HOME_COPY } from "../data/home-copy.mjs";
import { localizedCompetitorFact } from "../data/compare-fact-locales.mjs";
import { COMPARISON_EVIDENCE_COPY, COMPARISON_SOURCE_KINDS } from "../data/comparison-evidence.mjs";
import { HOME_CONVERSION_COPY, HOME_CONVERSION_LASTMOD, HOME_CONVERSION_LOCALE_LASTMOD, HOME_SHARED_CONTENT_LASTMOD } from "../data/home-conversion.mjs";
import { FIRST_DICTATION_COPY, firstDictationLastmod } from "../data/first-dictation-guide.mjs";
import { GUIDE_INTRO_COPY } from "../data/guide-intro.mjs";
import { LOCAL_SPEECH_EVIDENCE } from "../data/local-speech-evidence.mjs";
import { localizedComparisonSections, localizedComparisonFaqs } from "../data/comparison-decision-locales.mjs";
import { NATIVE_DEMO } from "../data/native-demo.mjs";
import { PRODUCT_FILM, FILM_COPY, FILM_CHAPTERS, RETIRED_FILM_URLS } from "../data/product-film.mjs";
import {
  SPEECH_TO_TEXT_MAC_GUIDE_LASTMOD,
  SPEECH_TO_TEXT_MAC_GUIDE_REFERENCES,
  speechToTextMacGuideCopy,
} from "../data/speech-to-text-mac-guide.mjs";
import {
  NO_SUBSCRIPTION_GUIDE_LASTMOD,
  NO_SUBSCRIPTION_GUIDE_REFERENCES,
  noSubscriptionGuideCopy,
} from "../data/no-subscription-guide.mjs";
import {
  OFFLINE_DICTATION_WINDOWS_GUIDE_COPY,
  OFFLINE_DICTATION_WINDOWS_GUIDE_LASTMOD,
  OFFLINE_DICTATION_WINDOWS_GUIDE_REFERENCES,
} from "../data/offline-dictation-windows-guide.mjs";
import {
  ONE_TIME_LICENSE_GUIDE_CHECKED,
  ONE_TIME_LICENSE_GUIDE_LASTMOD,
  ONE_TIME_LICENSE_GUIDE_REFERENCES,
  oneTimeLicenseGuideCopy,
} from "../data/one-time-license-guide.mjs";
import {
  JA_MAC_DICTATION_TROUBLESHOOTING_COPY,
  JA_MAC_DICTATION_TROUBLESHOOTING_LASTMOD,
  JA_MAC_DICTATION_TROUBLESHOOTING_REFERENCES,
} from "../data/ja-mac-dictation-troubleshooting.mjs";
import {
  MAC_DICTATION_NOT_WORKING_LASTMOD,
  MAC_DICTATION_NOT_WORKING_REFERENCES,
  macDictationNotWorkingCopy,
} from "../data/mac-dictation-not-working-guide.mjs";
import {
  MAC_DICTATION_SHORTCUT_LASTMOD,
  MAC_DICTATION_SHORTCUT_REFERENCES,
  macDictationShortcutCopy,
} from "../data/mac-dictation-shortcut-guide.mjs";
import {
  JA_MAC_DICTATION_SHORTCUT_LASTMOD,
  JA_MAC_DICTATION_SHORTCUT_REFERENCES,
  jaMacDictationShortcutCopy,
} from "../data/ja-mac-dictation-shortcut-guide.mjs";
import {
  JA_SPEECH_GUIDE_READY,
  JA_SPEECH_TO_TEXT_MAC_GUIDE_LASTMOD,
  JA_SPEECH_TO_TEXT_MAC_GUIDE_REFERENCES,
  jaSpeechToTextMacGuideCopy,
} from "../data/ja-speech-to-text-mac-guide.mjs";
import {
  JA_NO_SUBSCRIPTION_GUIDE_READY,
  JA_NO_SUBSCRIPTION_GUIDE_LASTMOD,
  JA_NO_SUBSCRIPTION_GUIDE_REFERENCES,
  jaNoSubscriptionGuideCopy,
} from "../data/ja-no-subscription-guide.mjs";
import {
  DE_NO_SUBSCRIPTION_GUIDE_LASTMOD,
  DE_NO_SUBSCRIPTION_GUIDE_REFERENCES,
  deNoSubscriptionGuideCopy,
} from "../data/de-no-subscription-guide.mjs";
import { DRAGON_PRICING_LASTMOD, DRAGON_PRICING_REFERENCES, dragonPricingCopy } from "../data/dragon-pricing-guide.mjs";
import { WISPR_FLOW_PRICING_LASTMOD, WISPR_FLOW_PRICING_REFERENCES, wisprFlowPricingCopy } from "../data/wispr-flow-pricing-guide.mjs";
import { BEST_DICTATION_SOFTWARE_HUB_LINK, BEST_DICTATION_SOFTWARE_LASTMOD, BEST_DICTATION_SOFTWARE_REFERENCES, bestDictationSoftwareCopy } from "../data/best-dictation-software-guide.mjs";
import { CLAUDE_CODE_GUIDE_LASTMOD, CLAUDE_CODE_GUIDE_REFERENCES, claudeCodeGuideCopy } from "../data/claude-code-guide.mjs";
import { WINDOWS_VOICE_TYPING_LASTMOD, WINDOWS_VOICE_TYPING_REFERENCES, windowsVoiceTypingCopy } from "../data/windows-voice-typing-guide.mjs";
import { WINDOWS_INSTALL_ENTRY_LASTMOD, WINDOWS_INSTALL_HELP_LASTMOD, WINDOWS_INSTALL_HELP_PATHS, WINDOWS_INSTALL_HELP_COPY, WINDOWS_INSTALL_HELP_REFERENCES, WINDOWS_INSTALL_ENTRY_COPY, windowsInstallHelpPath } from "../data/windows-installer-help.mjs";
import { TRUST_PAGES } from "../data/trust-pages.mjs";
import { MAC_APP_STORE_LABEL, MAC_APP_STORE_URL, hasMacAppStoreButton } from "../data/mac-app-store.mjs";
import { MAS_PRIVACY_LASTMOD, MAS_PRIVACY_LINKS, MAS_PRIVACY_PAGE, MAS_PRIVACY_PATH } from "../data/mas-privacy-page.mjs";
import { MAS_SUPPORT_LASTMOD, MAS_SUPPORT_LINKS, MAS_SUPPORT_PAGE, MAS_SUPPORT_PATH } from "../data/mas-support-page.mjs";
import { IMPRESSUM_READY, IMPRESSUM_LABEL } from "../data/impressum.mjs";
import { HANT, addHant, toHant } from "./lib/hant.mjs";
import { attr, escapeHtml, html } from "./lib/html.mjs";
import { priceText, priceToken, resolvePriceTokens, schemaPrice } from "./lib/price-tokens.mjs";
import { buildLocaleRoutes, buildRoutesConfig, languageChoicePaths } from "../lib/locale-routing/build-routes.mjs";
import { LOCAL_OFFER, PRICING_LASTMOD } from "../data/local-offer.mjs";
import {
  llmsLocalPriceLine,
  localOfferNodes,
  pricingFaqs,
  pricingPageAnswer,
  pricingPlanPrice,
  pricingPriceChangeSection,
} from "../data/local-offer-copy.mjs";
import { PRICING_PAGE_COPY, PRICING_PAGE_LASTMOD } from "../data/pricing-page.mjs";
import { firstPublished } from "../data/first-published.mjs";
import { DOCS_INDEX_COPY, DOCS_INDEX_LASTMOD, docsEntries } from "../data/docs-index.mjs";
import { DOCS_SHARED, docsEnvironment, docsPath } from "../data/docs-shared.mjs";

const root = resolve(new URL("..", import.meta.url).pathname);
const outDir = resolve(root, "dist");
const release = JSON.parse(readFileSync(resolve(root, "data/release.json"), "utf8"));
const DOWNLOAD_API_BASE_URL = (process.env.DICTIVO_DOWNLOAD_API_BASE_URL || "https://api.dictivo.app").replace(/\/$/, "");
const GOOGLE_SITE_VERIFICATION = "8-r56qWU5Uh_14BGcUVEGzUfsksmFWeadloEM-iv9zE";
// Rendered into the "Native and notarized" proof cell via the {dmgSizeMb} token
// so the download-size claim tracks the real artifact instead of drifting.
const dmgSizeMb = release.dmg?.size ? Math.round(release.dmg.size / 1e6) : null;
const windowsRelease = release.windows || null;
const hasWindowsArtifacts = Boolean(windowsRelease?.exe?.url && windowsRelease?.msi?.url);
const hasWindowsRelease = release.publicWindowsDownloads === true && hasWindowsArtifacts;
const sourceRedirects = existsSync(resolve(root, "_redirects"))
  ? readFileSync(resolve(root, "_redirects"), "utf8")
  : "";
// The checkout Worker on app.dictivo.app answers all three routes and picks the
// processor (CHECKOUT_MODE). The fallbacks apply only when _redirects lacks a line.
const localCheckoutTarget = redirectTargetFromSource("/checkout/local", "https://app.dictivo.app/checkout/local");
const cloudFastCheckoutTarget = redirectTargetFromSource("/checkout/cloud-fast", "https://app.dictivo.app/checkout/cloud-fast");
// The $24 renewal: a Local licence with a fresh 12-month window, bought from
// inside the app with a claim nonce.
const localRenewalCheckoutTarget = redirectTargetFromSource(
  "/checkout/local-renewal",
  "https://app.dictivo.app/checkout/local-renewal",
);
// The new desktop build opens /billing to manage a Cloud Fast subscription. The
// Worker's /billing sends it on to the billing portal for the current CHECKOUT_MODE.
const BILLING_TARGET = "https://app.dictivo.app/billing";
const transparentPng = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+P+/HgAFeAKBuc622QAAAABJRU5ErkJggg==",
  "base64",
);
const blankJpeg = Buffer.from(
  "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIQAxAAAAH/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAEFAqf/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAEDAQE/ASP/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAECAQE/ASP/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAY/Al//xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAE/IV//2gAMAwEAAgADAAAAEP/EFBQRAQAAAAAAAAAAAAAAAAAAABD/2gAIAQMBAT8QH//EFBQRAQAAAAAAAAAAAAAAAAAAABD/2gAIAQIBAT8QH//EFBQBAQAAAAAAAAAAAAAAAAAAABD/2gAIAQEAAT8QH//Z",
  "base64",
);

const WINDOWS_DOWNLOAD_COPY = {
  en: {
    badge: "Available",
    exeButton: "Download for Windows",
    msiButton: "MSI installer",
    note: (version) => `Version ${version} - Windows x64.`,
    smartscreen: WINDOWS_INSTALL_ENTRY_COPY.en.note,
  },
  de: {
    badge: "Verfügbar",
    exeButton: "Für Windows herunterladen",
    msiButton: "MSI-Installer",
    note: (version) => `Version ${version} - Windows x64.`,
    smartscreen: WINDOWS_INSTALL_ENTRY_COPY.de.note,
  },
  fr: {
    badge: "Disponible",
    exeButton: "Télécharger pour Windows",
    msiButton: "Installateur MSI",
    note: (version) => `Version ${version} - Windows x64.`,
    smartscreen: WINDOWS_INSTALL_ENTRY_COPY.fr.note,
  },
  es: {
    badge: "Disponible",
    exeButton: "Descargar para Windows",
    msiButton: "Instalador MSI",
    note: (version) => `Versión ${version} - Windows x64.`,
    smartscreen: WINDOWS_INSTALL_ENTRY_COPY.es.note,
  },
  it: {
    badge: "Disponibile",
    exeButton: "Scarica per Windows",
    msiButton: "Installer MSI",
    note: (version) => `Versione ${version} - Windows x64.`,
    smartscreen: WINDOWS_INSTALL_ENTRY_COPY.it.note,
  },
  nl: {
    badge: "Beschikbaar",
    exeButton: "Download voor Windows",
    msiButton: "MSI-installer",
    note: (version) => `Versie ${version} - Windows x64.`,
    smartscreen: WINDOWS_INSTALL_ENTRY_COPY.nl.note,
  },
  pt: {
    badge: "Disponível",
    exeButton: "Baixar para Windows",
    msiButton: "Instalador MSI",
    note: (version) => `Versão ${version} - Windows x64.`,
    smartscreen: WINDOWS_INSTALL_ENTRY_COPY.pt.note,
  },
  zh: {
    badge: "可用",
    exeButton: "下载 Windows 版",
    msiButton: "MSI 安装包",
    note: (version) => `版本 ${version} - Windows x64。`,
    smartscreen: WINDOWS_INSTALL_ENTRY_COPY.zh.note,
  },
  ja: {
    badge: "利用可能",
    exeButton: "Windows 版をダウンロード",
    msiButton: "MSI インストーラ",
    note: (version) => `バージョン ${version} - Windows x64。`,
    smartscreen: WINDOWS_INSTALL_ENTRY_COPY.ja.note,
  },
  ko: {
    badge: "사용 가능",
    exeButton: "Windows용 다운로드",
    msiButton: "MSI 설치 파일",
    note: (version) => `버전 ${version} - Windows x64.`,
    smartscreen: WINDOWS_INSTALL_ENTRY_COPY.ko.note,
  },
};

function jsonForScript(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

function windowsDownloadCopy(code) {
  return WINDOWS_DOWNLOAD_COPY[code] || WINDOWS_DOWNLOAD_COPY.en;
}

function localeByCode(code) {
  const locale = LOCALES.find((item) => item.code === code);
  if (!locale) throw new Error(`Unknown locale: ${code}`);
  return locale;
}

function absoluteUrl(path) {
  return new URL(path, BASE_URL).toString();
}

function downloadUrl(platform, content, options = {}) {
  const path = platform === "windows" ? "/download/windows" : "/download/mac";
  const url = new URL(path, DOWNLOAD_API_BASE_URL);
  url.searchParams.set("version", release.version);
  url.searchParams.set("utm_source", "site");
  url.searchParams.set("utm_medium", "download_cta");
  url.searchParams.set("utm_campaign", `release_${release.version}`);
  url.searchParams.set("utm_content", content);
  if (options.artifact) url.searchParams.set("artifact", options.artifact);
  return url.toString();
}

function downloadData(platform, content, options = {}) {
  const artifact = options.artifact || (platform === "windows" ? "nsis" : "dmg");
  return ` data-platform="${attr(platform)}" data-release-version="${attr(release.version)}" data-artifact="${attr(artifact)}" data-download-content="${attr(content)}"`;
}

function redirectTargetFromSource(route, fallback) {
  const line = sourceRedirects
    .split(/\r?\n/)
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${route} `));
  if (!line) return fallback;
  return line.split(/\s+/)[1] || fallback;
}

function comparePath(slug = "") {
  return slug ? `/compare/${slug}/` : "/compare/";
}

function localizedComparePath(code, slug = "") {
  if (code === "en") return comparePath(slug);
  const locale = localeByCode(code);
  return `${locale.path}compare/${slug ? `${slug}/` : ""}`;
}

function localePath(code, fragment = "") {
  const locale = localeByCode(code);
  return `${locale.path}${fragment}`;
}

function localeUrl(code) {
  return absoluteUrl(localeByCode(code).path);
}

function localizedCompareUrl(code, slug = "") {
  return absoluteUrl(localizedComparePath(code, slug));
}

function macGuidePath(code) {
  if (code === "en") return "/mac-model-guide/";
  return `${localeByCode(code).path}mac-model-guide/`;
}

function macGuideUrl(code) {
  return absoluteUrl(macGuidePath(code));
}

function privacyProofPath(code) {
  if (code === "en") return "/privacy-proof/";
  return `${localeByCode(code).path}privacy-proof/`;
}

function privacyProofUrl(code) {
  return absoluteUrl(privacyProofPath(code));
}

function offlineDictationGuidePath(code) {
  if (code === "en") return "/guides/offline-dictation-on-mac/";
  return `${localeByCode(code).path}guides/offline-dictation-on-mac/`;
}

function offlineDictationGuideUrl(code) {
  return absoluteUrl(offlineDictationGuidePath(code));
}

function benchmarkMethodGuidePath() {
  return "/guides/mac-dictation-benchmark-method/";
}

function benchmarkMethodGuideUrl() {
  return absoluteUrl(benchmarkMethodGuidePath());
}

// The Mac speech-to-text and no-subscription guides exist in English; each gains its Japanese
// twin (Batch B3) once that data file's *_READY flag is true. The no-subscription guide also exists
// in German. English is the x-default.
const SPEECH_TO_TEXT_MAC_GUIDE_PATHS = Object.freeze({
  en: "/guides/best-speech-to-text-apps-for-mac/",
  ...(JA_SPEECH_GUIDE_READY ? { ja: "/ja/guides/best-speech-to-text-apps-for-mac/" } : {}),
});

const NO_SUBSCRIPTION_GUIDE_PATHS = Object.freeze({
  en: "/guides/mac-dictation-app-no-subscription/",
  de: "/de/guides/mac-dictation-app-no-subscription/",
  ...(JA_NO_SUBSCRIPTION_GUIDE_READY ? { ja: "/ja/guides/mac-dictation-app-no-subscription/" } : {}),
});

function speechToTextMacGuidePath(code = "en") {
  return SPEECH_TO_TEXT_MAC_GUIDE_PATHS[code];
}

function speechToTextMacGuideUrl(code = "en") {
  return absoluteUrl(speechToTextMacGuidePath(code));
}

function speechToTextMacGuideCopyForRender() {
  return speechToTextMacGuideCopy({ windows: hasWindowsRelease });
}

function jaSpeechToTextMacGuideCopyForRender() {
  return jaSpeechToTextMacGuideCopy({ windows: hasWindowsRelease });
}

function speechGuideHrefForLocale(item) {
  return SPEECH_TO_TEXT_MAC_GUIDE_PATHS[item.code] ?? localePath(item.code);
}

function noSubscriptionGuidePath(code = "en") {
  return NO_SUBSCRIPTION_GUIDE_PATHS[code];
}

function noSubscriptionGuideUrl(code = "en") {
  return absoluteUrl(noSubscriptionGuidePath(code));
}

function noSubscriptionGuideCopyForRender() {
  return noSubscriptionGuideCopy({ windows: hasWindowsRelease });
}

function jaNoSubscriptionGuideCopyForRender() {
  return jaNoSubscriptionGuideCopy({ windows: hasWindowsRelease });
}

function deNoSubscriptionGuideCopyForRender() {
  return deNoSubscriptionGuideCopy({ windows: hasWindowsRelease });
}

function noSubscriptionHrefForLocale(item) {
  return NO_SUBSCRIPTION_GUIDE_PATHS[item.code] ?? localePath(item.code);
}

function offlineDictationWindowsGuidePath() {
  return "/guides/offline-dictation-on-windows/";
}

function offlineDictationWindowsGuideUrl() {
  return absoluteUrl(offlineDictationWindowsGuidePath());
}

function oneTimeLicenseGuidePath() {
  return "/guides/dictation-app-mac-windows-one-time-license/";
}

function oneTimeLicenseGuideUrl() {
  return absoluteUrl(oneTimeLicenseGuidePath());
}

function oneTimeLicenseGuideCopyForRender() {
  return oneTimeLicenseGuideCopy({ windows: hasWindowsRelease });
}

// The Mac dictation troubleshooting guide exists in English and Japanese; English is the
// x-default for every other language.
const MAC_DICTATION_TROUBLESHOOTING_PATHS = Object.freeze({
  en: "/guides/mac-dictation-not-working/",
  ja: "/ja/guides/mac-dictation-not-working/",
});

function jaMacDictationTroubleshootingPath() {
  return MAC_DICTATION_TROUBLESHOOTING_PATHS.ja;
}

function jaMacDictationTroubleshootingUrl() {
  return absoluteUrl(jaMacDictationTroubleshootingPath());
}

function macDictationNotWorkingPath() {
  return MAC_DICTATION_TROUBLESHOOTING_PATHS.en;
}

function macDictationNotWorkingUrl() {
  return absoluteUrl(macDictationNotWorkingPath());
}

function macDictationNotWorkingCopyForRender() {
  return macDictationNotWorkingCopy({ windows: hasWindowsRelease });
}

// The Mac dictation shortcut guide exists in English and Japanese; English is the x-default.
const MAC_DICTATION_SHORTCUT_PATHS = Object.freeze({
  en: "/guides/mac-dictation-shortcut/",
  ja: "/ja/guides/mac-dictation-shortcut/",
});

function macDictationShortcutPath() {
  return MAC_DICTATION_SHORTCUT_PATHS.en;
}

function macDictationShortcutUrl() {
  return absoluteUrl(macDictationShortcutPath());
}

function macDictationShortcutCopyForRender() {
  return macDictationShortcutCopy({ windows: hasWindowsRelease, troubleshootingPath: macDictationNotWorkingPath() });
}

function jaMacDictationShortcutPath() {
  return MAC_DICTATION_SHORTCUT_PATHS.ja;
}

function jaMacDictationShortcutUrl() {
  return absoluteUrl(jaMacDictationShortcutPath());
}

// Site paths come in as arguments, so the module needs no change when Japanese gets /ja/pricing/.
function jaMacDictationShortcutCopyForRender() {
  return jaMacDictationShortcutCopy({
    windows: hasWindowsRelease,
    troubleshootingPath: jaMacDictationTroubleshootingPath(),
    pricingPath: pricingHref("ja"),
    firstDictationPath: firstDictationPath("ja"),
  });
}

// Keep help next to the actual EXE actions, including the first-screen download pair. A hidden
// link is for Windows visitors only; site.js reveals it.
function renderWindowsInstallHelpLink(code, placement, { hidden = false } = {}) {
  const copy = WINDOWS_INSTALL_ENTRY_COPY[code];
  return `<a class="windows-install-help windows-install-help--${placement}" href="${attr(windowsInstallHelpPath(code))}" data-windows-install-help data-help-placement="${placement}"${hidden ? " hidden" : ""}>
                <svg class="windows-install-help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 3v1"/></svg>
                <span class="windows-install-help-copy"><strong>${html(copy.shortTitle)}</strong><span>${html(copy.shortNote)}</span></span>
                <span class="windows-install-help-arrow" aria-hidden="true">→</span>
              </a>`;
}

function windowsInstallHelpCopyForRender(code) {
  const copy = WINDOWS_INSTALL_HELP_COPY[code];
  if (code !== "zh-hant") return copy;
  const localizeLinks = (links) => links?.map(([label, href]) => [label, href.replace(/^\/zh\//, "/zh-hant/")]);
  return { ...copy, answerLinks: localizeLinks(copy.answerLinks), sections: copy.sections.map((section) => ({ ...section, links: localizeLinks(section.links) })) };
}

function windowsVoiceTypingPath() {
  return "/guides/windows-voice-typing-not-working/";
}

function windowsVoiceTypingUrl() {
  return absoluteUrl(windowsVoiceTypingPath());
}

function windowsVoiceTypingCopyForRender() {
  return windowsVoiceTypingCopy({ windows: hasWindowsRelease, offlineGuidePath: offlineDictationWindowsGuidePath() });
}

// Pricing facts pages for other dictation products (English only). Each quotes a Dictivo price
// in its closing section, so its date also follows PRICING_LASTMOD.
function dragonPricingPath() {
  return "/guides/dragon-pricing/";
}

function dragonPricingUrl() {
  return absoluteUrl(dragonPricingPath());
}

function dragonPricingCopyForRender() {
  return dragonPricingCopy({ windows: hasWindowsRelease });
}

function dragonPricingLastmod() {
  return latestDate(DRAGON_PRICING_LASTMOD, PRICING_LASTMOD);
}

function wisprFlowPricingPath() {
  return "/guides/wispr-flow-pricing/";
}

function wisprFlowPricingUrl() {
  return absoluteUrl(wisprFlowPricingPath());
}

function wisprFlowPricingCopyForRender() {
  return wisprFlowPricingCopy({ windows: hasWindowsRelease });
}

function wisprFlowPricingLastmod() {
  return latestDate(WISPR_FLOW_PRICING_LASTMOD, PRICING_LASTMOD);
}

function bestDictationSoftwarePath() {
  return "/guides/best-dictation-software/";
}

function bestDictationSoftwareUrl() {
  return absoluteUrl(bestDictationSoftwarePath());
}

function bestDictationSoftwareCopyForRender() {
  return bestDictationSoftwareCopy({ windows: hasWindowsRelease });
}

// The page quotes Dictivo's price, so its date never precedes PRICING_LASTMOD.
function bestDictationSoftwareLastmod() {
  return latestDate(BEST_DICTATION_SOFTWARE_LASTMOD, PRICING_LASTMOD);
}

function claudeCodeGuidePath() {
  return "/guides/dictate-into-claude-code-and-cursor-on-mac/";
}

function claudeCodeGuideUrl() {
  return absoluteUrl(claudeCodeGuidePath());
}

function claudeCodeGuideCopyForRender() {
  return claudeCodeGuideCopy({ windows: hasWindowsRelease });
}

// The docs section (data/docs-index.mjs): every entry, and the ones whose copy says ready: true.
// Only ready pages are written, listed and linked.
function docsEntriesForRender() {
  return docsEntries({ windows: hasWindowsRelease });
}

function readyDocsEntriesForRender() {
  return docsEntriesForRender().filter((entry) => entry.ready);
}

function docsUrl(slug = "") {
  return absoluteUrl(docsPath(slug));
}

// A docs page that shows a Dictivo price reports at least PRICING_LASTMOD in the sitemap.
function docsPageLastmod(entry) {
  return latestDate(entry.lastmod, showsPrice(entry) && PRICING_LASTMOD);
}

function mediaKitPath() {
  return "/media-kit/";
}

// Languages with a pricing page (PRICING_PAGE_COPY) link to it; the others keep linking to
// the pricing section of their homepage. The homepage hero button stays an in-page anchor.
function pricingPath(code) {
  if (!PRICING_PAGE_COPY[code]) throw new Error(`No pricing page for ${code}`);
  return code === "en" ? "/pricing/" : `${localeByCode(code).path}pricing/`;
}

function pricingHref(code) {
  return PRICING_PAGE_COPY[code] ? pricingPath(code) : localePath(code, "#pricing");
}

function pricingUrl(code) {
  return absoluteUrl(pricingHref(code));
}

function mediaKitUrl() {
  return absoluteUrl(mediaKitPath());
}

function trustPath(slug) {
  return `/${slug}/`;
}

function trustUrl(slug) {
  return absoluteUrl(trustPath(slug));
}

function hasLocalizedTrustPage(page) {
  return Boolean(page.locales);
}

function localizedTrustPath(code, slug) {
  if (code === "en") return trustPath(slug);
  return `${localeByCode(code).path}${slug}/`;
}

function localizedTrustUrl(code, slug) {
  return absoluteUrl(localizedTrustPath(code, slug));
}

function localizedTrustPage(page, currentCode = "en") {
  const localized = currentCode === "en" ? {} : page.locales?.[currentCode] || {};
  return {
    ...page,
    ...localized,
    slug: page.slug,
    navLabel: localized.navLabel || page.navLabel,
    lastModified: localized.lastModified || page.lastModified,
  };
}

function localizeTrustHref(href, currentCode = "en") {
  if (href === "/privacy-proof/") return privacyProofPath(currentCode);
  const target = TRUST_PAGES.find((page) => href === trustPath(page.slug));
  if (target && hasLocalizedTrustPage(target)) return localizedTrustPath(currentCode, target.slug);
  return href;
}

// {competitorFact} lets a localized row keep its own framing while the actual
// competitor fact stays single-sourced in the English row. Without it the
// localized fact rows could only say "check the vendor's current offer", and
// translating the numbers into nine languages would multiply by nine the
// staleness we already have to chase every time a competitor reprices.
function fillCompareTemplate(value, page, row) {
  return value
    .replaceAll("{competitorFact}", row?.competitor ?? "")
    .replaceAll("{competitor}", page.competitor);
}

const COMPARE_I18N = {
  en: {
    skipComparison: "Skip to comparison",
    skipComparisons: "Skip to comparisons",
    languageAria: "Change comparison page language",
    updatedLabel: "Last updated:",
    hubEyebrow: "Comparison hub",
    hubMetaTitle: COMPARE_HUB.metaTitle,
    hubMetaDescription: COMPARE_HUB.metaDescription,
    hubH1: COMPARE_HUB.h1,
    hubLede: COMPARE_HUB.lede,
    hubGridLabel: "Dictivo comparison pages",
    cardTitle: "{competitor} alternative",
    cardCta: "Compare Dictivo with {competitor}",
    pageTitle: "{competitor} Alternative: Local Desktop Dictation",
    pageMeta:
      "Compare Dictivo with {competitor} across privacy, pricing, platforms, and local desktop dictation workflow.",
    pageH1: "{competitor} alternative for local desktop dictation",
    eyebrow: "Compare alternatives",
    intro: [
      "This localized comparison explains where {competitor} can make sense, then shows where Dictivo's local-first desktop workflow fits better.",
      "Use the quick table and decision notes to compare privacy, pricing, platform support, and the Local versus Cloud Fast boundary.",
    ],
    quickAria: "Quick comparison",
    quickPrefix: "{competitor}:",
    quickTake: [
      ["Best for", "Private local desktop dictation", "{competitor}'s existing workflow"],
      ["Dictivo model", "{{price.local.inline}} once, Tiny free forever, 7-day full Local trial", "See {competitor} pricing and trial notes below"],
      ["Privacy model", "Local mode by default", "See processing-location details below"],
    ],
    atAGlanceTitle: "{competitor} vs Dictivo at a glance",
    tableCaption: "{competitor} vs Dictivo at a glance",
    questionHeader: "Question",
    competitorHeader: "{competitor}",
    rowLabels: {
      "Processing location": "Processing location",
      "Trains AI on your voice": "Trains AI on your voice",
      "Works fully offline": "Works fully offline",
      "Account required": "Account required",
      "Pricing model": "Pricing model",
      "Free tier / trial": "Free tier / trial",
      Platforms: "Platforms",
      "Privacy boundary": "Privacy boundary",
    },
    dictivoRows: {
      "Processing location":
        "Local mode runs on your device. Optional Cloud Fast is separate and only used when you select it.",
      "Trains AI on your voice": "Never in Local mode.",
      "Works fully offline": "Yes in Local mode after the local model is installed.",
      "Account required": "No Dictivo account for Local dictation.",
      "Pricing model": "{{price.local.inline}} once, 12 months of updates, then optional update renewal at {{price.renewal.inline}} a year.",
      "Free tier / trial":
        "Tiny free forever plus a 7-day full Local trial with every local model unlocked.",
      Platforms: "macOS and Windows x64 public beta are available now.",
      "Privacy boundary":
        "Local mode keeps transcripts, history, dictionary terms, snippets, and settings on your device. No Dictivo account is required for Local dictation.",
    },
    sections: [
      {
        title: "Where {competitor} can make sense",
        paragraphs: [
          "{competitor} may be the right choice if its platform support, existing workflow, team features, or cloud model behavior match what you need today.",
          "The comparison below does not treat every competitor as weak. It separates product fit from Dictivo's narrower promise: private desktop dictation that starts locally.",
        ],
        bullets: [
          "Choose the competitor when you need its specific platform or workflow advantages.",
          "Compare the current offer, trial limits, and privacy tradeoffs before you choose.",
          "Use Dictivo when the default path should be local desktop transcription with no Dictivo account.",
        ],
      },
      {
        title: "Where Dictivo is different",
        paragraphs: [
          "Dictivo is built around Local mode first. Speech recognition runs on the device, and transcripts, history, dictionary terms, snippets, and local settings stay on the machine.",
          "Cloud Fast is intentionally separate. Use it only for recordings where speed matters more than local-only processing.",
        ],
        bullets: [
          "Tiny stays free forever.",
          "A 7-day full Local trial unlocks every local model.",
          "Dictivo Local is {{price.local.inline}} once, with optional update renewals after the first year.",
          "The Local workflow does not require a Dictivo transcription account.",
        ],
      },
      {
        title: "Who should choose which",
        cards: [
          {
            title: "Choose {competitor} if",
            items: [
              "You need its current platform coverage or product-specific workflow.",
              "You are comfortable with the processing and account model described in its documentation.",
              "Its subscription, lifetime price, or built-in status fits your budget better.",
            ],
          },
          {
            title: "Choose Dictivo if",
            items: [
              "You want local desktop dictation as the default path.",
              "You prefer no Dictivo account for Local mode.",
              "You want a lower one-time Local license after trying every local model for 7 days.",
            ],
          },
        ],
      },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      [
        "Is Dictivo an alternative to {competitor}?",
        "Yes. Dictivo is an alternative when you want a local-first desktop dictation workflow with optional Cloud Fast instead of making cloud processing the default.",
      ],
      [
        "Can I use Dictivo without a Dictivo account?",
        "Yes. Local dictation does not require a Dictivo account. The optional Cloud Fast path is separate from Local mode.",
      ],
      [
        "What can I try for free?",
        "Tiny stays free forever, and new installs get a 7-day full Local trial with every local model unlocked plus 10 lifetime Cloud Fast minutes on that device.",
      ],
      [
        "What can I try before buying?",
        "Tiny stays free forever. New installs also get a 7-day full Local trial with every local model unlocked and 10 lifetime Cloud Fast minutes on that device.",
      ],
      [
        "Which should I choose?",
        "Choose Dictivo if private desktop dictation and buy-once Local pricing matter most. Choose the competitor if its platform support, cloud features, or built-in workflow matters more.",
      ],
    ],
    ctaTitle: "Try Dictivo free for 7 days.",
    ctaBody:
      "Every local model unlocked, no Dictivo account for Local mode. Buy Local for {{price.local.inline}} once if it fits your workflow.",
    ctaPrimary: "Try Dictivo free for 7 days",
    ctaSecondary: "See pricing",
    resourceAria: "Comparison next steps",
    resourcePricing: "Compare Dictivo pricing and plans",
    resourceRelated: "See how Dictivo compares to {competitor}",
    compareFooter: "Compare alternatives",
    footerAlternative: "{competitor} alternative",
    teaserTitle: "Choosing against another dictation app?",
    teaserBody:
      "Compare Dictivo with the tools people usually evaluate first: cloud dictation, local mode systems, file transcription apps, low-cost indie tools, and Apple's built-in Dictation.",
  },
  de: {
    skipComparison: "Zum Vergleich springen",
    skipComparisons: "Zu den Vergleichen springen",
    languageAria: "Sprache der Vergleichsseite ändern",
    updatedLabel: "Zuletzt aktualisiert:",
    hubEyebrow: "Vergleichs-Hub",
    hubMetaTitle: "Dictivo-Vergleiche: Alternativen für lokales Mac-Diktat",
    hubMetaDescription:
      "Vergleichen Sie Dictivo mit Wispr Flow, Superwhisper, MacWhisper, VoiceInk und macOS Dictation nach Datenschutz, Preis und Workflow.",
    hubH1: "Dictivo mit anderen Diktier-Tools vergleichen",
    hubLede:
      "Ein praktischer Einstieg für private Mac-Diktier-Workflows. Jede Seite zeigt, wo das andere Produkt gut passt und wo Dictivos lokaler Ansatz sinnvoller ist.",
    hubGridLabel: "Dictivo-Vergleichsseiten",
    cardTitle: "{competitor}-Alternative",
    cardCta: "Dictivo mit {competitor} vergleichen",
    pageTitle: "{competitor}-Alternative: lokales Mac-Diktat mit Dictivo",
    pageMeta:
      "Vergleichen Sie Dictivo mit {competitor}: Datenschutz, Preis, Plattformen und lokaler Mac-Diktier-Workflow.",
    pageH1: "{competitor}-Alternative für lokales Mac-Diktat",
    eyebrow: "Alternativen vergleichen",
    intro: [
      "Diese Vergleichsseite zeigt, wann {competitor} sinnvoll sein kann und wann Dictivos lokaler Mac-Workflow besser passt.",
      "Nutzen Sie die Kurzübersicht und Entscheidungshinweise, um Datenschutz, Preis, Plattformen und Local versus Cloud Fast zu prüfen.",
    ],
    quickAria: "Kurzvergleich",
    quickPrefix: "{competitor}:",
    quickTake: [
      ["Am besten für", "Privates lokales Mac-Diktat", "Den bestehenden {competitor}-Workflow"],
      ["Dictivo-Modell", "{{price.local.inline}} einmalig, Tiny dauerhaft gratis, 7 Tage voller Local-Test", "Siehe Preis- und Testnotizen unten"],
      ["Datenschutzmodell", "Local standardmäßig", "Siehe Details zum Verarbeitungsort unten"],
    ],
    atAGlanceTitle: "{competitor} vs. Dictivo auf einen Blick",
    tableCaption: "{competitor} vs. Dictivo auf einen Blick",
    questionHeader: "Frage",
    competitorHeader: "{competitor}",
    rowLabels: {
      "Processing location": "Verarbeitungsort",
      "Trains AI on your voice": "Trainiert KI mit Ihrer Stimme",
      "Works fully offline": "Vollständig offline nutzbar",
      "Account required": "Konto erforderlich",
      "Pricing model": "Preismodell",
      "Free tier / trial": "Gratisversion / Testphase",
      Platforms: "Plattformen",
      "Privacy boundary": "Datenschutzgrenze",
    },
    dictivoRows: {
      "Processing location": "Local-Modus läuft auf dem Mac. Cloud Fast bleibt separat und wird nur genutzt, wenn Sie es wählen.",
      "Trains AI on your voice": "Nie im Local-Modus.",
      "Works fully offline": "Ja, im Local-Modus nach Installation des lokalen Modells.",
      "Account required": "Kein Dictivo-Konto für Local-Diktat.",
      "Pricing model": "{{price.local.inline}} einmalig, 12 Monate Updates, danach optionale Verlängerung für {{price.renewal.inline}} pro Jahr.",
      "Free tier / trial": "Tiny dauerhaft gratis plus 7 Tage voller Local-Test mit allen lokalen Modellen.",
      Platforms: "macOS und Windows x64 sind jetzt verfügbar.",
      "Privacy boundary": "Local-Modus hält Transkripte, Verlauf, Wörterbuch, Snippets und Einstellungen auf dem Mac. Für Local-Diktat ist kein Dictivo-Konto nötig.",
    },
    sections: [
      {
        title: "Wann {competitor} sinnvoll sein kann",
        paragraphs: [
          "{competitor} kann passen, wenn Plattformabdeckung, bestehender Workflow, Teamfunktionen oder Cloud-Modellverhalten genau Ihren Bedarf treffen.",
          "Dieser Vergleich macht Wettbewerber nicht künstlich klein. Er trennt Produkt-Fit von Dictivos engerem Versprechen: privates Mac-Diktat, das lokal startet.",
        ],
        bullets: [
          "Wählen Sie den Wettbewerber, wenn Sie seine spezifischen Plattform- oder Workflow-Vorteile brauchen.",
          "Vergleichen Sie das aktuelle Angebot, die Testphase und die Datenschutzabwägung vor der Entscheidung.",
          "Nutzen Sie Dictivo, wenn der Standardpfad lokale Mac-Transkription ohne Dictivo-Konto sein soll.",
        ],
      },
      {
        title: "Worin Dictivo anders ist",
        paragraphs: [
          "Dictivo ist zuerst um Local mode gebaut. Spracherkennung läuft auf dem Mac; Transkripte, Verlauf, Wörterbuch, Textbausteine und lokale Einstellungen bleiben auf dem Gerät.",
          "Cloud Fast ist bewusst getrennt. Nutzen Sie es nur für Aufnahmen, bei denen Geschwindigkeit wichtiger ist als reine lokale Verarbeitung.",
        ],
        bullets: [
          "Tiny bleibt dauerhaft gratis.",
          "Der 7-tägige volle Local-Test entsperrt jedes lokale Modell.",
          "Dictivo Local kostet {{price.local.inline}} einmalig, mit optionaler Update-Verlängerung nach dem ersten Jahr.",
          "Der Local-Workflow erfordert kein Dictivo-Transkriptionskonto.",
        ],
      },
      {
        title: "Wer welches Produkt wählen sollte",
        cards: [
          {
            title: "{competitor} wählen, wenn",
            items: [
              "Sie die aktuelle Plattformabdeckung oder einen produktspezifischen Workflow brauchen.",
              "Das in der Dokumentation beschriebene Verarbeitungs- und Kontomodell für Sie passt.",
              "Abo, Lifetime-Preis oder eingebauter Systemstatus besser zu Ihrem Budget passen.",
            ],
          },
          {
            title: "Dictivo wählen, wenn",
            items: [
              "Lokales Mac-Diktat Ihr Standardpfad sein soll.",
              "Sie für Local mode kein Dictivo-Konto möchten.",
              "Sie nach 7 Tagen Test aller lokalen Modelle lieber eine niedrigere Einmalzahlung nutzen.",
            ],
          },
        ],
      },
    ],
    faqTitle: "Häufige Fragen",
    faqs: [
      ["Ist Dictivo eine Alternative zu {competitor}?", "Ja. Dictivo ist eine Alternative, wenn Sie einen lokalen Mac-Diktier-Workflow mit optionalem Cloud Fast suchen."],
      ["Kann ich Dictivo ohne Dictivo-Konto nutzen?", "Ja. Local-Diktat benötigt kein Dictivo-Konto. Cloud Fast bleibt ein separater optionaler Pfad."],
      ["Was kann ich kostenlos testen?", "Tiny bleibt dauerhaft gratis. Neue Installationen erhalten 7 Tage vollen Local-Test mit allen lokalen Modellen plus 10 lebenslange Cloud-Fast-Minuten auf diesem Gerät."],
      ["Was kann ich vor dem Kauf testen?", "Tiny bleibt dauerhaft gratis. Neue Installationen erhalten außerdem 7 Tage vollen Local-Test mit allen lokalen Modellen plus 10 lebenslange Cloud-Fast-Minuten auf diesem Gerät."],
      ["Was sollte ich wählen?", "Wählen Sie Dictivo, wenn privates Mac-Diktat und Buy-once-Local-Preis am wichtigsten sind. Wählen Sie den Wettbewerber, wenn Plattformabdeckung oder Cloud-Funktionen wichtiger sind."],
    ],
    ctaTitle: "Dictivo 7 Tage kostenlos testen.",
    ctaBody: "Alle lokalen Modelle entsperrt, kein Dictivo-Konto für Local mode. Dictivo Local kostet {{price.local.inline}} einmalig, wenn es passt.",
    ctaPrimary: "Dictivo 7 Tage testen",
    ctaSecondary: "Preise ansehen",
    resourceAria: "Nächste Vergleichsschritte",
    resourcePricing: "Dictivo-Preise und Pläne vergleichen",
    resourceRelated: "Weitere Alternative: {competitor}",
    compareFooter: "Alternativen vergleichen",
    footerAlternative: "{competitor}-Alternative",
    teaserTitle: "Vergleichen Sie gerade Diktier-Apps?",
    teaserBody:
      "Vergleichen Sie Dictivo mit Cloud-Diktat, lokalen Modus-Systemen, Datei-Transkription, günstigen Indie-Tools und Apples eingebautem Diktat.",
  },
  fr: {
    skipComparison: "Aller au comparatif",
    skipComparisons: "Aller aux comparatifs",
    languageAria: "Changer la langue du comparatif",
    updatedLabel: "Dernière mise à jour :",
    hubEyebrow: "Hub de comparaison",
    hubMetaTitle: "Comparatifs Dictivo : alternatives de dictée locale pour Mac",
    hubMetaDescription:
      "Comparez Dictivo avec Wispr Flow, Superwhisper, MacWhisper, VoiceInk et la dictée macOS selon la confidentialité, le prix et le flux de travail.",
    hubH1: "Comparer Dictivo avec d'autres outils de dictée",
    hubLede:
      "Un hub pratique pour choisir une dictée privée sur Mac. Chaque comparatif commence par les points forts du produit concurrent, puis situe Dictivo.",
    hubGridLabel: "Pages de comparaison Dictivo",
    cardTitle: "Alternative à {competitor}",
    cardCta: "Comparer Dictivo avec {competitor}",
    pageTitle: "Alternative à {competitor} : dictée locale avec Dictivo",
    pageMeta:
      "Comparez Dictivo avec {competitor} : confidentialité, prix, plateformes et flux de dictée locale sur Mac.",
    pageH1: "Alternative à {competitor} pour la dictée locale sur Mac",
    eyebrow: "Comparer les alternatives",
    intro: [
      "Cette page explique quand {competitor} peut convenir, puis où le flux local de Dictivo sur Mac devient plus pertinent.",
      "Consultez le tableau rapide et les notes de décision pour comparer confidentialité, prix, plateformes et frontière entre Local et Cloud Fast.",
    ],
    quickAria: "Comparatif rapide",
    quickPrefix: "{competitor} :",
    quickTake: [
      ["Idéal pour", "Dictée Mac locale et privée", "Le flux existant de {competitor}"],
      ["Modèle Dictivo", "{{price.local.inline}} une fois, Tiny gratuit à vie, essai Local complet 7 jours", "Voir les notes de prix et d'essai ci-dessous"],
      ["Modèle de confidentialité", "Local par défaut", "Voir les détails de traitement ci-dessous"],
    ],
    atAGlanceTitle: "{competitor} vs Dictivo en bref",
    tableCaption: "{competitor} vs Dictivo en bref",
    questionHeader: "Question",
    competitorHeader: "{competitor}",
    rowLabels: {
      "Processing location": "Lieu de traitement",
      "Trains AI on your voice": "Entraîne l'IA avec votre voix",
      "Works fully offline": "Fonctionne entièrement hors ligne",
      "Account required": "Compte requis",
      "Pricing model": "Modèle tarifaire",
      "Free tier / trial": "Offre gratuite / essai",
      Platforms: "Plateformes",
      "Privacy boundary": "Limite de confidentialité",
    },
    dictivoRows: {
      "Processing location": "Le mode Local fonctionne sur votre Mac. Cloud Fast reste séparé et ne s'utilise que si vous le choisissez.",
      "Trains AI on your voice": "Jamais en mode Local.",
      "Works fully offline": "Oui en mode Local après installation du modèle.",
      "Account required": "Pas de compte Dictivo pour la dictée locale.",
      "Pricing model": "{{price.local.inline}} une fois, 12 mois de mises à jour, puis renouvellement optionnel à {{price.renewal.inline}} par an.",
      "Free tier / trial": "Tiny gratuit à vie plus essai Local complet de 7 jours avec tous les modèles.",
      Platforms: "macOS et Windows x64 sont disponibles maintenant.",
      "Privacy boundary": "Le mode Local garde transcriptions, historique, dictionnaire, extraits et réglages sur le Mac. Aucun compte Dictivo n'est requis pour la dictée Local.",
    },
    sections: [
      {
        title: "Quand {competitor} peut convenir",
        paragraphs: [
          "{competitor} peut être le bon choix si sa couverture de plateformes, son workflow, ses fonctions d'équipe ou son cloud correspondent à votre besoin actuel.",
          "Ce comparatif ne dénigre pas les concurrents. Il sépare l'adéquation produit de la promesse plus ciblée de Dictivo : une dictée Mac privée qui commence en local.",
        ],
        bullets: [
          "Choisissez le concurrent si vous avez besoin de ses avantages spécifiques.",
          "Comparez l'offre actuelle, l'essai et les compromis de confidentialité avant de choisir.",
          "Choisissez Dictivo si la voie par défaut doit être une transcription locale sur Mac sans compte Dictivo.",
        ],
      },
      {
        title: "Ce qui rend Dictivo différent",
        paragraphs: [
          "Dictivo est d'abord conçu autour du mode Local. La reconnaissance vocale s'exécute sur le Mac, et les transcriptions, l'historique, le dictionnaire, les extraits et les réglages locaux restent sur la machine.",
          "Cloud Fast reste séparé. Utilisez-le seulement quand la vitesse compte plus qu'un traitement strictement local.",
        ],
        bullets: [
          "Tiny reste gratuit à vie.",
          "L'essai Local complet de 7 jours déverrouille tous les modèles locaux.",
          "Dictivo Local coûte {{price.local.inline}} une fois, avec renouvellement de mises à jour optionnel après un an.",
          "Le flux Local ne nécessite pas de compte de transcription Dictivo.",
        ],
      },
      {
        title: "Qui devrait choisir quoi",
        cards: [
          {
            title: "Choisissez {competitor} si",
            items: [
              "Vous avez besoin de sa couverture de plateformes ou de son workflow propre.",
              "Son modèle de traitement et de compte vous convient.",
              "Son abonnement, son prix à vie ou son intégration système correspondent mieux à votre budget.",
            ],
          },
          {
            title: "Choisissez Dictivo si",
            items: [
              "Vous voulez que la dictée locale sur Mac soit le chemin par défaut.",
              "Vous préférez ne pas créer de compte Dictivo pour le mode Local.",
              "Vous voulez essayer tous les modèles locaux 7 jours puis payer un prix unique plus bas.",
            ],
          },
        ],
      },
    ],
    faqTitle: "Questions fréquentes",
    faqs: [
      ["Dictivo est-il une alternative à {competitor} ?", "Oui. Dictivo est une alternative si vous voulez une dictée Mac locale d'abord, avec Cloud Fast en option."],
      ["Puis-je utiliser Dictivo sans compte Dictivo ?", "Oui. La dictée locale ne demande pas de compte Dictivo. Cloud Fast est un chemin optionnel séparé."],
      ["Que puis-je essayer gratuitement ?", "Tiny reste gratuit à vie. Les nouvelles installations obtiennent 7 jours d'essai Local complet avec tous les modèles locaux, plus 10 minutes Cloud Fast à vie sur cet appareil."],
      ["Que puis-je essayer avant d'acheter ?", "Tiny reste gratuit à vie. Les nouvelles installations reçoivent aussi 7 jours d'essai Local complet avec tous les modèles locaux déverrouillés, plus 10 minutes Cloud Fast à vie sur cet appareil."],
      ["Que choisir ?", "Choisissez Dictivo si la dictée Mac privée et le prix Local en achat unique comptent le plus. Choisissez l'autre outil si ses plateformes ou fonctions cloud comptent davantage."],
    ],
    ctaTitle: "Essayez Dictivo gratuitement pendant 7 jours.",
    ctaBody: "Tous les modèles locaux sont déverrouillés, sans compte Dictivo pour le mode Local. Dictivo Local coûte {{price.local.inline}} une fois si cela vous convient.",
    ctaPrimary: "Essayer Dictivo 7 jours",
    ctaSecondary: "Voir les prix",
    resourceAria: "Étapes suivantes",
    resourcePricing: "Comparer les prix et offres Dictivo",
    resourceRelated: "Voir la comparaison avec {competitor}",
    compareFooter: "Comparer les alternatives",
    footerAlternative: "Alternative à {competitor}",
    teaserTitle: "Vous hésitez avec une autre app de dictée ?",
    teaserBody:
      "Comparez Dictivo avec les outils évalués en premier : dictée cloud, systèmes locaux, apps de transcription de fichiers, outils indie peu coûteux et dictée intégrée d'Apple.",
  },
};

function compactCompareLocale(overrides) {
  return {
    ...COMPARE_I18N.en,
    ...overrides,
    rowLabels: { ...COMPARE_I18N.en.rowLabels, ...(overrides.rowLabels || {}) },
    dictivoRows: { ...COMPARE_I18N.en.dictivoRows, ...(overrides.dictivoRows || {}) },
  };
}

Object.assign(COMPARE_I18N, {
  es: compactCompareLocale({
    skipComparison: "Saltar a la comparación",
    skipComparisons: "Saltar a las comparaciones",
    languageAria: "Cambiar idioma de la página comparativa",
    updatedLabel: "Última actualización:",
    hubEyebrow: "Centro de comparación",
    hubMetaTitle: "Comparativas de Dictivo: alternativas de dictado local para Mac",
    hubMetaDescription:
      "Compara Dictivo con Wispr Flow, Superwhisper, MacWhisper, VoiceInk y Dictado de macOS por privacidad, precio y flujo de trabajo.",
    hubH1: "Compara Dictivo con otras herramientas de dictado",
    hubLede:
      "Un centro práctico para elegir un flujo de dictado privado en Mac. Cada página muestra dónde encaja la otra herramienta y dónde encaja Dictivo.",
    hubGridLabel: "Páginas comparativas de Dictivo",
    cardTitle: "Alternativa a {competitor}",
    cardCta: "Comparar Dictivo con {competitor}",
    pageTitle: "Alternativa a {competitor}: dictado local con Dictivo",
    pageMeta:
      "Compara Dictivo con {competitor}: privacidad, precio, plataformas y flujo de dictado local en Mac.",
    pageH1: "Alternativa a {competitor} para dictado local en Mac",
    eyebrow: "Comparar alternativas",
    intro: [
      "Esta página explica cuándo {competitor} puede tener sentido y cuándo el flujo local de Dictivo en Mac encaja mejor.",
      "Usa la tabla rápida y las notas de decisión para comparar privacidad, precio, plataformas y el límite entre Local y Cloud Fast.",
    ],
    quickAria: "Comparación rápida",
    quickPrefix: "{competitor}:",
    quickTake: [
      ["Mejor para", "Dictado local privado en Mac", "El flujo existente de {competitor}"],
      ["Modelo de Dictivo", "{{price.local.inline}} una vez, Tiny gratis para siempre, prueba Local completa de 7 días", "Ver notas de precio y prueba abajo"],
      ["Modelo de privacidad", "Local por defecto", "Ver detalles de procesamiento abajo"],
    ],
    atAGlanceTitle: "{competitor} vs Dictivo de un vistazo",
    tableCaption: "{competitor} vs Dictivo de un vistazo",
    questionHeader: "Pregunta",
    rowLabels: {
      "Processing location": "Lugar de procesamiento",
      "Trains AI on your voice": "Entrena IA con tu voz",
      "Works fully offline": "Funciona totalmente sin conexión",
      "Account required": "Cuenta requerida",
      "Pricing model": "Modelo de precio",
      "Free tier / trial": "Plan gratis / prueba",
      Platforms: "Plataformas",
      "Privacy boundary": "Límite de privacidad",
    },
    dictivoRows: {
      "Processing location": "El modo Local funciona en tu Mac. Cloud Fast está separado y solo se usa cuando lo eliges.",
      "Trains AI on your voice": "Nunca en modo Local.",
      "Works fully offline": "Sí en modo Local después de instalar el modelo local.",
      "Account required": "No hace falta cuenta de Dictivo para el dictado Local.",
      "Pricing model": "{{price.local.inline}} una vez, 12 meses de actualizaciones y renovación opcional de {{price.renewal.inline}} al año.",
      "Free tier / trial": "Tiny gratis para siempre más 7 días de prueba Local completa con todos los modelos.",
      Platforms: "macOS y Windows x64 ya están disponibles.",
      "Privacy boundary": "El modo Local mantiene transcripciones, historial, diccionario, fragmentos y ajustes en tu Mac. No hace falta cuenta de Dictivo para dictado Local.",
    },
    sections: [
      {
        title: "Cuándo {competitor} puede tener sentido",
        paragraphs: [
          "{competitor} puede ser la elección correcta si su cobertura de plataformas, flujo de trabajo, funciones de equipo o comportamiento en la nube coinciden con lo que necesitas.",
          "Esta comparación no intenta debilitar a cada competidor. Separa el encaje de producto de la promesa más concreta de Dictivo: dictado privado en Mac que empieza en local.",
        ],
        bullets: [
          "Elige el competidor si necesitas sus ventajas específicas de plataforma o flujo.",
          "Compara la oferta actual, la prueba y los compromisos de privacidad antes de elegir.",
          "Usa Dictivo si la ruta predeterminada debe ser transcripción local en Mac sin cuenta de Dictivo.",
        ],
      },
      {
        title: "Dónde Dictivo es diferente",
        paragraphs: [
          "Dictivo está construido primero alrededor del modo Local. El reconocimiento de voz corre en el Mac y las transcripciones, historial, diccionario, snippets y ajustes locales permanecen en la máquina.",
          "Cloud Fast está separado a propósito. Úsalo solo cuando la velocidad importe más que el procesamiento estrictamente local.",
        ],
        bullets: [
          "Tiny sigue gratis para siempre.",
          "La prueba Local completa de 7 días desbloquea todos los modelos locales.",
          "Dictivo Local cuesta {{price.local.inline}} una vez, con renovación opcional de actualizaciones después del primer año.",
          "El flujo Local no requiere cuenta de transcripción de Dictivo.",
        ],
      },
      {
        title: "Quién debería elegir cada opción",
        cards: [
          {
            title: "Elige {competitor} si",
            items: [
              "Necesitas su cobertura de plataformas o su flujo específico.",
              "Aceptas el modelo de procesamiento y cuenta descrito en su documentación.",
              "Su suscripción, precio de por vida o integración del sistema encaja mejor con tu presupuesto.",
            ],
          },
          {
            title: "Elige Dictivo si",
            items: [
              "Quieres que el dictado local en Mac sea la ruta predeterminada.",
              "Prefieres no crear una cuenta de Dictivo para el modo Local.",
              "Quieres probar todos los modelos locales durante 7 días y luego pagar menos una sola vez.",
            ],
          },
        ],
      },
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      ["¿Dictivo es una alternativa a {competitor}?", "Sí. Dictivo es una alternativa si quieres un flujo de dictado en Mac local primero, con Cloud Fast como opción separada."],
      ["¿Puedo usar Dictivo sin cuenta?", "Sí. El dictado Local no requiere cuenta de Dictivo. Cloud Fast es una ruta opcional separada."],
      ["¿Qué puedo probar gratis?", "Tiny sigue gratis para siempre. Las nuevas instalaciones reciben 7 días de prueba Local completa con todos los modelos, más 10 minutos Cloud Fast de por vida en ese dispositivo."],
      ["¿Qué puedo probar antes de comprar?", "Tiny sigue gratis para siempre. Las nuevas instalaciones también reciben 7 días de prueba Local completa con todos los modelos locales desbloqueados, más 10 minutos Cloud Fast de por vida en ese dispositivo."],
      ["¿Cuál debería elegir?", "Elige Dictivo si importan más el dictado privado en Mac y el precio Local de compra única. Elige el competidor si sus plataformas o funciones cloud pesan más."],
    ],
    ctaTitle: "Prueba Dictivo gratis durante 7 días.",
    ctaBody: "Todos los modelos locales desbloqueados, sin cuenta de Dictivo para Local. Dictivo Local cuesta {{price.local.inline}} una vez si encaja con tu flujo.",
    ctaPrimary: "Probar Dictivo 7 días",
    ctaSecondary: "Ver precios",
    resourceAria: "Siguientes pasos",
    resourcePricing: "Comparar precios y planes de Dictivo",
    resourceRelated: "Ver comparación con {competitor}",
    compareFooter: "Comparar alternativas",
    footerAlternative: "Alternativa a {competitor}",
    teaserTitle: "¿Estás evaluando otra app de dictado?",
    teaserBody:
      "Compara Dictivo con dictado cloud, sistemas locales, apps de transcripción de archivos, herramientas indie de bajo coste y el dictado integrado de Apple.",
  }),
  zh: compactCompareLocale({
    skipComparison: "跳到比较内容",
    skipComparisons: "跳到比较列表",
    languageAria: "切换比较页语言",
    updatedLabel: "最后更新：",
    hubEyebrow: "比较中心",
    hubMetaTitle: "Dictivo 对比：Mac 本地听写替代方案",
    hubMetaDescription:
      "从隐私、价格和工作流角度，对比 Dictivo 与 Wispr Flow、Superwhisper、MacWhisper、VoiceInk 和 macOS Dictation。",
    hubH1: "将 Dictivo 与其他听写工具对比",
    hubLede:
      "这个比较中心帮助你选择更适合的私密 Mac 听写工作流。每页先说明对方产品适合什么场景，再说明 Dictivo 的本地优先架构适合哪里。",
    hubGridLabel: "Dictivo 比较页面",
    cardTitle: "{competitor} 替代方案",
    cardCta: "对比 Dictivo 与 {competitor}",
    pageTitle: "{competitor} 替代方案：Dictivo 的 Mac 本地听写",
    pageMeta:
      "对比 Dictivo 与 {competitor}：隐私、价格、平台支持，以及 Mac 本地听写工作流。",
    pageH1: "{competitor} 替代方案：以 Mac 本地听写为默认路径",
    eyebrow: "比较替代方案",
    intro: [
      "这页说明 {competitor} 在什么情况下可能合适，以及 Dictivo 的 Mac 本地工作流在什么情况下更合适。",
      "你可以通过快速对比表和选择建议，对比隐私、价格、平台支持，以及 Local 与 Cloud Fast 的边界。",
    ],
    quickAria: "快速比较",
    quickPrefix: "{competitor}：",
    quickTake: [
      ["最适合", "私密 Mac 本地听写", "{competitor} 现有工作流"],
      ["Dictivo 模式", "{{price.local.inline}} 一次买断，Tiny 永久免费，7 天完整 Local 试用", "见下方价格与试用说明"],
      ["隐私模式", "默认 Local", "见下方处理位置说明"],
    ],
    atAGlanceTitle: "{competitor} vs Dictivo 快速对比",
    tableCaption: "{competitor} vs Dictivo 快速对比",
    questionHeader: "问题",
    rowLabels: {
      "Processing location": "处理位置",
      "Trains AI on your voice": "是否用你的声音训练 AI",
      "Works fully offline": "是否可完全离线",
      "Account required": "是否需要账号",
      "Pricing model": "价格模式",
      "Free tier / trial": "免费版 / 试用",
      Platforms: "平台",
      "Privacy boundary": "隐私边界",
    },
    dictivoRows: {
      "Processing location": "Local 模式在你的 Mac 上运行；Cloud Fast 是独立路径，只在你主动选择时使用。",
      "Trains AI on your voice": "Local 模式下不会。",
      "Works fully offline": "可以。安装本地模型后，Local 模式可离线使用。",
      "Account required": "Local 听写不需要 Dictivo 账号。",
      "Pricing model": "{{price.local.inline}} 一次买断，含 12 个月更新，之后可选更新续费，每年 {{price.renewal.inline}}。",
      "Free tier / trial": "Tiny 永久免费，外加 7 天完整 Local 试用，可解锁所有本地模型。",
      Platforms: "macOS 与 Windows x64 现已可用。",
      "Privacy boundary": "Local 模式会把转录、历史、词典、片段和设置保留在 Mac 上。Local 听写不需要 Dictivo 账号。",
    },
    sections: [
      {
        title: "{competitor} 什么时候可能合适",
        paragraphs: [
          "如果你需要 {competitor} 当前的平台覆盖、特定工作流、团队功能或云模型能力，它可能是更合适的选择。",
          "这页不是为了贬低竞争产品，而是区分产品适配度和 Dictivo 更窄的承诺：默认从本地开始的私密 Mac 听写。",
        ],
        bullets: [
          "如果你需要对方特定的平台或工作流优势，可以选择对方。",
          "在选择前，对比当前价格、试用权益和隐私取舍。",
          "如果默认路径应该是无需 Dictivo 账号的 Mac 本地转录，选择 Dictivo。",
        ],
      },
      {
        title: "Dictivo 不同在哪里",
        paragraphs: [
          "Dictivo 首先围绕 Local 模式构建。语音识别在 Mac 上运行，转录、历史、词典、片段和本地设置都保留在本机。",
          "Cloud Fast 被刻意做成独立路径。只有当速度比纯本地处理更重要时才使用它。",
        ],
        bullets: [
          "Tiny 永久免费。",
          "7 天完整 Local 试用解锁所有本地模型。",
          "Dictivo Local 是 {{price.local.inline}} 一次买断，第一年后可选更新续费。",
          "Local 工作流不需要 Dictivo 转录账号。",
        ],
      },
      {
        title: "应该选择哪一个",
        cards: [
          {
            title: "选择 {competitor} 如果",
            items: [
              "你需要它当前的平台覆盖或产品特定工作流。",
              "你接受它文档中描述的处理和账号模式。",
              "它的订阅、终身价格或系统内置状态更符合预算。",
            ],
          },
          {
            title: "选择 Dictivo 如果",
            items: [
              "你希望 Mac 本地听写是默认路径。",
              "你不想为了 Local 模式创建 Dictivo 账号。",
              "你想先试用所有本地模型 7 天，再用较低的一次性价格购买。",
            ],
          },
        ],
      },
    ],
    faqTitle: "常见问题",
    faqs: [
      ["Dictivo 是 {competitor} 的替代方案吗？", "是。如果你想要本地优先的 Mac 听写工作流，并把 Cloud Fast 作为可选路径，Dictivo 就是一个替代方案。"],
      ["可以不注册 Dictivo 账号使用吗？", "可以。Local 听写不需要 Dictivo 账号。Cloud Fast 是独立的可选路径。"],
      ["免费可以试什么？", "Tiny 永久免费。新安装还会获得 7 天完整 Local 试用，解锁所有本地模型，并在该设备上获得 10 分钟终身 Cloud Fast 免费额度。"],
      ["购买前可以免费试什么？", "Tiny 永久免费。新安装还会获得 7 天完整 Local 试用，解锁所有本地模型，并在该设备上获得 10 分钟终身 Cloud Fast 免费额度。"],
      ["我应该选哪个？", "如果私密 Mac 听写和 Local 一次买断价格最重要，选择 Dictivo。如果对方的平台或云功能更重要，选择对方。"],
    ],
    ctaTitle: "免费试用 Dictivo 7 天。",
    ctaBody: "所有本地模型解锁，Local 模式不需要 Dictivo 账号。如果适合你的工作流，Dictivo Local {{price.local.inline}} 一次买断。",
    ctaPrimary: "试用 Dictivo 7 天",
    ctaSecondary: "查看价格",
    resourceAria: "比较后的下一步",
    resourcePricing: "比较 Dictivo 价格与套餐",
    resourceRelated: "查看与 {competitor} 的比较",
    compareFooter: "比较替代方案",
    footerAlternative: "{competitor} 替代方案",
    teaserTitle: "正在和其他听写应用做选择？",
    teaserBody:
      "对比 Dictivo 与常见候选：云听写、本地模式系统、文件转录应用、低成本独立工具，以及 Apple 内置听写。",
  }),
});

Object.assign(COMPARE_I18N, {
  it: compactCompareLocale({
    skipComparison: "Vai al confronto",
    skipComparisons: "Vai ai confronti",
    languageAria: "Cambia lingua della pagina di confronto",
    updatedLabel: "Ultimo aggiornamento:",
    hubEyebrow: "Centro confronti",
    hubMetaTitle: "Confronti Dictivo: alternative di dettatura locale per Mac",
    hubMetaDescription:
      "Confronta Dictivo con Wispr Flow, Superwhisper, MacWhisper, VoiceInk e Dettatura macOS per privacy, prezzo e flusso di lavoro.",
    hubH1: "Confronta Dictivo con altri strumenti di dettatura",
    hubLede:
      "Un centro pratico per scegliere un flusso di dettatura privata su Mac. Ogni pagina spiega dove il concorrente funziona bene e dove si inserisce Dictivo.",
    hubGridLabel: "Pagine di confronto Dictivo",
    cardTitle: "Alternativa a {competitor}",
    cardCta: "Confronta Dictivo con {competitor}",
    pageTitle: "Alternativa a {competitor}: dettatura locale Mac con Dictivo",
    pageMeta:
      "Confronta Dictivo con {competitor}: privacy, prezzo, piattaforme e flusso di dettatura locale su Mac.",
    pageH1: "Alternativa a {competitor} per la dettatura locale su Mac",
    eyebrow: "Confronta alternative",
    intro: [
      "Questa pagina spiega quando {competitor} può avere senso e quando il flusso locale di Dictivo su Mac è più adatto.",
      "Usa la tabella rapida e le note decisionali per confrontare privacy, prezzo, piattaforme e confine tra Local e Cloud Fast.",
    ],
    quickAria: "Confronto rapido",
    quickPrefix: "{competitor}:",
    quickTake: [
      ["Ideale per", "Dettatura Mac locale e privata", "Il flusso esistente di {competitor}"],
      ["Modello Dictivo", "{{price.local.inline}} una volta, Tiny gratis per sempre, prova Local completa di 7 giorni", "Vedi note su prezzi e prova sotto"],
      ["Privacy", "Local per impostazione predefinita", "Vedi dettagli sul luogo di elaborazione sotto"],
    ],
    atAGlanceTitle: "{competitor} vs Dictivo in breve",
    tableCaption: "{competitor} vs Dictivo in breve",
    questionHeader: "Domanda",
    rowLabels: {
      "Processing location": "Luogo di elaborazione",
      "Trains AI on your voice": "Addestra IA sulla tua voce",
      "Works fully offline": "Funziona completamente offline",
      "Account required": "Account richiesto",
      "Pricing model": "Modello di prezzo",
      "Free tier / trial": "Piano gratuito / prova",
      Platforms: "Piattaforme",
      "Privacy boundary": "Confine privacy",
    },
    dictivoRows: {
      "Processing location": "La modalità Local funziona sul Mac. Cloud Fast resta separato e si usa solo quando lo scegli.",
      "Trains AI on your voice": "Mai in modalità Local.",
      "Works fully offline": "Sì in modalità Local dopo l'installazione del modello locale.",
      "Account required": "Nessun account Dictivo per la dettatura Local.",
      "Pricing model": "{{price.local.inline}} una volta, 12 mesi di aggiornamenti, poi rinnovo opzionale da {{price.renewal.inline}} all'anno.",
      "Free tier / trial": "Tiny gratis per sempre più prova Local completa di 7 giorni con tutti i modelli locali.",
      Platforms: "macOS e Windows x64 sono disponibili ora.",
      "Privacy boundary": "La modalità Local tiene trascrizioni, cronologia, dizionario, snippet e impostazioni sul Mac. La dettatura Local non richiede un account Dictivo.",
    },
    sections: [
      {
        title: "Quando {competitor} può avere senso",
        paragraphs: [
          "{competitor} può essere la scelta giusta se piattaforme, workflow, funzioni di team o comportamento cloud corrispondono a ciò che ti serve oggi.",
          "Questo confronto non svaluta i concorrenti. Separa l'adattamento del prodotto dalla promessa più stretta di Dictivo: dettatura privata su Mac che parte in locale.",
        ],
        bullets: [
          "Scegli il concorrente se hai bisogno dei suoi vantaggi specifici di piattaforma o workflow.",
          "Confronta l'offerta attuale, la prova e i compromessi sulla privacy prima di scegliere.",
          "Usa Dictivo se il percorso predefinito deve essere trascrizione locale su Mac senza account Dictivo.",
        ],
      },
      {
        title: "Dove Dictivo è diverso",
        paragraphs: [
          "Dictivo è costruito prima attorno alla modalità Local. Il riconoscimento vocale gira sul Mac e trascrizioni, cronologia, dizionario, snippet e impostazioni locali restano sulla macchina.",
          "Cloud Fast resta separato. Usalo solo quando la velocità conta più del trattamento esclusivamente locale.",
        ],
        bullets: [
          "Tiny resta gratis per sempre.",
          "La prova Local completa di 7 giorni sblocca tutti i modelli locali.",
          "Dictivo Local costa {{price.local.inline}} una volta, con rinnovi opzionali degli aggiornamenti dopo il primo anno.",
          "Il workflow Local non richiede un account di trascrizione Dictivo.",
        ],
      },
      {
        title: "Chi dovrebbe scegliere cosa",
        cards: [
          {
            title: "Scegli {competitor} se",
            items: [
              "Ti servono la sua copertura di piattaforme o il suo workflow specifico.",
              "Il modello di elaborazione e account descritto nella documentazione ti va bene.",
              "Abbonamento, prezzo lifetime o integrazione di sistema sono più adatti al tuo budget.",
            ],
          },
          {
            title: "Scegli Dictivo se",
            items: [
              "Vuoi che la dettatura locale su Mac sia il percorso predefinito.",
              "Preferisci non creare un account Dictivo per la modalità Local.",
              "Vuoi provare tutti i modelli locali per 7 giorni e poi pagare meno una sola volta.",
            ],
          },
        ],
      },
    ],
    faqs: [
      ["Dictivo è un'alternativa a {competitor}?", "Sì. Dictivo è un'alternativa se vuoi un workflow di dettatura Mac prima locale, con Cloud Fast come opzione separata."],
      ["Posso usare Dictivo senza account?", "Sì. La dettatura Local non richiede un account Dictivo. Cloud Fast è un percorso opzionale separato."],
      ["Cosa posso provare gratis?", "Tiny resta gratis per sempre. Le nuove installazioni hanno 7 giorni di prova Local completa con tutti i modelli, più 10 minuti Cloud Fast a vita su quel dispositivo."],
      ["Cosa posso provare prima di acquistare?", "Tiny resta gratis per sempre. Le nuove installazioni hanno anche 7 giorni di prova Local completa con tutti i modelli locali, più 10 minuti Cloud Fast a vita su quel dispositivo."],
      ["Cosa dovrei scegliere?", "Scegli Dictivo se contano di più dettatura privata su Mac e prezzo Local una tantum. Scegli il concorrente se piattaforme o funzioni cloud contano di più."],
    ],
    ctaTitle: "Prova Dictivo gratis per 7 giorni.",
    ctaBody: "Tutti i modelli locali sbloccati, senza account Dictivo per Local. Dictivo Local costa {{price.local.inline}} una volta se si adatta al tuo flusso.",
    ctaPrimary: "Prova Dictivo 7 giorni",
    ctaSecondary: "Vedi prezzi",
    resourceAria: "Passi successivi",
    resourcePricing: "Confronta prezzi e piani Dictivo",
    resourceRelated: "Vedi confronto con {competitor}",
    compareFooter: "Confronta alternative",
    footerAlternative: "Alternativa a {competitor}",
    teaserTitle: "Stai valutando un'altra app di dettatura?",
    teaserBody:
      "Confronta Dictivo con dettatura cloud, sistemi locali, app di trascrizione file, strumenti indie a basso costo e la dettatura integrata di Apple.",
  }),
  nl: compactCompareLocale({
    skipComparison: "Ga naar vergelijking",
    skipComparisons: "Ga naar vergelijkingen",
    languageAria: "Taal van vergelijkingspagina wijzigen",
    updatedLabel: "Laatst bijgewerkt:",
    hubEyebrow: "Vergelijkingshub",
    hubMetaTitle: "Dictivo-vergelijkingen: lokale dicteeralternatieven voor Mac",
    hubMetaDescription:
      "Vergelijk Dictivo met Wispr Flow, Superwhisper, MacWhisper, VoiceInk en macOS Dictation op privacy, prijs en workflow.",
    hubH1: "Vergelijk Dictivo met andere dicteertools",
    hubLede:
      "Een praktisch overzicht voor een private Mac-dicteerworkflow. Elke pagina laat zien waar de andere tool goed past en waar Dictivo past.",
    hubGridLabel: "Dictivo-vergelijkingspagina's",
    cardTitle: "{competitor}-alternatief",
    cardCta: "Vergelijk Dictivo met {competitor}",
    pageTitle: "{competitor}-alternatief: lokale Mac-dictatie met Dictivo",
    pageMeta:
      "Vergelijk Dictivo met {competitor}: privacy, prijs, platforms en lokale Mac-dicteerworkflow.",
    pageH1: "{competitor}-alternatief voor lokale Mac-dictatie",
    eyebrow: "Alternatieven vergelijken",
    intro: [
      "Deze pagina legt uit wanneer {competitor} logisch kan zijn en wanneer Dictivo's lokale Mac-workflow beter past.",
      "Gebruik de korte tabel en beslisnotities om privacy, prijs, platforms en de grens tussen Local en Cloud Fast te vergelijken.",
    ],
    quickAria: "Snelle vergelijking",
    quickPrefix: "{competitor}:",
    quickTake: [
      ["Beste voor", "Private lokale Mac-dictatie", "De bestaande workflow van {competitor}"],
      ["Dictivo-model", "{{price.local.inline}} eenmalig, Tiny altijd gratis, 7 dagen volledige Local-proef", "Zie prijs- en proefnotities hieronder"],
      ["Privacymodel", "Local standaard", "Zie verwerkingslocatie hieronder"],
    ],
    atAGlanceTitle: "{competitor} vs Dictivo in één oogopslag",
    tableCaption: "{competitor} vs Dictivo in één oogopslag",
    questionHeader: "Vraag",
    rowLabels: {
      "Processing location": "Verwerkingslocatie",
      "Trains AI on your voice": "Traint AI op je stem",
      "Works fully offline": "Werkt volledig offline",
      "Account required": "Account vereist",
      "Pricing model": "Prijsmodel",
      "Free tier / trial": "Gratis laag / proef",
      Platforms: "Platforms",
      "Privacy boundary": "Privacygrens",
    },
    dictivoRows: {
      "Processing location": "Local-modus draait op je Mac. Cloud Fast blijft apart en wordt alleen gebruikt wanneer je het kiest.",
      "Trains AI on your voice": "Nooit in Local-modus.",
      "Works fully offline": "Ja in Local-modus nadat het lokale model is geïnstalleerd.",
      "Account required": "Geen Dictivo-account voor Local-dictatie.",
      "Pricing model": "{{price.local.inline}} eenmalig, 12 maanden updates, daarna optionele verlenging van {{price.renewal.inline}} per jaar.",
      "Free tier / trial": "Tiny altijd gratis plus 7 dagen volledige Local-proef met alle lokale modellen.",
      Platforms: "macOS en Windows x64 zijn nu beschikbaar.",
      "Privacy boundary": "Local-modus houdt transcripties, geschiedenis, woordenboek, snippets en instellingen op je Mac. Voor Local-dictatie is geen Dictivo-account nodig.",
    },
    sections: [
      {
        title: "Wanneer {competitor} logisch kan zijn",
        paragraphs: [
          "{competitor} kan de juiste keuze zijn als platformdekking, workflow, teamfuncties of cloudgedrag precies passen bij wat je nu nodig hebt.",
          "Deze vergelijking maakt concurrenten niet kleiner dan ze zijn. Ze scheidt product-fit van Dictivo's smallere belofte: private Mac-dictatie die lokaal begint.",
        ],
        bullets: [
          "Kies de concurrent als je zijn specifieke platform- of workflowvoordelen nodig hebt.",
          "Vergelijk het huidige aanbod, de proefperiode en de privacyafweging voordat je kiest.",
          "Gebruik Dictivo als de standaardroute lokale Mac-transcriptie zonder Dictivo-account moet zijn.",
        ],
      },
      {
        title: "Waar Dictivo anders is",
        paragraphs: [
          "Dictivo is eerst gebouwd rond Local-modus. Spraakherkenning draait op de Mac en transcripties, geschiedenis, woordenboek, snippets en lokale instellingen blijven op de machine.",
          "Cloud Fast is bewust gescheiden. Gebruik het alleen wanneer snelheid belangrijker is dan strikt lokale verwerking.",
        ],
        bullets: [
          "Tiny blijft altijd gratis.",
          "De volledige Local-proef van 7 dagen ontgrendelt elk lokaal model.",
          "Dictivo Local kost {{price.local.inline}} eenmalig, met optionele updateverlenging na het eerste jaar.",
          "De Local-workflow vereist geen Dictivo-transcriptieaccount.",
        ],
      },
      {
        title: "Wie welke optie zou moeten kiezen",
        cards: [
          {
            title: "Kies {competitor} als",
            items: [
              "Je zijn huidige platformdekking of productspecifieke workflow nodig hebt.",
              "Het verwerkings- en accountmodel uit de documentatie voor jou werkt.",
              "Zijn abonnement, lifetime-prijs of ingebouwde status beter bij je budget past.",
            ],
          },
          {
            title: "Kies Dictivo als",
            items: [
              "Je lokale Mac-dictatie als standaardroute wilt.",
              "Je geen Dictivo-account wilt voor Local-modus.",
              "Je alle lokale modellen 7 dagen wilt proberen en daarna liever lager eenmalig betaalt.",
            ],
          },
        ],
      },
    ],
    faqs: [
      ["Is Dictivo een alternatief voor {competitor}?", "Ja. Dictivo is een alternatief als je een lokale Mac-dicteerworkflow wilt met Cloud Fast als aparte optie."],
      ["Kan ik Dictivo zonder Dictivo-account gebruiken?", "Ja. Local-dictatie vereist geen Dictivo-account. Cloud Fast is een aparte optionele route."],
      ["Wat kan ik gratis proberen?", "Tiny blijft altijd gratis. Nieuwe installaties krijgen 7 dagen volledige Local-proef met alle lokale modellen plus 10 Cloud Fast-minuten voor altijd op dat apparaat."],
      ["Wat kan ik proberen voordat ik koop?", "Tiny blijft altijd gratis. Nieuwe installaties krijgen ook 7 dagen volledige Local-proef met alle lokale modellen plus 10 Cloud Fast-minuten voor altijd op dat apparaat."],
      ["Welke moet ik kiezen?", "Kies Dictivo als private Mac-dictatie en eenmalige Local-prijs het belangrijkst zijn. Kies de concurrent als platforms of cloudfuncties belangrijker zijn."],
    ],
    ctaTitle: "Probeer Dictivo 7 dagen gratis.",
    ctaBody: "Alle lokale modellen ontgrendeld, geen Dictivo-account voor Local. Dictivo Local kost {{price.local.inline}} eenmalig als het past.",
    ctaPrimary: "Probeer Dictivo 7 dagen",
    ctaSecondary: "Bekijk prijzen",
    resourceAria: "Volgende stappen",
    resourcePricing: "Vergelijk Dictivo-prijzen en plannen",
    resourceRelated: "Bekijk vergelijking met {competitor}",
    compareFooter: "Alternatieven vergelijken",
    footerAlternative: "{competitor}-alternatief",
    teaserTitle: "Vergelijk je met een andere dicteerapp?",
    teaserBody:
      "Vergelijk Dictivo met cloud-dictatie, lokale modussystemen, bestandstranscriptieapps, goedkope indie-tools en Apple's ingebouwde dictatie.",
  }),
  pt: compactCompareLocale({
    skipComparison: "Ir para a comparação",
    skipComparisons: "Ir para as comparações",
    languageAria: "Alterar idioma da página de comparação",
    updatedLabel: "Última atualização:",
    hubEyebrow: "Central de comparação",
    hubMetaTitle: "Comparações do Dictivo: alternativas de ditado local para Mac",
    hubMetaDescription:
      "Compare o Dictivo com Wispr Flow, Superwhisper, MacWhisper, VoiceInk e Ditado do macOS por privacidade, preço e fluxo de trabalho.",
    hubH1: "Compare o Dictivo com outras ferramentas de ditado",
    hubLede:
      "Uma central prática para escolher um fluxo privado de ditado no Mac. Cada página mostra onde a outra ferramenta faz sentido e onde o Dictivo se encaixa.",
    hubGridLabel: "Páginas de comparação do Dictivo",
    cardTitle: "Alternativa ao {competitor}",
    cardCta: "Comparar Dictivo com {competitor}",
    pageTitle: "Alternativa ao {competitor}: ditado local com Dictivo",
    pageMeta:
      "Compare o Dictivo com {competitor}: privacidade, preço, plataformas e fluxo de ditado local no Mac.",
    pageH1: "Alternativa ao {competitor} para ditado local no Mac",
    eyebrow: "Comparar alternativas",
    intro: [
      "Esta página explica quando {competitor} pode fazer sentido e quando o fluxo local do Dictivo no Mac é melhor.",
      "Use a tabela rápida e as notas de decisão para comparar privacidade, preço, plataformas e a fronteira entre Local e Cloud Fast.",
    ],
    quickAria: "Comparação rápida",
    quickPrefix: "{competitor}:",
    quickTake: [
      ["Melhor para", "Ditado local e privado no Mac", "O fluxo existente do {competitor}"],
      ["Modelo Dictivo", "{{price.local.inline}} uma vez, Tiny grátis para sempre, teste Local completo de 7 dias", "Veja notas de preço e teste abaixo"],
      ["Modelo de privacidade", "Local por padrão", "Veja detalhes de processamento abaixo"],
    ],
    atAGlanceTitle: "{competitor} vs Dictivo em resumo",
    tableCaption: "{competitor} vs Dictivo em resumo",
    questionHeader: "Pergunta",
    rowLabels: {
      "Processing location": "Local de processamento",
      "Trains AI on your voice": "Treina IA com sua voz",
      "Works fully offline": "Funciona totalmente offline",
      "Account required": "Conta obrigatória",
      "Pricing model": "Modelo de preço",
      "Free tier / trial": "Plano gratuito / teste",
      Platforms: "Plataformas",
      "Privacy boundary": "Limite de privacidade",
    },
    dictivoRows: {
      "Processing location": "O modo Local roda no Mac. Cloud Fast é separado e só é usado quando você escolhe.",
      "Trains AI on your voice": "Nunca no modo Local.",
      "Works fully offline": "Sim no modo Local depois que o modelo local é instalado.",
      "Account required": "Não há conta Dictivo para ditado Local.",
      "Pricing model": "{{price.local.inline}} uma vez, 12 meses de atualizações e renovação opcional de {{price.renewal.inline}} por ano.",
      "Free tier / trial": "Tiny grátis para sempre mais teste Local completo de 7 dias com todos os modelos locais.",
      Platforms: "macOS e Windows x64 estão disponíveis agora.",
      "Privacy boundary": "O modo Local mantém transcrições, histórico, dicionário, snippets e configurações no Mac. O ditado Local não exige conta Dictivo.",
    },
    sections: [
      {
        title: "Quando {competitor} pode fazer sentido",
        paragraphs: [
          "{competitor} pode ser a escolha certa se cobertura de plataformas, fluxo de trabalho, recursos de equipe ou comportamento em nuvem forem exatamente o que você precisa.",
          "Esta comparação não diminui concorrentes. Ela separa encaixe de produto da promessa mais focada do Dictivo: ditado privado no Mac que começa localmente.",
        ],
        bullets: [
          "Escolha o concorrente se você precisa das vantagens específicas dele.",
          "Compare a oferta atual, o teste e as trocas de privacidade antes de escolher.",
          "Use o Dictivo se o caminho padrão deve ser transcrição local no Mac sem conta Dictivo.",
        ],
      },
      {
        title: "Onde o Dictivo é diferente",
        paragraphs: [
          "O Dictivo é construído primeiro em torno do modo Local. O reconhecimento de voz roda no Mac, e transcrições, histórico, dicionário, snippets e configurações locais ficam na máquina.",
          "Cloud Fast é separado de propósito. Use apenas quando velocidade for mais importante que processamento somente local.",
        ],
        bullets: [
          "Tiny continua grátis para sempre.",
          "O teste Local completo de 7 dias desbloqueia todos os modelos locais.",
          "Dictivo Local custa {{price.local.inline}} uma vez, com renovação opcional de atualizações após o primeiro ano.",
          "O fluxo Local não exige conta de transcrição Dictivo.",
        ],
      },
      {
        title: "Quem deve escolher cada opção",
        cards: [
          {
            title: "Escolha {competitor} se",
            items: [
              "Você precisa da cobertura de plataformas ou do fluxo específico dele.",
              "O modelo de processamento e conta descrito na documentação funciona para você.",
              "A assinatura, preço vitalício ou status integrado combina melhor com seu orçamento.",
            ],
          },
          {
            title: "Escolha Dictivo se",
            items: [
              "Você quer ditado local no Mac como caminho padrão.",
              "Você prefere não criar conta Dictivo para o modo Local.",
              "Você quer testar todos os modelos locais por 7 dias e depois pagar menos uma única vez.",
            ],
          },
        ],
      },
    ],
    faqs: [
      ["O Dictivo é uma alternativa ao {competitor}?", "Sim. O Dictivo é uma alternativa se você quer um fluxo de ditado no Mac primeiro local, com Cloud Fast como opção separada."],
      ["Posso usar o Dictivo sem conta?", "Sim. O ditado Local não exige conta Dictivo. Cloud Fast é um caminho opcional separado."],
      ["O que posso testar grátis?", "Tiny continua grátis para sempre. Novas instalações recebem 7 dias de teste Local completo com todos os modelos, mais 10 minutos Cloud Fast vitalícios nesse dispositivo."],
      ["O que posso testar antes de comprar?", "Tiny continua grátis para sempre. Novas instalações também recebem 7 dias de teste Local completo com todos os modelos locais, mais 10 minutos Cloud Fast vitalícios nesse dispositivo."],
      ["Qual devo escolher?", "Escolha Dictivo se ditado privado no Mac e preço Local de compra única importam mais. Escolha o concorrente se plataformas ou recursos em nuvem importam mais."],
    ],
    ctaTitle: "Teste o Dictivo grátis por 7 dias.",
    ctaBody: "Todos os modelos locais desbloqueados, sem conta Dictivo para Local. Dictivo Local custa {{price.local.inline}} uma vez se fizer sentido.",
    ctaPrimary: "Testar Dictivo por 7 dias",
    ctaSecondary: "Ver preços",
    resourceAria: "Próximos passos",
    resourcePricing: "Comparar preços e planos do Dictivo",
    resourceRelated: "Ver comparação com {competitor}",
    compareFooter: "Comparar alternativas",
    footerAlternative: "Alternativa ao {competitor}",
    teaserTitle: "Comparando com outro app de ditado?",
    teaserBody:
      "Compare o Dictivo com ditado em nuvem, sistemas locais, apps de transcrição de arquivos, ferramentas indie de baixo custo e o Ditado integrado da Apple.",
  }),
  ja: compactCompareLocale({
    skipComparison: "比較へ移動",
    skipComparisons: "比較一覧へ移動",
    languageAria: "比較ページの言語を変更",
    updatedLabel: "最終更新:",
    hubEyebrow: "比較ハブ",
    hubMetaTitle: "Dictivo 比較: Mac 向けローカル音声入力の代替候補",
    hubMetaDescription:
      "Dictivo を Wispr Flow、Superwhisper、MacWhisper、VoiceInk、macOS Dictation とプライバシー、価格、ワークフローで比較します。",
    hubH1: "Dictivo と他の音声入力ツールを比較",
    hubLede:
      "Mac でプライベートな音声入力ワークフローを選ぶための比較ハブです。各ページでは相手製品が合う場面と Dictivo が合う場面を分けて説明します。",
    hubGridLabel: "Dictivo 比較ページ",
    cardTitle: "{competitor} の代替",
    cardCta: "Dictivo と {competitor} を比較",
    pageTitle: "{competitor} の代替: Dictivo の Mac ローカル音声入力",
    pageMeta:
      "Dictivo と {competitor} を、プライバシー、価格、対応プラットフォーム、Mac ローカル音声入力ワークフローで比較します。",
    pageH1: "{competitor}の代替候補：Dictivoと比較",
    eyebrow: "代替候補を比較",
    intro: [
      "このページでは {competitor} が合う場面と、Dictivo の Mac ローカルワークフローが合う場面を説明します。",
      "クイック比較表と判断メモを使って、プライバシー、価格、プラットフォーム、Local と Cloud Fast の境界を比較できます。",
    ],
    quickAria: "クイック比較",
    quickPrefix: "{competitor}:",
    quickTake: [
      ["向いている用途", "プライベートな Mac ローカル音声入力", "{competitor} の既存ワークフロー"],
      ["Dictivo の形", "{{price.local.inline}} 買い切り、Tiny は永久無料、7 日間の完全 Local トライアル", "価格とトライアルの注記は下を参照"],
      ["プライバシー", "Local がデフォルト", "処理場所の詳細は下を参照"],
    ],
    atAGlanceTitle: "{competitor} vs Dictivo 概要",
    tableCaption: "{competitor} vs Dictivo 概要",
    questionHeader: "項目",
    rowLabels: {
      "Processing location": "処理場所",
      "Trains AI on your voice": "音声を AI 学習に使うか",
      "Works fully offline": "完全オフライン対応",
      "Account required": "アカウント要否",
      "Pricing model": "価格モデル",
      "Free tier / trial": "無料枠 / トライアル",
      Platforms: "プラットフォーム",
      "Privacy boundary": "プライバシー境界",
    },
    dictivoRows: {
      "Processing location": "Local モードは Mac 上で動作します。Cloud Fast は別経路で、選択した場合だけ使われます。",
      "Trains AI on your voice": "Local モードでは使いません。",
      "Works fully offline": "ローカルモデルをインストール後、Local モードで利用できます。",
      "Account required": "Local 音声入力に Dictivo アカウントは不要です。",
      "Pricing model": "{{price.local.inline}} 買い切り、12 か月のアップデート、その後は任意で年 {{price.renewal.inline}} の更新。",
      "Free tier / trial": "Tiny は永久無料。さらに全ローカルモデルを 7 日間試せる完全 Local トライアル。",
      Platforms: "macOS と Windows x64 が利用可能です。",
      "Privacy boundary": "Local モードでは文字起こし、履歴、辞書、スニペット、設定が Mac に残ります。Local 音声入力に Dictivo アカウントは不要です。",
    },
    sections: [
      {
        title: "{competitor} が向いている場合",
        paragraphs: [
          "{competitor} は、対応プラットフォーム、既存ワークフロー、チーム機能、クラウド機能が今の要件に合う場合に適しています。",
          "この比較は競合製品を不当に低く扱うものではありません。製品の適合度と、Dictivo のより限定された約束を分けて見ます。",
        ],
        bullets: [
          "その製品固有のプラットフォームやワークフローが必要なら、競合製品を選ぶ理由があります。",
          "選ぶ前に、現在のオファー、トライアル、プライバシー上の違いを比較してください。",
          "Dictivo は、Dictivo アカウントなしの Mac ローカル文字起こしを標準にしたい場合に向いています。",
        ],
      },
      {
        title: "Dictivo が違うところ",
        paragraphs: [
          "Dictivo は Local モードを中心に設計されています。音声認識は Mac 上で動き、文字起こし、履歴、辞書、スニペット、ローカル設定は端末に残ります。",
          "Cloud Fast は明確に別経路です。速度が完全ローカル処理より重要な録音だけに使います。",
        ],
        bullets: [
          "Tiny は永久無料です。",
          "7 日間の完全 Local トライアルで全ローカルモデルを使えます。",
          "Dictivo Local は {{price.local.inline}} 買い切りで、1 年後のアップデート更新は任意です。",
          "Local ワークフローに Dictivo の文字起こしアカウントは不要です。",
        ],
      },
      {
        title: "どちらを選ぶべきか",
        cards: [
          {
            title: "{competitor} を選ぶ場合",
            items: [
              "現在の対応プラットフォームや製品固有のワークフローが必要な場合。",
              "ドキュメントに書かれた処理方式やアカウントモデルを受け入れられる場合。",
              "サブスクリプション、買い切り価格、または内蔵機能であることが予算に合う場合。",
            ],
          },
          {
            title: "Dictivo を選ぶ場合",
            items: [
              "Mac のローカル音声入力を標準経路にしたい場合。",
              "Local モードに Dictivo アカウントを使いたくない場合。",
              "全ローカルモデルを 7 日間試してから、低い一括価格で使いたい場合。",
            ],
          },
        ],
      },
    ],
    faqs: [
      ["Dictivo は {competitor} の代替ですか？", "はい。Mac のローカル優先音声入力ワークフローを求め、Cloud Fast を別の任意経路として使いたい場合の代替です。"],
      ["Dictivo アカウントなしで使えますか？", "はい。Local 音声入力には Dictivo アカウントは不要です。Cloud Fast は別の任意経路です。"],
      ["無料で何を試せますか？", "Tiny は永久無料です。新規インストールでは全ローカルモデルを使える 7 日間の Local トライアルと、その端末で使える Cloud Fast 10 分が付属します。"],
      ["購入前に何を試せますか？", "Tiny は永久無料です。新規インストールでは全ローカルモデルを使える 7 日間の Local トライアルと、その端末で使える Cloud Fast 10 分が付属します。"],
      ["どちらを選べばよいですか？", "プライベートな Mac 音声入力と Local の買い切り価格が最重要なら Dictivo。対応プラットフォームやクラウド機能が重要なら競合製品を選んでください。"],
    ],
    ctaTitle: "Dictivo を 7 日間無料で試す。",
    ctaBody: "すべてのローカルモデルを利用可能。Local には Dictivo アカウント不要。合えば Dictivo Local は {{price.local.inline}} 買い切りです。",
    ctaPrimary: "Dictivo を 7 日間試す",
    ctaSecondary: "価格を見る",
    resourceAria: "次の比較ステップ",
    resourcePricing: "Dictivo の価格とプランを比較",
    resourceRelated: "{competitor} との比較を見る",
    compareFooter: "代替候補を比較",
    footerAlternative: "{competitor} の代替",
    teaserTitle: "他の音声入力アプリと迷っていますか？",
    teaserBody:
      "クラウド音声入力、ローカルモード型ツール、ファイル文字起こしアプリ、低価格のインディーツール、Apple の内蔵音声入力と Dictivo を比較できます。",
  }),
  ko: compactCompareLocale({
    skipComparison: "비교로 이동",
    skipComparisons: "비교 목록으로 이동",
    languageAria: "비교 페이지 언어 변경",
    updatedLabel: "마지막 업데이트:",
    hubEyebrow: "비교 허브",
    hubMetaTitle: "Dictivo 비교: Mac 로컬 받아쓰기 대안",
    hubMetaDescription:
      "Dictivo를 Wispr Flow, Superwhisper, MacWhisper, VoiceInk, macOS Dictation과 개인정보, 가격, 워크플로 기준으로 비교합니다.",
    hubH1: "Dictivo와 다른 받아쓰기 도구 비교",
    hubLede:
      "비공개 Mac 받아쓰기 워크플로를 고르기 위한 비교 허브입니다. 각 페이지는 상대 제품이 맞는 경우와 Dictivo가 맞는 경우를 나눠 설명합니다.",
    hubGridLabel: "Dictivo 비교 페이지",
    cardTitle: "{competitor} 대안",
    cardCta: "Dictivo와 {competitor} 비교",
    pageTitle: "{competitor} 대안: Dictivo의 Mac 로컬 받아쓰기",
    pageMeta:
      "Dictivo와 {competitor}를 개인정보, 가격, 플랫폼, Mac 로컬 받아쓰기 워크플로 기준으로 비교합니다.",
    pageH1: "{competitor}의 대안이 되는 Mac 로컬 받아쓰기",
    eyebrow: "대안 비교",
    intro: [
      "이 페이지는 {competitor}가 맞는 경우와 Dictivo의 Mac 로컬 워크플로가 더 맞는 경우를 설명합니다.",
      "빠른 비교표와 선택 기준으로 개인정보, 가격, 플랫폼, Local과 Cloud Fast의 경계를 비교할 수 있습니다.",
    ],
    quickAria: "빠른 비교",
    quickPrefix: "{competitor}:",
    quickTake: [
      ["적합한 용도", "비공개 Mac 로컬 받아쓰기", "{competitor}의 기존 워크플로"],
      ["Dictivo 모델", "{{price.local.inline}} 일회 구매, Tiny 영구 무료, 7일 전체 Local 체험", "아래 가격과 체험 정보 참고"],
      ["개인정보 모델", "Local 기본값", "아래 처리 위치 세부 정보 참고"],
    ],
    atAGlanceTitle: "{competitor} vs Dictivo 요약",
    tableCaption: "{competitor} vs Dictivo 요약",
    questionHeader: "항목",
    rowLabels: {
      "Processing location": "처리 위치",
      "Trains AI on your voice": "음성을 AI 학습에 사용하는지",
      "Works fully offline": "완전 오프라인 동작",
      "Account required": "계정 필요 여부",
      "Pricing model": "가격 모델",
      "Free tier / trial": "무료 티어 / 체험",
      Platforms: "플랫폼",
      "Privacy boundary": "개인정보 경계",
    },
    dictivoRows: {
      "Processing location": "Local 모드는 Mac에서 실행됩니다. Cloud Fast는 별도 경로이며 사용자가 선택할 때만 사용됩니다.",
      "Trains AI on your voice": "Local 모드에서는 사용하지 않습니다.",
      "Works fully offline": "로컬 모델 설치 후 Local 모드에서 가능합니다.",
      "Account required": "Local 받아쓰기에 Dictivo 계정은 필요 없습니다.",
      "Pricing model": "{{price.local.inline}} 일회 구매, 12개월 업데이트, 이후 선택적으로 연 {{price.renewal.inline}}에 업데이트 갱신.",
      "Free tier / trial": "Tiny는 영구 무료이며, 모든 로컬 모델을 여는 7일 전체 Local 체험을 제공합니다.",
      Platforms: "macOS와 Windows x64를 지금 사용할 수 있습니다.",
      "Privacy boundary": "Local 모드는 전사문, 기록, 사전, 스니펫, 설정을 Mac에 보관합니다. Local 받아쓰기에는 Dictivo 계정이 필요 없습니다.",
    },
    sections: [
      {
        title: "{competitor}가 맞을 수 있는 경우",
        paragraphs: [
          "{competitor}는 플랫폼 지원, 기존 워크플로, 팀 기능, 클라우드 기능이 현재 요구에 맞을 때 좋은 선택일 수 있습니다.",
          "이 비교는 경쟁 제품을 낮춰 보려는 것이 아닙니다. 제품 적합성과 Dictivo의 더 좁은 약속, 즉 로컬에서 시작하는 비공개 Mac 받아쓰기를 구분합니다.",
        ],
        bullets: [
          "특정 플랫폼이나 워크플로 장점이 필요하면 경쟁 제품을 선택할 이유가 있습니다.",
          "선택하기 전에 현재 혜택, 체험 기간, 개인정보 차이를 비교하세요.",
          "기본 경로가 Dictivo 계정 없는 Mac 로컬 전사여야 한다면 Dictivo를 사용하세요.",
        ],
      },
      {
        title: "Dictivo가 다른 점",
        paragraphs: [
          "Dictivo는 먼저 Local 모드를 중심으로 만들어졌습니다. 음성 인식은 Mac에서 실행되고 전사, 기록, 사전, 스니펫, 로컬 설정은 기기에 남습니다.",
          "Cloud Fast는 의도적으로 별도 경로입니다. 속도가 완전 로컬 처리보다 중요할 때만 사용합니다.",
        ],
        bullets: [
          "Tiny는 영구 무료입니다.",
          "7일 전체 Local 체험으로 모든 로컬 모델이 열립니다.",
          "Dictivo Local은 {{price.local.inline}} 일회 구매이며, 첫해 이후 업데이트 갱신은 선택 사항입니다.",
          "Local 워크플로에는 Dictivo 전사 계정이 필요 없습니다.",
        ],
      },
      {
        title: "어느 쪽을 선택해야 할까",
        cards: [
          {
            title: "{competitor}를 선택할 때",
            items: [
              "현재 플랫폼 지원이나 제품 고유 워크플로가 필요할 때.",
              "문서에 설명된 처리 방식과 계정 모델이 적합할 때.",
              "구독, 평생 가격, 또는 내장 기능이라는 점이 예산에 더 맞을 때.",
            ],
          },
          {
            title: "Dictivo를 선택할 때",
            items: [
              "Mac 로컬 받아쓰기를 기본 경로로 쓰고 싶을 때.",
              "Local 모드에 Dictivo 계정을 만들고 싶지 않을 때.",
              "모든 로컬 모델을 7일 체험한 뒤 더 낮은 일회 구매 가격을 원할 때.",
            ],
          },
        ],
      },
    ],
    faqs: [
      ["Dictivo는 {competitor}의 대안인가요?", "예. Mac에서 로컬 우선 받아쓰기 워크플로를 원하고 Cloud Fast를 별도 옵션으로 쓰고 싶다면 Dictivo는 대안입니다."],
      ["Dictivo 계정 없이 사용할 수 있나요?", "예. Local 받아쓰기는 Dictivo 계정이 필요 없습니다. Cloud Fast는 별도의 선택 경로입니다."],
      ["무료로 무엇을 써볼 수 있나요?", "Tiny는 영구 무료입니다. 새 설치에는 모든 로컬 모델을 여는 7일 Local 체험과 해당 기기의 Cloud Fast 10분 평생 무료 사용이 포함됩니다."],
      ["구매 전에 무엇을 체험할 수 있나요?", "Tiny는 영구 무료입니다. 새 설치에는 모든 로컬 모델을 여는 7일 Local 체험과 해당 기기의 Cloud Fast 10분 평생 무료 사용이 포함됩니다."],
      ["무엇을 선택해야 하나요?", "비공개 Mac 받아쓰기와 Local 일회 구매 가격이 가장 중요하면 Dictivo를 선택하세요. 플랫폼이나 클라우드 기능이 더 중요하면 경쟁 제품을 선택하세요."],
    ],
    ctaTitle: "Dictivo를 7일 무료로 체험하세요.",
    ctaBody: "모든 로컬 모델이 열리고, Local에는 Dictivo 계정이 필요 없습니다. 맞는다면 Dictivo Local은 {{price.local.inline}} 일회 구매입니다.",
    ctaPrimary: "Dictivo 7일 체험",
    ctaSecondary: "가격 보기",
    resourceAria: "다음 비교 단계",
    resourcePricing: "Dictivo 가격과 플랜 비교",
    resourceRelated: "{competitor}와의 비교 보기",
    compareFooter: "대안 비교",
    footerAlternative: "{competitor} 대안",
    teaserTitle: "다른 받아쓰기 앱과 비교 중인가요?",
    teaserBody:
      "클라우드 받아쓰기, 로컬 모드 도구, 파일 전사 앱, 저가 인디 도구, Apple 내장 받아쓰기와 Dictivo를 비교하세요.",
  }),
});

const COMPARE_DESKTOP_REPLACEMENTS = {
  de: [
    [/Mac-Diktat/g, "Desktop-Diktat"],
    [/Mac-Diktier/g, "Desktop-Diktier"],
    [/Mac-Transkription/g, "Desktop-Transkription"],
    [/auf dem Mac/g, "auf dem Gerät"],
  ],
  fr: [
    [/Dictée Mac locale/g, "Dictée locale sur ordinateur"],
    [/dictée Mac locale/g, "dictée locale sur ordinateur"],
    [/dictée locale pour Mac/g, "dictée locale sur ordinateur"],
    [/dictée locale sur Mac/g, "dictée locale sur ordinateur"],
    [/dictée locale Mac/g, "dictée locale sur ordinateur"],
    [/dictée Mac/g, "dictée sur ordinateur"],
    [/sur votre Mac/g, "sur votre appareil"],
    [/sur le Mac/g, "sur l'appareil"],
    [/le Mac/g, "l'appareil"],
  ],
  es: [
    [/dictado en Mac local/g, "dictado local de escritorio"],
    [/dictado local para Mac/g, "dictado local de escritorio"],
    [/dictado local en Mac/g, "dictado local de escritorio"],
    [/dictado privado en Mac/g, "dictado privado de escritorio"],
    [/dictado en Mac/g, "dictado de escritorio"],
    [/en tu Mac/g, "en tu dispositivo"],
    [/en el Mac/g, "en el dispositivo"],
  ],
  it: [
    [/Dettatura Mac locale/g, "Dettatura locale desktop"],
    [/dettatura locale per Mac/g, "dettatura locale desktop"],
    [/dettatura locale su Mac/g, "dettatura locale desktop"],
    [/dettatura Mac/g, "dettatura desktop"],
    [/sul Mac/g, "sul dispositivo"],
  ],
  nl: [
    [/lokale dicteeralternatieven voor Mac/g, "lokale dicteeralternatieven voor desktop"],
    [/Mac-dicteerworkflow/g, "desktopdicteerworkflow"],
    [/Mac-dictatie/g, "desktopdictatie"],
    [/op je Mac/g, "op je apparaat"],
    [/op de Mac/g, "op het apparaat"],
  ],
  pt: [
    [/ditado local para Mac/g, "ditado local para desktop"],
    [/ditado local no Mac/g, "ditado local no desktop"],
    [/ditado privado no Mac/g, "ditado privado no desktop"],
    [/ditado no Mac/g, "ditado no desktop"],
    [/no Mac/g, "no dispositivo"],
  ],
  zh: [
    [/Mac 本地听写/g, "桌面本地听写"],
    [/私密 Mac 听写/g, "私密桌面听写"],
    [/Mac 听写/g, "桌面听写"],
    [/Mac 本地工作流/g, "桌面本地工作流"],
    [/Mac 本地转录/g, "桌面本地转录"],
    [/在你的 Mac 上/g, "在你的设备上"],
    [/在 Mac 上/g, "在设备上"],
    [/保留在 Mac 上/g, "保留在设备上"],
    [/留在 Mac 上/g, "留在设备上"],
    [/Mac 上运行/g, "设备上运行"],
  ],
  ja: [
    [/Mac 向けローカル音声入力/g, "デスクトップ向けローカル音声入力"],
    [/Mac ローカル音声入力/g, "デスクトップローカル音声入力"],
    [/Mac ローカルワークフロー/g, "デスクトップローカルワークフロー"],
    [/Mac ローカル文字起こし/g, "デスクトップローカル文字起こし"],
    [/Mac のローカル音声入力/g, "デスクトップのローカル音声入力"],
    [/Mac のローカル優先音声入力/g, "デスクトップのローカル優先音声入力"],
    [/プライベートな Mac 音声入力/g, "プライベートなデスクトップ音声入力"],
    [/Mac 上で/g, "デバイス上で"],
    [/Mac 上/g, "デバイス上"],
    [/Mac に残/g, "デバイスに残"],
  ],
  ko: [
    [/Mac 로컬 받아쓰기/g, "데스크톱 로컬 받아쓰기"],
    [/비공개 Mac 받아쓰기/g, "비공개 데스크톱 받아쓰기"],
    [/Mac 로컬 전사/g, "데스크톱 로컬 전사"],
    [/Mac 로컬 워크플로/g, "데스크톱 로컬 워크플로"],
    [/Mac에서/g, "기기에서"],
    [/Mac에/g, "기기에"],
  ],
};

function applyCompareDesktopCopy(value, code) {
  if (!hasWindowsRelease) return value;
  if (typeof value === "string") {
    return (COMPARE_DESKTOP_REPLACEMENTS[code] || []).reduce(
      (current, [pattern, replacement]) => current.replace(pattern, replacement),
      value,
    );
  }
  if (Array.isArray(value)) return value.map((item) => applyCompareDesktopCopy(item, code));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, applyCompareDesktopCopy(entry, code)]),
    );
  }
  return value;
}

let hantCompareCopy = null;

function compareCopy(code) {
  if (code === "en") return COMPARE_I18N.en;
  // Simplified desktop replacements run before conversion.
  if (code === HANT) return (hantCompareCopy ??= { ...toHant(compareCopy("zh")), locale: HANT });
  return applyCompareDesktopCopy({ ...compactCompareLocale(COMPARE_I18N[code] || {}), locale: code }, code);
}

function assetTags() {
  return `
    <meta name="google-site-verification" content="${attr(GOOGLE_SITE_VERIFICATION)}" />
    ${unverifiedAssetTags()}`;
}

// The 404 page and the changelog carry no google-site-verification meta.
function unverifiedAssetTags() {
  return `<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
    <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/inter-latin.woff2" crossorigin />
    <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/jetbrains-mono-latin.woff2" crossorigin />
    <link rel="stylesheet" href="/assets/site.css?v=local" />
    <script src="/assets/site.js?v=local" defer></script>`;
}

// The outer document of every page except the homepage and /demo/. `head` items and `main` sit at
// a four-space indent. assetTags() starts with a newline; write() strips the spaces it leaves.
function renderLayout({ lang, noindex = false, title, description, head, skip, header, footer, finalNewline = true, main }) {
  return `<!doctype html>
<html lang="${attr(lang)}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
${noindex ? `    <meta name="robots" content="noindex" />\n` : ""}    <title>${html(title)}</title>
    <meta name="description" content="${attr(description)}" />
    <meta name="theme-color" content="#0a1110" />
    ${head.join("\n    ")}
  </head>
  <body>
    <a class="skip-link" href="${attr(skip.href)}">${html(skip.label)}</a>
    ${header}
    ${main}
    ${footer}
  </body>
</html>${finalNewline ? "\n" : ""}`;
}

const OG_LOCALE_BY_HTML_LANG = {
  en: "en_US",
  de: "de_DE",
  fr: "fr_FR",
  es: "es_ES",
  it: "it_IT",
  nl: "nl_NL",
  pt: "pt_PT",
  "zh-Hans": "zh_CN",
  "zh-Hant": "zh_TW",
  ja: "ja_JP",
  ko: "ko_KR",
};

// The default og:image, and so the default Article image: the actual Local result screenshot.
const DEFAULT_SOCIAL_IMAGE = Object.freeze({ path: NATIVE_DEMO.poster, width: 1161, height: 768 });

function socialMeta({ title, description, url, htmlLang = "en", type = "website", imagePath = DEFAULT_SOCIAL_IMAGE.path, imageWidth = DEFAULT_SOCIAL_IMAGE.width, imageHeight = DEFAULT_SOCIAL_IMAGE.height }) {
  const image = `${BASE_URL}${imagePath}`;
  const ogLocale = OG_LOCALE_BY_HTML_LANG[htmlLang] || "en_US";
  return [
    `<meta property="og:site_name" content="Dictivo" />`,
    `<meta property="og:locale" content="${attr(ogLocale)}" />`,
    `<meta property="og:title" content="${attr(title)}" />`,
    `<meta property="og:description" content="${attr(description)}" />`,
    `<meta property="og:type" content="${attr(type)}" />`,
    `<meta property="og:url" content="${attr(url)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${imageWidth}" />`,
    `<meta property="og:image:height" content="${imageHeight}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${attr(title)}" />`,
    `<meta name="twitter:description" content="${attr(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join("\n    ");
}

function hreflangTags(currentCode) {
  const alternates = LOCALES.map(
    (locale) => `<link rel="alternate" hreflang="${attr(locale.htmlLang)}" href="${attr(localeUrl(locale.code))}" />`,
  );
  alternates.push(`<link rel="alternate" hreflang="x-default" href="${attr(localeUrl("en"))}" />`);
  alternates.push(`<link rel="canonical" href="${attr(localeUrl(currentCode))}" />`);
  return alternates.join("\n    ");
}

function compareHreflangTags(currentCode, slug = "") {
  const alternates = LOCALES.map(
    (locale) => `<link rel="alternate" hreflang="${attr(locale.htmlLang)}" href="${attr(localizedCompareUrl(locale.code, slug))}" />`,
  );
  alternates.push(`<link rel="alternate" hreflang="x-default" href="${attr(localizedCompareUrl("en", slug))}" />`);
  alternates.push(`<link rel="canonical" href="${attr(localizedCompareUrl(currentCode, slug))}" />`);
  return alternates.join("\n    ");
}

function macGuideHreflangTags(currentCode) {
  const alternates = LOCALES.map(
    (locale) => `<link rel="alternate" hreflang="${attr(locale.htmlLang)}" href="${attr(macGuideUrl(locale.code))}" />`,
  );
  alternates.push(`<link rel="alternate" hreflang="x-default" href="${attr(macGuideUrl("en"))}" />`);
  alternates.push(`<link rel="canonical" href="${attr(macGuideUrl(currentCode))}" />`);
  return alternates.join("\n    ");
}

function offlineDictationGuideHreflangTags(currentCode) {
  const alternates = LOCALES.map(
    (locale) => `<link rel="alternate" hreflang="${attr(locale.htmlLang)}" href="${attr(offlineDictationGuideUrl(locale.code))}" />`,
  );
  alternates.push(`<link rel="alternate" hreflang="x-default" href="${attr(offlineDictationGuideUrl("en"))}" />`);
  alternates.push(`<link rel="canonical" href="${attr(offlineDictationGuideUrl(currentCode))}" />`);
  return alternates.join("\n    ");
}

// English-only pages: a self hreflang, x-default to the same URL, and a self canonical.
function enOnlyHeadTags(url) {
  return [
    `<link rel="alternate" hreflang="en" href="${attr(url)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${attr(url)}" />`,
    `<link rel="canonical" href="${attr(url)}" />`,
  ].join("\n    ");
}

function benchmarkMethodGuideHreflangTags() {
  return enOnlyHeadTags(benchmarkMethodGuideUrl());
}

function offlineDictationWindowsGuideHreflangTags() {
  return enOnlyHeadTags(offlineDictationWindowsGuideUrl());
}

// A guide translated into some languages only (`paths`: code -> path, English first): every
// translation, x-default to English, and a self canonical. The language menu offers the
// translations and sends the other languages to their homepages.
function translatedGuideHeadTags(paths, code) {
  return [
    ...Object.entries(paths).map(
      ([alt, path]) => `<link rel="alternate" hreflang="${attr(localeByCode(alt).htmlLang)}" href="${attr(absoluteUrl(path))}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${attr(absoluteUrl(paths.en))}" />`,
    `<link rel="canonical" href="${attr(absoluteUrl(paths[code]))}" />`,
  ].join("\n    ");
}

function translatedGuideSitemapAlternates(paths) {
  return [
    ...Object.entries(paths).map(
      ([alt, path]) => `    <xhtml:link rel="alternate" hreflang="${localeByCode(alt).htmlLang}" href="${absoluteUrl(path)}" />`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(paths.en)}" />`,
  ].join("\n");
}

function macDictationTroubleshootingHeadTags(code) {
  return translatedGuideHeadTags(MAC_DICTATION_TROUBLESHOOTING_PATHS, code);
}

function macDictationTroubleshootingHrefForLocale(item) {
  return MAC_DICTATION_TROUBLESHOOTING_PATHS[item.code] ?? localePath(item.code);
}

function macDictationShortcutHeadTags(code) {
  return translatedGuideHeadTags(MAC_DICTATION_SHORTCUT_PATHS, code);
}

function macDictationShortcutHrefForLocale(item) {
  return MAC_DICTATION_SHORTCUT_PATHS[item.code] ?? localePath(item.code);
}

function mediaKitHreflangTags() {
  return enOnlyHeadTags(mediaKitUrl());
}

function privacyProofHreflangTags(currentCode) {
  const alternates = LOCALES.map(
    (locale) => `<link rel="alternate" hreflang="${attr(locale.htmlLang)}" href="${attr(privacyProofUrl(locale.code))}" />`,
  );
  alternates.push(`<link rel="alternate" hreflang="x-default" href="${attr(privacyProofUrl("en"))}" />`);
  alternates.push(`<link rel="canonical" href="${attr(privacyProofUrl(currentCode))}" />`);
  return alternates.join("\n    ");
}

function trustHreflangTags(page, currentCode = "en") {
  if (!hasLocalizedTrustPage(page)) {
    return `<link rel="canonical" href="${attr(trustUrl(page.slug))}" />`;
  }
  const alternates = LOCALES.map(
    (locale) => `<link rel="alternate" hreflang="${attr(locale.htmlLang)}" href="${attr(localizedTrustUrl(locale.code, page.slug))}" />`,
  );
  alternates.push(`<link rel="alternate" hreflang="x-default" href="${attr(localizedTrustUrl("en", page.slug))}" />`);
  alternates.push(`<link rel="canonical" href="${attr(localizedTrustUrl(currentCode, page.slug))}" />`);
  return alternates.join("\n    ");
}

// Language choices carry ?lang= so the site can remember them; the Pages middleware
// stores the choice and redirects to the clean URL.
function languageChoiceHref(href, code) {
  const [path, hash] = href.split("#");
  return `${path}${path.includes("?") ? "&" : "?"}lang=${encodeURIComponent(code)}${hash ? `#${hash}` : ""}`;
}

function renderLanguageMenu(currentCode, t, hrefForLocale = (locale) => locale.path) {
  const current = localeByCode(currentCode);
  const links = LOCALES.map((locale) => {
    const active = locale.code === currentCode ? ' aria-current="page"' : "";
    return `<a href="${attr(languageChoiceHref(hrefForLocale(locale), locale.code))}" lang="${attr(locale.htmlLang)}" hreflang="${attr(locale.htmlLang)}"${active}>
              <span>${html(locale.nativeName)}</span>
            </a>`;
  }).join("\n");

  return `<details class="language-menu">
            <summary aria-label="${attr(t.language.aria)}">
              <strong>${html(current.nativeName)}</strong>
            </summary>
            <div class="language-menu-panel">
              ${links}
            </div>
          </details>`;
}

function renderHeader(currentCode, t, options = {}) {
  const hash = (id) => localePath(currentCode, `#${id}`);
  return `<header class="site-header" aria-label="Primary navigation">
      <a class="brand" href="${attr(localePath(currentCode))}" aria-label="Dictivo home">
        <span class="brand-mark" aria-hidden="true">D</span>
        <span class="brand-name">Dictivo</span>
      </a>
      <nav class="nav-links" id="site-nav" aria-label="Site navigation">
        <a href="${attr(pricingHref(currentCode))}">${html(t.nav.pricing)}</a>
        <a href="${attr(macGuidePath(currentCode))}">${html(macAdvisorCopy(currentCode).navLabel)}</a>
        <a href="${attr(localizedComparePath(currentCode))}">${html(t.nav.compare)}</a>
      </nav>
      <div class="header-actions">
        ${renderLanguageMenu(currentCode, t, options.hrefForLocale)}
        <a class="header-download" href="${attr(hash("downloads"))}">${html(t.nav.download)}</a>
        ${renderNavToggle(t.nav.menu)}
      </div>
    </header>`;
}

// Phones hide .nav-links (site.css); site.js shows this button and opens them as a panel.
// It stays hidden without JavaScript, where it could not open anything.
function renderNavToggle(label) {
  return `<button class="nav-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="${attr(label)}" hidden>
          <svg class="nav-toggle-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path class="nav-toggle-bars" d="M3 5.5h14M3 10h14M3 14.5h14" /><path class="nav-toggle-close" d="M5 5l10 10M15 5L5 15" /></svg>
        </button>`;
}

function renderList(items, className = "tier-features") {
  return `<ul class="${attr(className)}">
${items.map((item) => `                <li>${html(item)}</li>`).join("\n")}
              </ul>`;
}

// options.plainLinks: the Free card links to a page, not to a download, so it is not marked
// as a download link (download links do not carry the visitor's campaign to the next page).
function renderTier(tier, index, options = {}) {
  const classes = index === 1 ? "tier tier--highlight" : "tier";
  const buttonClass = `${index === 1 ? "button button-dark" : "button button-secondary"}${index === 0 && !options.plainLinks ? " download-link" : ""}`;
  const href = tier.href || (index === 0 ? downloadUrl("macos", "pricing_free") : index === 1 ? "/checkout/local" : "/checkout/cloud-fast");
  const data = tier.dataAttr ?? (index === 0 ? downloadData("macos", "pricing_free") : index === 1 ? " data-local-checkout" : " data-cloud-fast-checkout");
  const price = index === 1 ? "local" : index === 2 ? "cloudFast" : null;
  return `<div class="${classes}" role="listitem" data-od-id="${index === 0 ? "tier-free" : index === 1 ? "tier-local" : "tier-cloud-fast"}">
              <h3 class="tier-name">${html(tier.name)}</h3>
              <p class="tier-sub">${html(tier.sub)}</p>
              <p class="tier-price">${tier.was ? `<s class="tier-price-was">${html(tier.was)}</s>` : ""}${price ? priceToken(price, "main") : html(tier.price)}<small>${html(tier.small)}</small></p>
              <p class="tier-tax">${price ? priceToken(price, "note") : ""}</p>
              ${renderList(tier.features)}
              <a class="${buttonClass}" href="${attr(href)}"${data}>${html(tier.button)}</a>
            </div>`;
}

// Structured-data prices are the tax-inclusive totals buyers pay.
function inclusivePriceSpecification(amount) {
  return { "@type": "PriceSpecification", price: schemaPrice(amount), priceCurrency: "USD", valueAddedTaxIncluded: true };
}

// Dictivo Local Offers from data/local-offer-copy.mjs: introductory and regular while the
// introductory offer runs, one undated Offer after the rollover.
function localOffers() {
  return localOfferNodes();
}

// One Organization per page. Every publisher and author refers to it by @id.
// sameAs lists only brand profiles the founder has confirmed as Dictivo's own.
const ORGANIZATION_ID = `${BASE_URL}/#org`;
const ORGANIZATION_NAME = "Dictivo";
const ORGANIZATION_REF = Object.freeze({ "@id": ORGANIZATION_ID });

// No raster logo exists in assets/ yet; the SVG mark is the only brand image.
function organizationLogo() {
  const url = `${BASE_URL}/assets/favicon.svg`;
  return { "@type": "ImageObject", "@id": `${BASE_URL}/#logo`, url, contentUrl: url, caption: ORGANIZATION_NAME };
}

function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: ORGANIZATION_NAME,
    url: `${BASE_URL}/`,
    email: "support@dictivo.app",
    logo: organizationLogo(),
    sameAs: ["https://www.producthunt.com/products/dictivo", "https://trustmrr.com/startup/dictivo"],
  };
}

// An Article names its image, author and publisher in place. The author and publisher are
// the page's Organization (same @id), repeated with name and logo because Article
// validators that do not follow @id references report them missing otherwise. The founder
// is not named publicly, so the author is the Organization, never a Person. The image is
// the page's og:image: pass the same imagePath the page gives socialMeta().
function articleSchemaFields(imagePath = DEFAULT_SOCIAL_IMAGE.path) {
  const organization = { "@type": "Organization", "@id": ORGANIZATION_ID, name: ORGANIZATION_NAME, url: `${BASE_URL}/` };
  return {
    image: `${BASE_URL}${imagePath}`,
    author: organization,
    publisher: { ...organization, logo: organizationLogo() },
  };
}

// datePublished is the route's first commit; a Traditional Chinese page can be first
// published after the content it converts was last reviewed, so dateModified never precedes it.
function publicationDates(route, code, modified) {
  const datePublished = firstPublished(route, code);
  return { datePublished, dateModified: modified > datePublished ? modified : datePublished };
}

function homeBreadcrumb(code) {
  return { "@type": "ListItem", position: 1, name: llmsCopy(code).pageLabels.home, item: localeUrl(code) };
}

// The product with every offer, as the homepage of `code` describes it. The pricing page
// repeats the same node, so its url stays the homepage.
function softwareApplicationSchema(code, t) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Dictivo",
    applicationCategory: "BusinessApplication",
    image: `${BASE_URL}${NATIVE_DEMO.poster}`,
    screenshot: `${BASE_URL}${NATIVE_DEMO.poster}`,
    operatingSystem: hasWindowsRelease ? "macOS, Windows" : "macOS",
    url: localeUrl(code),
    downloadUrl: hasWindowsRelease ? [`${BASE_URL}/download/mac`, `${BASE_URL}/download/windows`] : `${BASE_URL}/download/mac`,
    softwareVersion: release.version,
    description: t.metaDescription,
    publisher: ORGANIZATION_REF,
    offers: [
      { "@type": "Offer", name: "Free Local", price: "0", priceCurrency: "USD" },
      ...localOffers(),
      {
        "@type": "Offer",
        name: "Cloud Fast",
        price: schemaPrice("cloudFast"),
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: schemaPrice("cloudFast"),
          priceCurrency: "USD",
          billingDuration: "P1M",
          valueAddedTaxIncluded: true,
        },
      },
    ],
  };
}

function renderSchema(currentCode, t) {
  const schema = [
    organizationSchema(),
    softwareApplicationSchema(currentCode, t),
    productFilmSchema(),
  ];

  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

function localizedCompareTitle(page, copy) {
  return page.localizedCopy?.[copy.locale]?.title || fillCompareTemplate(copy.pageTitle, page);
}

function localizedCompareMeta(page, copy) {
  return page.localizedCopy?.[copy.locale]?.metaDescription || fillCompareTemplate(copy.pageMeta, page);
}

function localizedCompareH1(page, copy) {
  return page.localizedCopy?.[copy.locale]?.h1 || fillCompareTemplate(copy.pageH1, page);
}

function localizedTemplateList(items, page) {
  return items.map((item) => (Array.isArray(item) ? item.map((value) => fillCompareTemplate(value, page)) : fillCompareTemplate(item, page)));
}

function localizedCompareQuickTake(page, copy) {
  if (copy === COMPARE_I18N.en) return page.quickTake;
  const rows = localizedCompareRows(page, copy);
  return [rows[0], rows[4], rows[2]].map((row) => [row.label, row.dictivo, row.competitor]);
}

function localizedCompareRows(page, copy) {
  return page.rows.map((row) => ({
    ...row,
    label: copy.rowLabels[row.label] || row.label,
    dictivo: row.label === "Platforms" && !hasWindowsRelease
      ? platformUnavailableCopy(copy.locale)
      : copy === COMPARE_I18N.en ? row.dictivo : copy.dictivoRows[row.label] || row.dictivo,
    competitor: copy === COMPARE_I18N.en
      ? row.competitor
      : copy.locale === HANT
        ? toHant(localizedCompetitorFact(page, row, "zh"))
        : localizedCompetitorFact(page, row, copy.locale),
  }));
}

function platformUnavailableCopy(code) {
  const copy = {
    en: "macOS is available. Windows x64 downloads are temporarily unavailable.",
    de: "macOS ist verfügbar. Windows-x64-Downloads sind vorübergehend nicht verfügbar.",
    fr: "macOS est disponible. Les téléchargements Windows x64 sont temporairement indisponibles.",
    es: "macOS está disponible. Las descargas para Windows x64 no están disponibles temporalmente.",
    it: "macOS è disponibile. I download per Windows x64 sono temporaneamente non disponibili.",
    nl: "macOS is beschikbaar. Downloads voor Windows x64 zijn tijdelijk niet beschikbaar.",
    pt: "O macOS está disponível. Os downloads para Windows x64 estão temporariamente indisponíveis.",
    zh: "macOS 版本可用。Windows x64 下载暂时不可用。",
    ja: "macOS 版は利用できます。Windows x64 のダウンロードは一時的に利用できません。",
    ko: "macOS 버전을 사용할 수 있습니다. Windows x64 다운로드는 일시적으로 사용할 수 없습니다.",
  };
  return copy[code] || (code === HANT ? toHant(copy.zh) : copy.en);
}

function localizedCompareSections(page, copy) {
  if (copy === COMPARE_I18N.en) return page.sections;
  if (copy.locale === HANT) return toHant(localizedComparisonSections(page, "zh"));
  return localizedComparisonSections(page, copy.locale);
}

function localizedCompareFaqs(page, copy) {
  if (copy === COMPARE_I18N.en) return page.faqs;
  if (copy.locale === HANT) return toHant(localizedComparisonFaqs(page, "zh"));
  return localizedComparisonFaqs(page, copy.locale);
}

function renderCompareSchema(page, currentCode) {
  const copy = compareCopy(currentCode);
  const pageUrl = localizedCompareUrl(currentCode, page.slug);
  const faqs = localizedCompareFaqs(page, copy);
  const locale = localeByCode(currentCode);
  const schema = [
    organizationSchema(),
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: currentCode === "en" ? page.title : localizedCompareTitle(page, copy),
      description: localizedCompareMeta(page, copy),
      url: pageUrl,
      inLanguage: locale.htmlLang,
      ...publicationDates(`compare/${page.slug}`, currentCode, compareLastUpdated(page, currentCode)),
      publisher: ORGANIZATION_REF,
      isPartOf: { "@type": "WebSite", name: "Dictivo", url: `${BASE_URL}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Dictivo",
      applicationCategory: "BusinessApplication",
      image: `${BASE_URL}${NATIVE_DEMO.poster}`,
      screenshot: `${BASE_URL}${NATIVE_DEMO.poster}`,
      operatingSystem: hasWindowsRelease ? "macOS, Windows" : "macOS",
      url: localeUrl(currentCode),
      downloadUrl: hasWindowsRelease ? [`${BASE_URL}/download/mac`, `${BASE_URL}/download/windows`] : `${BASE_URL}/download/mac`,
      softwareVersion: release.version,
      // The same product description as the homepage, not a summary of this comparison.
      description: HOME_COPY[currentCode].metaDescription,
      publisher: ORGANIZATION_REF,
      offers: localOffers(),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        homeBreadcrumb(currentCode),
        { "@type": "ListItem", position: 2, name: copy.compareFooter, item: localizedCompareUrl(currentCode) },
        { "@type": "ListItem", position: 3, name: fillCompareTemplate(copy.footerAlternative, page), item: pageUrl },
      ],
    },
  ];

  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

function renderCompareBullets(items, className = "compare-bullets") {
  if (!items?.length) return "";
  return `<ul class="${attr(className)}">
${items.map((item) => `              <li>${html(item)}</li>`).join("\n")}
            </ul>`;
}

function renderCompareSection(section, index) {
  const id = `compare-section-${index + 1}`;
  const paragraphs = (section.paragraphs || []).map((paragraph) => `<p>${html(paragraph)}</p>`).join("\n            ");
  const bullets = renderCompareBullets(section.bullets || []);
  const cards = section.cards?.length
    ? `<div class="compare-choice-grid">
${section.cards
  .map(
    (card) => `              <article class="compare-choice-card">
                <h3>${html(card.title)}</h3>
                ${renderCompareBullets(card.items, "compare-bullets compare-bullets--compact")}
              </article>`,
  )
  .join("\n")}
            </div>`
    : "";

  // An optional link to a related guide (English sections only; localized sections are built
  // without one in data/comparison-decision-locales.mjs).
  const link = section.link ? `\n            <p><a href="${attr(section.link.href)}">${html(section.link.label)}</a></p>` : "";

  return `<section class="compare-section" id="${attr(id)}" aria-labelledby="${attr(`${id}-title`)}">
            <h2 id="${attr(`${id}-title`)}">${html(section.title)}</h2>
            ${paragraphs}
            ${bullets}
            ${cards}${link}
          </section>`;
}

function renderCompareQuickTake(page, copy) {
  const quickTake = localizedCompareQuickTake(page, copy);
  return `<div class="compare-quick-take" aria-label="${attr(copy.quickAria)}">
${quickTake
  .map(
    ([label, dictivo, competitor]) => `          <article>
            <span>${html(label)}</span>
            <strong>${html(dictivo)}</strong>
            <p>${html(fillCompareTemplate(copy.quickPrefix, page))} ${html(competitor)}</p>
          </article>`,
  )
  .join("\n")}
        </div>`;
}

function renderCompareTable(page, copy) {
  const rows = localizedCompareRows(page, copy);
  return `<div class="compare-table-wrap">
            <table class="compare-table">
              <caption>${html(fillCompareTemplate(copy.tableCaption, page))}</caption>
              <thead>
                <tr>
                  <th scope="col">${html(copy.questionHeader)}</th>
                  <th scope="col">Dictivo</th>
                  <th scope="col"><a href="${attr(page.sources[0])}">${html(fillCompareTemplate(copy.competitorHeader, page))}</a></th>
                </tr>
              </thead>
              <tbody>
${rows
  .map(
    (row) => `                <tr>
                  <th scope="row">${html(row.label)}</th>
                  <td>${html(row.dictivo)}</td>
                  <td>${html(row.competitor)}</td>
                </tr>`,
  )
  .join("\n")}
              </tbody>
            </table>
          </div>`;
}

function relatedComparePages(page) {
  return page.related.map((slug) => {
    const related = COMPARE_PAGES.find((item) => item.slug === slug);
    if (!related) throw new Error(`Unknown related comparison page: ${slug}`);
    return related;
  });
}

function renderCompareLinks(page, currentCode, copy) {
  const relatedLinks = relatedComparePages(page)
    .map(
      (related) =>
        `<a href="${attr(localizedComparePath(currentCode, related.slug))}">${html(fillCompareTemplate(copy.resourceRelated, related))}</a>`,
    )
    .join("\n              ");

  return `<nav class="compare-resource-links" aria-label="${attr(copy.resourceAria)}">
              <a href="${attr(pricingHref(currentCode))}">${html(copy.resourcePricing)}</a>
              ${currentCode === "en" ? `<a href="${attr(speechToTextMacGuidePath())}">${html(speechToTextMacGuideCopyForRender().navLabel)}</a>` : ""}
              ${currentCode === "en" ? `<a href="${attr(offlineDictationWindowsGuidePath())}">${html(OFFLINE_DICTATION_WINDOWS_GUIDE_COPY.navLabel)}</a>` : ""}
              ${relatedLinks}
            </nav>`;
}

function renderCompareFaq(page, copy) {
  const faqs = localizedCompareFaqs(page, copy);
  return `<section class="compare-section compare-faq-section" id="faq" aria-labelledby="compare-faq-title">
            <h2 id="compare-faq-title">${html(trustUiCopy(copy.locale || "en").faqTitle)}</h2>
            <div class="compare-faq-list">
${faqs
  .map(
    ([question, answer]) => `              <details class="faq-item">
                <summary>
                  <span class="faq-question">${html(question)}</span>
                  <span class="faq-toggle" aria-hidden="true">+</span>
                </summary>
                <div class="faq-answer">
                  <p class="faq-answer-body">${html(answer)}</p>
                </div>
              </details>`,
  )
  .join("\n")}
            </div>
          </section>`;
}

function renderCompareSources(page, currentCode) {
  const copy = COMPARISON_EVIDENCE_COPY[currentCode];
  return `<section class="compare-section" aria-labelledby="compare-sources-title">
            <h2 id="compare-sources-title">${html(copy.title)}</h2>
            <p>${html(copy.disclosure)}</p>
            <ul class="compare-source-list">
${page.sources.map(url => {
  const kind = COMPARISON_SOURCE_KINDS[url];
  if (!kind || !copy.kinds[kind]) throw new Error(`Missing comparison source label: ${currentCode} ${url}`);
  return `              <li><a href="${attr(url)}">${html(page.competitor)} · ${html(copy.kinds[kind])}</a></li>`;
}).join("\n")}
            </ul>
          </section>`;
}

function renderCompareCta(page, currentCode, copy) {
  return `<section class="compare-cta" aria-labelledby="compare-cta-title">
            <div>
              <h2 id="compare-cta-title">${html(copy.ctaTitle)}</h2>
              <p>${html(copy.ctaBody)}</p>
            </div>
            <div class="compare-cta-actions" data-platform-downloads>
              <a class="button button-light download-link" href="${attr(downloadUrl("macos", `compare_${page.slug}`))}"${downloadData("macos", `compare_${page.slug}`)}>${html(copy.ctaPrimary)} · macOS</a>
              ${hasWindowsRelease ? `<a class="button button-outline download-link" href="${attr(downloadUrl("windows", `compare_${page.slug}_windows`))}"${downloadData("windows", `compare_${page.slug}_windows`)}>${html(copy.ctaPrimary)} · Windows</a>` : ""}
              <a class="button button-outline" href="${attr(pricingHref(currentCode))}">${html(copy.ctaSecondary)}</a>
            </div>
            ${renderCompareLinks(page, currentCode, copy)}
          </section>`;
}

function renderComparePage(page, currentCode = "en") {
  const locale = localeByCode(currentCode);
  const t = HOME_COPY[currentCode];
  const copy = compareCopy(currentCode);
  const canonical = localizedCompareUrl(currentCode, page.slug);
  const title = currentCode === "en" ? page.title : localizedCompareTitle(page, copy);
  const metaDescription = currentCode === "en" ? page.metaDescription : localizedCompareMeta(page, copy);
  const h1 = currentCode === "en" ? page.h1 : localizedCompareH1(page, copy);
  const intro = currentCode === "en" ? page.intro : page.localizedCopy?.[currentCode]?.intro || localizedTemplateList(copy.intro, page);
  const sections = localizedCompareSections(page, copy);
  return renderLayout({
    lang: locale.htmlLang,
    title,
    description: metaDescription,
    head: [
      socialMeta({ title, description: metaDescription, url: canonical, htmlLang: locale.htmlLang, type: "article" }),
      compareHreflangTags(currentCode, page.slug),
      assetTags(),
      renderCompareSchema(page, currentCode),
    ],
    skip: { href: "#comparison", label: copy.skipComparison },
    header: renderHeader(currentCode, t, { hrefForLocale: (item) => localizedComparePath(item.code, page.slug) }),
    footer: renderFooterOnly(currentCode),
    main: `<main class="compare-page" id="comparison">
      <section class="compare-hero" aria-labelledby="compare-title">
        <p class="compare-updated">${html(copy.updatedLabel)} <time datetime="${attr(compareLastUpdated(page, currentCode))}">${html(formatLocalizedMonth(compareLastUpdated(page, currentCode), currentCode))}</time></p>
        <h1 id="compare-title">${html(h1)}</h1>
        <p class="doc-lede">${html(intro.join(" "))}</p>
        <div class="compare-intro-actions" data-platform-downloads>
          <a class="button button-light download-link" href="${attr(downloadUrl("macos", `compare_hero_${page.slug}`))}"${downloadData("macos", `compare_hero_${page.slug}`)}>${html(t.hero.download)}</a>
          ${hasWindowsRelease ? `<a class="button button-outline download-link" href="${attr(downloadUrl("windows", `compare_hero_${page.slug}_windows`))}"${downloadData("windows", `compare_hero_${page.slug}_windows`)}>${html(windowsDownloadCopy(currentCode).exeButton)}</a>` : ""}
        </div>
        <p class="compare-trial">${html(HOME_CONVERSION_COPY[currentCode].trial)}</p>
        ${renderFirstDictationLink(currentCode)}
        ${renderCompareQuickTake(page, copy)}
      </section>

      <section class="compare-section compare-table-section" aria-labelledby="at-a-glance">
        <h2 id="at-a-glance">${html(currentCode === "en" ? `${page.competitor} vs Dictivo at a glance` : fillCompareTemplate(copy.atAGlanceTitle, page))}</h2>
        ${renderCompareTable(page, copy)}
      </section>

      ${sections.map(renderCompareSection).join("\n\n      ")}

      ${renderCompareFaq(page, copy)}

      ${renderCompareSources(page, currentCode)}

      ${renderCompareCta(page, currentCode, copy)}
    </main>`,
  });
}

function compareHubCopy(currentCode) {
  return { ...compareCopy(currentCode), ...COMPARE_SELECTION_GUIDES[currentCode] };
}

function renderCompareSelectionGuide(currentCode) {
  const guide = COMPARE_SELECTION_GUIDES[currentCode];
  if (!guide) return "";
  return `<section class="compare-section" id="choose-dictation" aria-labelledby="choose-dictation-title">
        <h2 id="choose-dictation-title">${html(guide.title)}</h2>
        <ol class="compare-selection-steps">
${guide.steps.map(([title, body]) => `          <li><h3>${html(title)}</h3><p>${html(body)}</p></li>`).join("\n")}
        </ol>
        <p>${html(guide.limits)}</p>
        <div class="hero-actions">
          <a class="button button-light" href="${attr(firstDictationPath(currentCode))}">${html(guide.practice)}</a>
          <a class="button button-outline" href="#compare-apps">${html(guide.compare)}</a>
        </div>
      </section>`;
}

function renderCompareHubSchema(currentCode) {
  const copy = compareHubCopy(currentCode);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: copy.hubMetaTitle,
    url: localizedCompareUrl(currentCode),
    hasPart: COMPARE_PAGES.map((page) => ({
      "@type": "WebPage",
      name: currentCode === "en" ? page.title : localizedCompareTitle(page, copy),
      url: localizedCompareUrl(currentCode, page.slug),
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      homeBreadcrumb(currentCode),
      { "@type": "ListItem", position: 2, name: copy.hubEyebrow, item: localizedCompareUrl(currentCode) },
    ],
  };

  return `<script type="application/ld+json">${JSON.stringify([schema, breadcrumb])}</script>`;
}

function renderCompareHub(currentCode = "en") {
  const locale = localeByCode(currentCode);
  const t = HOME_COPY[currentCode];
  const copy = compareHubCopy(currentCode);
  const guidance = COMPARE_HUB_GUIDANCE[currentCode];
  const canonical = localizedCompareUrl(currentCode);
  return renderLayout({
    lang: locale.htmlLang,
    title: copy.hubMetaTitle,
    description: copy.hubMetaDescription,
    head: [
      socialMeta({ title: copy.hubMetaTitle, description: copy.hubMetaDescription, url: canonical, htmlLang: locale.htmlLang }),
      compareHreflangTags(currentCode),
      assetTags(),
      renderCompareHubSchema(currentCode),
    ],
    skip: { href: "#compare-hub", label: copy.skipComparisons },
    header: renderHeader(currentCode, t, { hrefForLocale: (item) => localizedComparePath(item.code) }),
    footer: renderFooterOnly(currentCode),
    main: `<main class="compare-page compare-hub" id="compare-hub">
      <section class="compare-hero" aria-labelledby="compare-hub-title">
        <h1 id="compare-hub-title">${html(copy.hubH1)}</h1>
        <p class="doc-lede">${html(copy.hubLede)}</p>${currentCode === "en" ? `
        <p><a href="${attr(BEST_DICTATION_SOFTWARE_HUB_LINK.href)}">${html(BEST_DICTATION_SOFTWARE_HUB_LINK.label)}</a> · <a href="${attr(oneTimeLicenseGuidePath())}">${html(oneTimeLicenseGuideCopyForRender().navLabel)}</a></p>` : ""}${COMPARE_SELECTION_GUIDES[currentCode] ? `
        <div class="hero-actions">
          <a class="button button-light" href="${attr(firstDictationPath(currentCode))}">${html(copy.practice)}</a>
          <a class="button button-outline" href="#compare-apps">${html(copy.compare)}</a>
        </div>` : ""}
      </section>

      ${COMPARE_SELECTION_GUIDES[currentCode] ? `${renderCompareSelectionGuide(currentCode)}\n      ` : ""}<section class="compare-hub-grid"${COMPARE_SELECTION_GUIDES[currentCode] ? ' id="compare-apps"' : ""} aria-label="${attr(copy.hubGridLabel)}">
${COMPARE_PAGES.map(
  (page) => `        <article class="compare-hub-card">
          <span>${html(guidance.cards[page.slug].label)}</span>
          <h2>${html(currentCode === "en" ? `${page.competitor} alternative` : fillCompareTemplate(copy.cardTitle, page))}</h2>
          <p>${html(guidance.cards[page.slug].summary)}</p>
          <a class="button-link" href="${attr(localizedComparePath(currentCode, page.slug))}">${html(fillCompareTemplate(copy.cardCta, page))}</a>
        </article>`,
).join("\n")}
      </section>
      <section class="compare-cta" aria-labelledby="compare-trial-title">
        <h2 id="compare-trial-title">${html(guidance.title)}</h2>
        <p>${html(guidance.body)}</p>
        <div class="hero-actions">
          <a class="button button-light" href="${attr(`${localePath(currentCode)}#downloads`)}">${html(guidance.download)}</a>
          <a class="button button-outline" href="${attr(pricingHref(currentCode))}">${html(guidance.pricing)}</a>
        </div>
        ${renderFirstDictationLink(currentCode)}
      </section>
    </main>`,
  });
}

function macAdvisorCopy(code) {
  return MAC_ADVISOR_COPY[code] || MAC_ADVISOR_COPY.en;
}

function fillMacAdvisorTemplate(template, values) {
  return String(template).replace(/\{([a-z]+)\}/gi, (_match, key) => values[key] ?? "");
}

function macMemoryLabel(id, currentCode = "en") {
  if (id === "unknown") {
    const labels = {
      en: "I'm not sure",
      de: "Ich bin nicht sicher",
      fr: "Je ne suis pas sûr",
      es: "No estoy seguro",
      it: "Non sono sicuro",
      nl: "Ik weet het niet",
      pt: "Não tenho certeza",
      zh: "不确定",
      ja: "分からない",
      ko: "잘 모르겠음",
    };
    return (
      labels[currentCode] ||
      (currentCode === HANT ? toHant(labels.zh) : undefined) ||
      MAC_ADVISOR_MEMORY.find((item) => item.id === id)?.label ||
      id
    );
  }
  return MAC_ADVISOR_MEMORY.find((item) => item.id === id)?.label || id;
}

function macFamilyById(familyId) {
  return MAC_ADVISOR_FAMILIES.find((family) => family.id === familyId) || MAC_ADVISOR_FAMILIES[0];
}

function macAdvisorProfileFor(family, memoryId) {
  const profileId = family.profiles[memoryId] || family.profiles[family.defaultMemoryId] || family.profiles.unknown;
  return MAC_ADVISOR_PROFILES[profileId] || MAC_ADVISOR_PROFILES.appleAir16;
}

function macAdvisorResult(currentCode, familyId = "air-m3-m5", memoryId = "") {
  const copy = macAdvisorCopy(currentCode);
  const family = macFamilyById(familyId);
  const resolvedMemoryId = family.memoryOptions.includes(memoryId) ? memoryId : family.defaultMemoryId;
  const memory = macMemoryLabel(resolvedMemoryId, currentCode);
  const profile = macAdvisorProfileFor(family, resolvedMemoryId);
  return {
    title: fillMacAdvisorTemplate(copy.resultTitle, { mac: family.label, memory }),
    familyLabel: family.label,
    memoryLabel: memory,
    fit: copy.fit[profile.fit],
    summary: copy.fitSummary[profile.fit],
    dailyModel: profile.dailyModel,
    qualityModel: profile.qualityModel,
    cloud: copy.cloud[profile.cloud],
    note: copy.notes[profile.note],
  };
}

function localizedMacAdvisorData(currentCode) {
  const copy = macAdvisorCopy(currentCode);
  return {
    copy,
    memory: MAC_ADVISOR_MEMORY.map((memory) => ({ ...memory, label: macMemoryLabel(memory.id, currentCode) })),
    families: MAC_ADVISOR_FAMILIES,
    profiles: MAC_ADVISOR_PROFILES,
  };
}

function renderMacAdvisorMetric(label, value, dataAttr) {
  return `<div class="mac-advisor-metric">
                    <dt>${html(label)}</dt>
                    <dd${dataAttr ? ` ${dataAttr}` : ""}>${html(value)}</dd>
                  </div>`;
}

function renderMacAdvisorTool(currentCode = "en") {
  const copy = macAdvisorCopy(currentCode);
  const defaultFamily = macFamilyById("air-m3-m5");
  const defaultMemoryId = defaultFamily.defaultMemoryId;
  const result = macAdvisorResult(currentCode, defaultFamily.id, defaultMemoryId);
  const memoryOptions = defaultFamily.memoryOptions
    .map((id) => `<option value="${attr(id)}"${id === defaultMemoryId ? " selected" : ""}>${html(macMemoryLabel(id, currentCode))}</option>`)
    .join("\n                    ");

  return `<div class="mac-advisor-tool" data-mac-advisor>
            <div class="mac-advisor-control-panel">
              <p class="mac-advisor-kicker">${html(copy.resultKicker)}</p>
              <div class="mac-advisor-fields">
                <label>
                  <span>${html(copy.modelLabel)}</span>
                  <select name="mac-family" data-mac-family>
                    ${MAC_ADVISOR_FAMILIES.map(
                      (family) =>
                        `<option value="${attr(family.id)}"${family.id === defaultFamily.id ? " selected" : ""}>${html(`${family.label} · ${family.examples}`)}</option>`,
                    ).join("\n                    ")}
                  </select>
                </label>

                <label>
                  <span>${html(copy.memoryLabel)}</span>
                  <select name="mac-memory" data-mac-memory>
                    ${memoryOptions}
                  </select>
                </label>
              </div>
              <noscript><p class="mac-advisor-noscript">${html(copy.noScript)}</p></noscript>
            </div>

            <article class="mac-advisor-result">
              <div class="mac-advisor-result-top">
                <span>${html(copy.resultKicker)}</span>
                <strong data-mac-fit>${html(result.fit)}</strong>
              </div>
              <h3 data-mac-title>${html(result.title)}</h3>
              <p data-mac-summary aria-live="polite">${html(result.summary)}</p>
              <dl class="mac-advisor-metrics">
                ${renderMacAdvisorMetric(copy.dailyModelLabel, result.dailyModel, "data-mac-daily-model")}
                ${renderMacAdvisorMetric(copy.qualityModelLabel, result.qualityModel, "data-mac-quality-model")}
                ${renderMacAdvisorMetric(copy.cloudLabel, result.cloud, "data-mac-cloud")}
              </dl>
              <p class="mac-advisor-note" data-mac-note>${html(result.note)}</p>
              <div class="mac-advisor-actions">
                <a class="button button-light download-link" href="${attr(downloadUrl("macos", "mac_advisor"))}"${downloadData("macos", "mac_advisor")}>${html(copy.download)}</a>
                <a class="button button-secondary" href="${attr(macGuidePath(currentCode))}">${html(copy.fullGuide)}</a>
              </div>
            </article>
            <script type="application/json" data-mac-advisor-json>${jsonForScript(localizedMacAdvisorData(currentCode))}</script>
          </div>`;
}

function renderMacGuideSchema(currentCode = "en") {
  const copy = macAdvisorCopy(currentCode);
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: copy.pageMetaTitle,
      description: copy.pageMetaDescription,
      url: macGuideUrl(currentCode),
      isPartOf: {
        "@type": "WebSite",
        name: "Dictivo",
        url: `${BASE_URL}/`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: copy.faqItems.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        homeBreadcrumb(currentCode),
        { "@type": "ListItem", position: 2, name: copy.pageMetaTitle, item: macGuideUrl(currentCode) },
      ],
    },
  ];
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

function renderMacModelGuidePage(currentCode = "en") {
  const locale = localeByCode(currentCode);
  const t = HOME_COPY[currentCode];
  const copy = macAdvisorCopy(currentCode);
  return renderLayout({
    lang: locale.htmlLang,
    title: copy.pageMetaTitle,
    description: copy.pageMetaDescription,
    head: [
      socialMeta({ title: copy.pageMetaTitle, description: copy.pageMetaDescription, url: macGuideUrl(currentCode), htmlLang: locale.htmlLang }),
      macGuideHreflangTags(currentCode),
      assetTags(),
      renderMacGuideSchema(currentCode),
    ],
    skip: { href: "#mac-model-guide", label: copy.navLabel },
    header: renderHeader(currentCode, t, { hrefForLocale: (item) => macGuidePath(item.code) }),
    footer: renderFooterOnly(currentCode),
    main: `<main class="doc-page mac-guide-page" id="mac-model-guide">
      <h1>${html(copy.pageTitle)}</h1>
      <p class="doc-lede">${html(copy.pageLede)}</p>

      <section class="doc-section mac-guide-advisor" aria-labelledby="mac-guide-advisor-title">
        <h2 id="mac-guide-advisor-title">${html(copy.pageSectionTitle)}</h2>
        <p>${html(copy.pageSectionBody)}</p>
        ${renderMacAdvisorTool(currentCode)}
      </section>

      <section class="doc-section" aria-labelledby="mac-guide-faq-title">
        <h2 id="mac-guide-faq-title">${html(copy.faqTitle)}</h2>
        <div class="faq-grid mac-guide-faq">
          ${copy.faqItems
            .map(
              ([question, answer]) => `<details class="faq-item">
              <summary>
                <span class="faq-question">${html(question)}</span>
                <span class="faq-toggle" aria-hidden="true">+</span>
              </summary>
              <div class="faq-answer">
                <p class="faq-answer-body">${html(answer)}</p>
              </div>
            </details>`,
            )
            .join("\n")}
        </div>
      </section>

      ${currentCode === "en" ? renderBenchmarkMethodRelatedSection("mac-guide") : ""}
    </main>`,
  });
}

function offlineDictationGuideCopy(currentCode = "en") {
  return OFFLINE_DICTATION_GUIDE_COPY[currentCode] || OFFLINE_DICTATION_GUIDE_COPY.en;
}

function renderOfflineGuideSchema(currentCode = "en") {
  const copy = offlineDictationGuideCopy(currentCode);
  return renderDictationGuideSchema({
    code: currentCode,
    url: offlineDictationGuideUrl(currentCode),
    copy,
    lastmod: offlineDictationGuideLastmod(currentCode),
    route: "guides/offline-dictation-on-mac",
    headline: copy.metaTitle,
    about: ["offline dictation", "local dictation", "Mac dictation privacy"],
    legacyFaqSchema: true,
  });
}

// Where each app's price comes from. Apps with a comparison page reuse that page's "Pricing model"
// row (localized through its fact templates), so a price is maintained in one place; the others
// come from the guide's own copy, read on the vendor's page on OFFLINE_GUIDE_PRICES_CHECKED.
const GUIDE_PRICE_SOURCES = {
  "Dictivo Local": { model: "once" },
  VoiceInk: { model: "once", compare: "voiceink-alternative" },
  "Voice Type": { model: "once" },
  Voibe: { model: "both" },
  Superwhisper: { model: "both", compare: "superwhisper-alternative" },
  MacWhisper: { model: "once", compare: "macwhisper-alternative" },
  Aiko: { model: "once" },
  "Apple Dictation": { model: "included", compare: "macos-dictation-alternative" },
  "Wispr Flow": { model: "subscription", compare: "wispr-flow-alternative" },
};

function guidePriceText(app, code) {
  const source = GUIDE_PRICE_SOURCES[app];
  if (!source) throw new Error(`No price source for ${app}`);
  if (!source.compare) {
    const text = offlineDictationGuideCopy(code).prices?.[app];
    if (!text) throw new Error(`No ${code} price copy for ${app}`);
    return text;
  }
  const page = COMPARE_PAGES.find((item) => item.slug === source.compare);
  const row = page.rows.find((item) => item.label === "Pricing model");
  if (code === "en") return row.competitor;
  return code === HANT ? toHant(localizedCompetitorFact(page, row, "zh")) : localizedCompetitorFact(page, row, code);
}

function guidePriceCell(app, code) {
  const { model } = GUIDE_PRICE_SOURCES[app] || {};
  const text = html(guidePriceText(app, code));
  return model === "included" ? text : `<strong>${html(offlineDictationGuideCopy(code).purchaseModels[model])}</strong><br />${text}`;
}

// A "Checked on" table cell: the date a row's facts were read, as a <time>.
function checkedCell(isoDate, code = "en") {
  return { html: `<time datetime="${attr(isoDate)}">${html(formatLocalizedDate(isoDate, code))}</time>` };
}

function renderOfflineGuideTable(copy, code) {
  const priced = Boolean(copy.priceHeaders);
  const headers = priced ? [...copy.headers, ...copy.priceHeaders] : copy.headers;
  return `<div class="compare-table-wrap">
            <table class="compare-table">
              <caption>${html(copy.tableCaption)}</caption>
              <thead>
                <tr>
                  ${headers.map((item) => `<th scope="col">${html(item)}</th>`).join("\n                  ")}
                </tr>
              </thead>
              <tbody>
${copy.rows
  .map(
    ([app, localAudio, caveat, bestFit]) => `                <tr>
                  <th scope="row">${html(app)}</th>
                  <td>${html(localAudio)}</td>
                  <td>${html(caveat)}</td>
                  <td>${html(bestFit)}</td>${priced ? `
                  <td>${guidePriceCell(app, code)}</td>
                  <td>${checkedCell(copy.rowChecked?.[app] ?? OFFLINE_GUIDE_PRICES_CHECKED, code).html}</td>` : ""}
                </tr>`,
  )
  .join("\n")}
              </tbody>
            </table>
          </div>`;
}

// The English offline guide's fact table (answer-page shape): a price from GUIDE_PRICE_SOURCES,
// or the hand-written vendor price for an app without one (Handy), and each row's check date.
function offlineGuideEnFactRows(copy) {
  return copy.rows.map((row) => {
    const [app] = row;
    const price = copy.handPrices[app] ? html(copy.handPrices[app]) : guidePriceCell(app, "en");
    return [...row, { html: price }, checkedCell(copy.rowChecked[app])];
  });
}

// An item is a string, or { html } for markup escaped by hand (as table cells allow).
function renderDocItem(item) {
  return typeof item === "object" ? item.html : html(item);
}

function renderDocBullets(items) {
  if (!items?.length) return "";
  return `<ul>
${items.map((item) => `            <li>${renderDocItem(item)}</li>`).join("\n")}
          </ul>`;
}

function renderDocSteps(items) {
  if (!items?.length) return "";
  return `<ol>
${items.map((item) => `            <li>${renderDocItem(item)}</li>`).join("\n")}
          </ol>`;
}

function renderOfflineGuideSection(section, index) {
  const id = `offline-guide-section-${index + 1}`;
  return `<section class="doc-section" id="${attr(id)}" aria-labelledby="${attr(`${id}-title`)}">
        <h2 id="${attr(`${id}-title`)}">${html(section.title)}</h2>
        ${(section.paragraphs || []).map((paragraph) => `<p>${html(paragraph)}</p>`).join("\n        ")}
        ${renderDocBullets(section.bullets)}
        ${section.link ? `<p><a href="${attr(section.link.href)}">${html(section.link.label)}</a></p>` : ""}
      </section>`;
}

// "What is Dictivo?" right after a guide's answer (data/guide-intro.mjs): the disclosure, the
// pricing link and the downloads (`<source>_mac`, and `<source>_windows` while Windows downloads
// are public). Nothing for a language without copy or a guide without a source. It carries no
// data-guide-trial: the trial panel further down stays the page's one trial panel.
function renderGuideIntro(code, idPrefix, source) {
  const c = GUIDE_INTRO_COPY[code];
  if (!c || !source) return "";
  const t = HOME_COPY[code];
  const mac = `${source}_mac`;
  const windows = `${source}_windows`;
  const id = `${idPrefix}-about`;
  return `<section class="doc-section" data-guide-intro aria-labelledby="${attr(id)}">
        <h2 id="${attr(id)}">${html(c.title)}</h2>
        <p>${html(c.body)} <a href="${attr(pricingHref(code))}">${html(c.pricingLink)}</a></p>
        <div class="compare-intro-actions" data-platform-downloads>
          <a class="button button-light download-link" href="${attr(downloadUrl("macos", mac))}"${downloadData("macos", mac)}>${html(t.hero.download)}</a>${hasWindowsRelease ? `
          <a class="button button-outline download-link" href="${attr(downloadUrl("windows", windows))}"${downloadData("windows", windows)}>${html(windowsDownloadCopy(code).exeButton)}</a>` : ""}
        </div>
        <p class="compare-trial">${html(HOME_CONVERSION_COPY[code].trial)}</p>
      </section>`;
}

// Keep a platform-specific trial action beside the decision table, without new tracking.
// platform "both" (a page about Mac and Windows) offers the Mac download and, while Windows
// downloads are public, the Windows one: `<source>_mac` / `<source>_windows`. site.js moves the
// Windows button first for Windows visitors (data-platform-downloads).
function renderGuideTrial(code, platform, source) {
  if (platform === "both") return renderGuideTrialBoth(code, source);
  if (platform === "windows" && !hasWindowsRelease) return "";
  const c = COMPARE_HUB_GUIDANCE[code];
  const t = HOME_COPY[code];
  const button = platform === "windows" ? windowsDownloadCopy(code).exeButton : t.hero.download;
  return `<section class="doc-section guide-trial" data-guide-trial aria-labelledby="guide-trial-title">
        <h2 id="guide-trial-title">${html(c.title)}</h2>
        <p>${html(c.body)}</p>
        <div class="compare-intro-actions">
          <a class="button button-light download-link" href="${attr(downloadUrl(platform, source))}"${downloadData(platform, source)}>${html(button)}</a>
          <a class="button button-outline" href="${attr(pricingHref(code))}">${html(c.pricing)}</a>
        </div>
        ${renderFirstDictationLink(code)}
        ${platform === "windows" ? `<p class="guide-trial-note">Windows x64. The installer is not yet code-signed; verify the download source before deciding whether to proceed.</p>` : ""}
      </section>`;
}

function renderGuideTrialBoth(code, source) {
  const c = COMPARE_HUB_GUIDANCE[code];
  const t = HOME_COPY[code];
  const mac = `${source}_mac`;
  const windows = `${source}_windows`;
  return `<section class="doc-section guide-trial" data-guide-trial aria-labelledby="guide-trial-title">
        <h2 id="guide-trial-title">${html(c.title)}</h2>
        <p>${html(c.body)}</p>
        <div class="compare-intro-actions" data-platform-downloads>
          <a class="button button-light download-link" href="${attr(downloadUrl("macos", mac))}"${downloadData("macos", mac)}>${html(t.hero.download)}</a>${hasWindowsRelease ? `
          <a class="button button-outline download-link" href="${attr(downloadUrl("windows", windows))}"${downloadData("windows", windows)}>${html(windowsDownloadCopy(code).exeButton)}</a>` : ""}
          <a class="button button-outline" href="${attr(pricingHref(code))}">${html(c.pricing)}</a>
        </div>
        ${renderFirstDictationLink(code)}
        ${hasWindowsRelease ? `<p class="guide-trial-note">Windows x64. The installer is not yet code-signed; verify the download source before deciding whether to proceed.</p>` : ""}
      </section>`;
}

function renderOfflineDictationGuidePage(currentCode = "en") {
  const locale = localeByCode(currentCode);
  const t = HOME_COPY[currentCode];
  const copy = offlineDictationGuideCopy(currentCode);
  // Only the English guide has the answer-page shape (Batch B1); the translations keep theirs.
  if (copy.intentRows) {
    const enCopy = offlineDictationGuideEnCopy({ windows: hasWindowsRelease });
    const rows = offlineGuideEnFactRows(enCopy);
    return renderAnswerGuidePage({
      code: currentCode,
      path: offlineDictationGuidePath(currentCode),
      url: offlineDictationGuideUrl(currentCode),
      copy: enCopy,
      lastmod: offlineDictationGuideLastmod(currentCode),
      route: "guides/offline-dictation-on-mac",
      idPrefix: "offline-guide",
      mainId: "offline-dictation-guide",
      about: ["offline dictation", "local dictation", "Mac dictation privacy"],
      references: OFFLINE_DICTATION_GUIDE_EN_REFERENCES,
      introSource: "offline_guide_intro",
      trialPlatform: "macos",
      trialSource: "offline_guide_mac",
      factTable: { title: enCopy.tableCaption, caption: enCopy.tableCaption, headers: [...enCopy.headers, ...enCopy.priceHeaders], rows },
      itemList: { name: "Mac dictation apps by whether speech stays on the Mac", rows: rows.map((row) => [row[0], row[3]]) },
      headTags: offlineDictationGuideHreflangTags(currentCode),
      hrefForLocale: (item) => offlineDictationGuidePath(item.code),
    });
  }
  return renderLayout({
    lang: locale.htmlLang,
    title: copy.metaTitle,
    description: copy.metaDescription,
    head: [
      socialMeta({ title: copy.metaTitle, description: copy.metaDescription, url: offlineDictationGuideUrl(currentCode), htmlLang: locale.htmlLang, type: "article" }),
      offlineDictationGuideHreflangTags(currentCode),
      assetTags(),
      renderOfflineGuideSchema(currentCode),
    ],
    skip: { href: "#offline-dictation-guide", label: copy.navLabel },
    header: renderHeader(currentCode, t, { hrefForLocale: (item) => offlineDictationGuidePath(item.code) }),
    footer: renderFooterOnly(currentCode),
    main: `<main class="doc-page offline-guide-page" id="offline-dictation-guide">
      <h1>${html(copy.title)}</h1>
      <p class="doc-lede">${html(copy.lede)}</p>
      <p class="doc-meta">${html(trustUiCopy(currentCode).lastUpdated)} <time datetime="${attr(offlineDictationGuideLastmod(currentCode))}">${html(formatLocalizedDate(offlineDictationGuideLastmod(currentCode), currentCode))}</time></p>

      <section class="doc-section" aria-labelledby="offline-guide-answer">
        <h2 id="offline-guide-answer">${html(copy.answerTitle)}</h2>
        <p>${html(copy.answer)}</p>
      </section>

      ${GUIDE_INTRO_COPY[currentCode] ? `${renderGuideIntro(currentCode, "offline-guide", "offline_guide_intro")}\n\n      ` : ""}${renderFirstDictationLink(currentCode)}
      ${currentCode === "ja" ? `<nav aria-label="このガイドの目次"><p><a href="#offline-guide-section-1-title">標準機能の設定</a> · <a href="#offline-guide-section-4-title">Dictivoで試す</a> · <a href="#offline-guide-section-5-title">Dictivoで入力できないとき</a> · <a href="#offline-guide-table">アプリ比較</a></p></nav>` : ""}

      <section class="doc-section" aria-labelledby="offline-guide-table">
        <h2 id="offline-guide-table">${html(copy.tableCaption)}</h2>
        ${renderOfflineGuideTable(copy, currentCode)}
      </section>

      ${renderGuideTrial(currentCode, "macos", "offline_guide_mac")}

      ${copy.sections.map(renderOfflineGuideSection).join("\n\n      ")}

      ${renderGuideFaq("offline-guide", copy.faqTitle, copy.faqs)}

      ${currentCode === "en" ? renderBenchmarkMethodRelatedSection("offline-guide") : ""}

      ${renderGuideReferences("offline-guide", copy.referenceTitle, offlineDictationGuideReferences(currentCode))}
    </main>`,
  });
}

function firstDictationPath(code) {
  return `${code === "en" ? "" : `/${code}`}/guides/first-local-dictation/`;
}

function renderNativeExample(code = "en") {
  const ja = code === "ja";
  return `<section class="doc-section native-example" aria-labelledby="native-example-title">
    <h2 id="native-example-title">${ja ? "実際のLocalの出力例" : "An actual Local result"}</h2>
    <p>${html(NATIVE_DEMO.summary[code] || NATIVE_DEMO.summary.en)}</p>
    <figure><a href="${NATIVE_DEMO.poster}"><img src="${NATIVE_DEMO.poster}" width="1161" height="768" alt="${ja ? "Dictivo Localで英語のテスト文が表示された実際の画面" : "Actual Dictivo Local output of the English test sentence"}" /></a>
    <figcaption>Dictivo 0.3.46 · macOS 26.3.1 · Apple M4 Pro / 48 GB · Large v3 · Balanced / Metal</figcaption></figure>
    <p lang="en">“Please move our meeting to Thursday and send me the updated agenda.”</p>
    <p>${ja ? "アプリ内の開始・停止ボタンを使用しました。この例は他のアプリへの自動貼り付けや、日本語の認識精度を示すものではありません。" : "The app’s Start and Stop buttons were used. This example does not demonstrate automatic paste into another app or establish accuracy for other voices or languages."}</p>
    <p><a href="${NATIVE_DEMO.video}">${ja ? "20秒の手順映像（英語）" : "20-second walkthrough"}</a> · <a href="${NATIVE_DEMO.poster}" download>${ja ? "実際の画面をダウンロード" : "Download the actual screenshot"}</a> · <a href="${NATIVE_DEMO.notes}">${ja ? "テスト条件と制限（英語）" : "Test conditions and limitations"}</a></p>
  </section>`;
}

function renderFirstDictationLink(code) {
  const copy = FIRST_DICTATION_COPY[code];
  return copy ? `<p class="first-dictation-link"><a href="${firstDictationPath(code)}">${html(copy.link)}</a></p>` : "";
}

function renderFirstDictationPage(code) {
  const c = FIRST_DICTATION_COPY[code];
  const locale = localeByCode(code);
  const t = HOME_COPY[code];
  const url = `${BASE_URL}${firstDictationPath(code)}`;
  const alternates = Object.keys(FIRST_DICTATION_COPY).map(alt => `<link rel="alternate" hreflang="${localeByCode(alt).htmlLang}" href="${BASE_URL}${firstDictationPath(alt)}" />`).join("\n");
  const schema = {
    "@context": "https://schema.org", "@type": "WebPage", name: c.metaTitle,
    description: c.metaDescription, url, inLanguage: locale.htmlLang,
    ...publicationDates("guides/first-local-dictation", code, firstDictationLastmod(code)),
    isPartOf: { "@type": "WebSite", name: "Dictivo", url: `${BASE_URL}/` },
  };
  return renderLayout({
    lang: locale.htmlLang,
    title: c.metaTitle,
    description: c.metaDescription,
    head: [
      socialMeta({ title: c.metaTitle, description: c.metaDescription, url, htmlLang: locale.htmlLang, type: "article" }),
      alternates,
      `<link rel="alternate" hreflang="x-default" href="${BASE_URL}${firstDictationPath("en")}" />`,
      `<link rel="canonical" href="${url}" />`,
      assetTags(),
      `<script type="application/ld+json">${JSON.stringify(schema)}</script>`,
    ],
    skip: { href: "#practice", label: c.jump },
    header: renderHeader(code, t, { hrefForLocale: item => FIRST_DICTATION_COPY[item.code] ? firstDictationPath(item.code) : localePath(item.code) }),
    footer: renderFooterOnly(code),
    finalNewline: false,
    main: `<main class="doc-page first-dictation-page">
      <h1>${html(c.title)}</h1>
      <p class="doc-lede">${html(c.lede)}</p>
      <div class="compare-intro-actions" data-platform-downloads>
        <a class="button button-light download-link" href="${attr(downloadUrl("macos", "first_dictation_mac"))}"${downloadData("macos", "first_dictation_mac")}>${html(t.hero.download)}</a>
        ${hasWindowsRelease ? `<a class="button button-outline download-link" href="${attr(downloadUrl("windows", "first_dictation_windows"))}"${downloadData("windows", "first_dictation_windows")}>${html(windowsDownloadCopy(code).exeButton)}</a>` : ""}
      </div>
      <p class="compare-trial">${html(HOME_CONVERSION_COPY[code].trial)}</p>
      <p><a href="#practice">${html(c.jump)}</a></p>
      <section class="doc-section" aria-labelledby="setup-title">
        <h2 id="setup-title">${html(c.setupTitle)}</h2>
        <ol class="first-dictation-steps">${c.steps.map(([title, body]) => `<li><h3>${html(title)}</h3><p>${html(body)}</p></li>`).join("\n")}</ol>
      </section>
      <section class="doc-section practice-panel" id="practice" data-dictation-practice aria-labelledby="practice-title">
        <h2 id="practice-title">${html(c.practiceTitle)}</h2>
        <p>${html(c.practiceIntro)}</p>
        <p class="doc-meta">${html(c.sampleLabel)}</p>
        <div class="practice-samples">${c.samples.map(([label, text], i) => `<button type="button" class="button button-outline" data-practice-sample="sample-${i}" aria-pressed="${i === 0}" aria-controls="sample-${i}">${html(label)}</button>`).join("\n")}</div>
        ${c.samples.map(([, text], i) => `<blockquote class="practice-example" id="sample-${i}"${i ? " hidden" : ""}>${html(text)}</blockquote>`).join("\n")}
        <label for="practice-text">${html(c.fieldLabel)}</label>
        <textarea id="practice-text" data-practice-text rows="6" autocomplete="off" spellcheck="false" aria-describedby="practice-privacy" placeholder="${attr(c.placeholder)}"></textarea>
        <p class="practice-privacy" id="practice-privacy">${html(c.privateNote)}</p>
        <button type="button" class="button button-outline" data-practice-clear>${html(c.clear)}</button>
        <p class="practice-status" role="status" aria-live="polite" data-practice-status data-cleared-message="${attr(c.cleared)}"></p>
      </section>
      <section class="doc-section" aria-labelledby="review-title"><h2 id="review-title">${html(c.successTitle)}</h2><p>${html(c.success)}</p></section>
      ${code === "en" || code === "ja" ? renderNativeExample(code) : ""}
      <section class="doc-section" aria-labelledby="fixes-title">
        <h2 id="fixes-title">${html(c.troubleTitle)}</h2>
        <div class="faq-grid">${c.fixes.map(([title, body]) => `<details class="faq-item"><summary><span class="faq-question">${html(title)}</span><span class="faq-toggle" aria-hidden="true">+</span></summary><div class="faq-answer"><p class="faq-answer-body">${html(body)}</p></div></details>`).join("\n")}</div>
      </section>
      <section class="doc-section" aria-labelledby="next-title">
        <h2 id="next-title">${html(c.nextTitle)}</h2><p>${html(c.next)}</p>
        <ul><li><a href="${pricingHref(code)}">${html(c.pricing)}</a></li><li><a href="${macGuidePath(code)}">${html(c.models)}</a></li><li><a href="${offlineDictationGuidePath(code)}">${html(c.offline)}</a></li></ul>
      </section>
    </main>`,
  });
}

function renderBenchmarkMethodSchema() {
  const copy = BENCHMARK_METHOD_GUIDE_COPY;
  return renderDictationGuideSchema({
    code: "en",
    url: benchmarkMethodGuideUrl(),
    copy,
    lastmod: BENCHMARK_METHOD_GUIDE_LASTMOD,
    route: "guides/mac-dictation-benchmark-method",
    headline: copy.metaTitle,
    about: ["local dictation", "Mac dictation", "speech-to-text benchmarks", "real-time factor"],
    legacyFaqSchema: true,
  });
}

function renderBenchmarkMethodTable(caption, headers, rows) {
  return `<div class="compare-table-wrap">
            <table class="compare-table">
              <caption>${html(caption)}</caption>
              <thead>
                <tr>
                  ${headers.map((item) => `<th scope="col">${html(item)}</th>`).join("\n                  ")}
                </tr>
              </thead>
              <tbody>
${rows
  .map(
    (row) => `                <tr>
                  ${row.map((cell, index) => (index === 0 ? `<th scope="row">${html(cell)}</th>` : `<td>${typeof cell === "object" ? cell.html : html(cell)}</td>`)).join("\n                  ")}
                </tr>`,
  )
  .join("\n")}
              </tbody>
            </table>
          </div>`;
}

// A numbered section of a hand-built guide. Ids are `<idPrefix>-section-<n>`.
function renderGuideSection(idPrefix) {
  return (section, index) => {
    const id = `${idPrefix}-section-${index + 1}`;
    return `<section class="doc-section" id="${attr(id)}" aria-labelledby="${attr(`${id}-title`)}">
        <h2 id="${attr(`${id}-title`)}">${html(section.title)}</h2>
        ${(section.paragraphs || []).map((paragraph) => `<p>${html(paragraph)}</p>`).join("\n        ")}
        ${renderDocBullets(section.bullets)}${renderDocSteps(section.steps)}${section.link ? `\n        <p><a href="${attr(section.link.href)}">${html(section.link.label)}</a></p>` : ""}
      </section>`;
  };
}

function renderBenchmarkMethodRelatedSection(sourceId = "benchmark-method") {
  return `<section class="doc-section" id="${attr(`${sourceId}-benchmark-method`)}" aria-labelledby="${attr(`${sourceId}-benchmark-method-title`)}">
        <h2 id="${attr(`${sourceId}-benchmark-method-title`)}">How Dictivo decides local model fit</h2>
        <p>Dictivo's Mac model recommendations are backed by a local calibration method that measures real-time factor. Since Dictivo 0.3.62, the app times the downloaded model on the device and steps down to a smaller model when it is too slow.</p>
        <p><a href="${attr(benchmarkMethodGuidePath())}">Read the Mac dictation benchmark method</a> or <a href="${attr(benchmarkMethodGuidePath())}#human-speech-example">hear the 25-second human-speech sample and inspect its actual output</a>.</p>
      </section>`;
}

function renderLocalSpeechEvidence() {
  const c = LOCAL_SPEECH_EVIDENCE;
  const evidenceText = (name) => readFileSync(resolve(root, c.root.slice(1), name), "utf8").replace(/\s+/g, " ").trim();
  return `<section class="doc-section" id="human-speech-example" aria-labelledby="human-speech-title">
        <p class="doc-meta">Human speech · Measured ${html(c.lastmod)}</p>
        <h2 id="human-speech-title">${html(c.title)}</h2>
        <p>${html(c.description)}</p>
        <audio class="evidence-audio" controls preload="none" aria-label="Human-read English benchmark input, five recordings joined">
          <source src="${c.root}/sample.wav" type="audio/wav" />
          <a href="${c.root}/sample.wav">Download the input audio</a>
        </audio>
        <p>${html(c.environment)}</p>
        ${renderBenchmarkMethodTable(c.caption, c.headers, c.rows)}
        <p>${html(c.result)}</p>
        <h3>Actual output from both local models</h3>
        <blockquote class="evidence-transcript"><p>${html(evidenceText("small-output.txt"))}</p></blockquote>
        <details><summary>Compare with the reference text</summary><p>${html(evidenceText("reference.txt"))}</p></details>
        <p><a href="${c.root}/reference.txt">Read the reference</a> · <a href="${c.root}/small-output.txt">Small output</a> · <a href="${c.root}/turbo-output.txt">Turbo Q5 output</a></p>
        <p>${html(c.scope)}</p>
        <p><a href="${c.root}/evidence.zip" download>Download input, every run, hashes and reproduction steps (2.5 MB ZIP)</a> · <a href="${c.root}/results.json">Machine-readable results</a></p>
        <p>Source: Junichi Yamagishi, Christophe Veaux and Kirsten MacDonald (2019), <a href="https://doi.org/10.7488/ds/2645">CSTR VCTK Corpus v0.92</a>, University of Edinburgh. Recordings p225_001–005, resampled and joined as described above. <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. No endorsement by the speaker, authors or university is implied.</p>
      </section>
      <section class="doc-section" id="network-denial" aria-labelledby="network-denial-title">
        <h2 id="network-denial-title">${html(c.networkTitle)}</h2>
        <p>${html(c.networkResult)}</p>
        <p>${html(c.networkScope)}</p>
        <p><a href="${c.root}/network-denial.json">Read the control and model results</a> · <a href="${c.root}/deny-network.sb">Sandbox profile</a> · <a href="/privacy/local-dictation-network-test/">Full-app network test procedure</a></p>
      </section>`;
}

function renderBenchmarkMethodGuidePage() {
  const copy = BENCHMARK_METHOD_GUIDE_COPY;
  const t = HOME_COPY.en;
  const canonical = benchmarkMethodGuideUrl();
  return renderLayout({
    lang: "en",
    title: copy.metaTitle,
    description: copy.metaDescription,
    head: [
      socialMeta({ title: copy.metaTitle, description: copy.metaDescription, url: canonical, htmlLang: "en", type: "article" }),
      benchmarkMethodGuideHreflangTags(),
      assetTags(),
      renderBenchmarkMethodSchema(),
    ],
    skip: { href: "#benchmark-method-guide", label: copy.navLabel },
    header: renderHeader("en", t, { hrefForLocale: (item) => (item.code === "en" ? benchmarkMethodGuidePath() : localePath(item.code)) }),
    footer: renderFooterOnly("en"),
    main: `<main class="doc-page offline-guide-page" id="benchmark-method-guide">
      <h1>${html(copy.title)}</h1>
      <p class="doc-lede">${html(copy.lede)}</p>
      <p class="doc-meta">${html(trustUiCopy("en").lastUpdated)} <time datetime="${attr(BENCHMARK_METHOD_GUIDE_LASTMOD)}">${html(formatLocalizedDate(BENCHMARK_METHOD_GUIDE_LASTMOD, "en"))}</time></p>
      ${renderFirstDictationLink("en")}

      <section class="doc-section" aria-labelledby="benchmark-method-answer">
        <h2 id="benchmark-method-answer">${html(copy.answerTitle)}</h2>
        <p>${html(copy.answer)}</p>
      </section>

      ${renderLocalSpeechEvidence()}

      <section class="doc-section" aria-labelledby="benchmark-method-summary">
        <h2 id="benchmark-method-summary">${html(copy.summaryTitle)}</h2>
        ${renderBenchmarkMethodTable(copy.summaryTitle, ["Signal", "How Dictivo uses it"], copy.summaryRows)}
      </section>

      <section class="doc-section" aria-labelledby="benchmark-method-steps">
        <h2 id="benchmark-method-steps">${html(copy.stepsTitle)}</h2>
        <ol>
${copy.steps.map((step) => `          <li>${html(step)}</li>`).join("\n")}
        </ol>
      </section>

      <section class="doc-section" id="measured-results" aria-labelledby="benchmark-measured-title">
        <h2 id="benchmark-measured-title">${html(copy.measured.title)}</h2>
        ${copy.measured.paragraphs.map((paragraph) => `<p>${html(paragraph)}</p>`).join("\n        ")}
        ${renderBenchmarkMethodTable(copy.measured.caption, copy.measured.headers, copy.measured.rows)}
        ${renderDocBullets(copy.measured.bullets)}
        <p>${html(copy.measured.submitNote)}</p>
      </section>

      <section class="doc-section" aria-labelledby="benchmark-method-tiers">
        <h2 id="benchmark-method-tiers">${html(copy.tierTitle)}</h2>
        ${renderBenchmarkMethodTable(copy.tierCaption, copy.tierHeaders, copy.tierRows)}
      </section>

      <section class="doc-section" aria-labelledby="benchmark-method-models">
        <h2 id="benchmark-method-models">${html(copy.modelTitle)}</h2>
        ${renderBenchmarkMethodTable(copy.modelCaption, copy.modelHeaders, copy.modelRows)}
      </section>

      ${copy.sections.map(renderGuideSection("benchmark-method")).join("\n\n      ")}

      ${renderGuideFaq("benchmark-method", copy.faqTitle, copy.faqs)}

      ${renderGuideReferences("benchmark-method", copy.referencesTitle, BENCHMARK_METHOD_GUIDE_REFERENCES)}
    </main>`,
  });
}

// The fact table's price and "Checked on" cells: a price from GUIDE_PRICE_SOURCES, or the
// hand-written vendor price for an app without one (Handy, Spokenly). The English and Japanese
// guides share it.
function speechToTextMacFactTable(copy, code = "en") {
  return {
    title: copy.appTitle,
    caption: copy.appCaption,
    headers: copy.appHeaders,
    rows: copy.appRows.map((row) => {
      const [option] = row;
      const price = copy.handPrices[option] ? html(copy.handPrices[option]) : guidePriceCell(option, code);
      return [...row, { html: price }, checkedCell(copy.rowChecked[option], code)];
    }),
  };
}

// The related-pages table of the answer guides and the Windows guide. A translated guide passes
// its own column headers.
function renderGuideRelated(copy, idPrefix) {
  const id = `${idPrefix}-related`;
  const [pageHeader, useHeader, urlHeader] = copy.relatedHeaders ?? ["Page", "Use it for", "URL"];
  return `<section class="doc-section" aria-labelledby="${attr(id)}">
        <h2 id="${attr(id)}">${html(copy.relatedTitle)}</h2>
        <div class="compare-table-wrap">
          <table class="compare-table">
            <caption>${html(copy.relatedTitle)}</caption>
            <thead>
              <tr>
                <th scope="col">${html(pageHeader)}</th>
                <th scope="col">${html(useHeader)}</th>
                <th scope="col">${html(urlHeader)}</th>
              </tr>
            </thead>
            <tbody>
${copy.relatedRows
  .map(
    ([label, description, url]) => `              <tr>
                <th scope="row"><a href="${attr(url)}">${html(label)}</a></th>
                <td>${html(description)}</td>
                <td>${html(url.replace(BASE_URL, ""))}</td>
              </tr>`,
  )
  .join("\n")}
            </tbody>
          </table>
        </div>
      </section>`;
}

function renderSpeechToTextMacGuidePage() {
  const copy = speechToTextMacGuideCopyForRender();
  const factTable = speechToTextMacFactTable(copy);
  return renderAnswerGuidePage({
    path: speechToTextMacGuidePath(),
    url: speechToTextMacGuideUrl(),
    copy,
    lastmod: SPEECH_TO_TEXT_MAC_GUIDE_LASTMOD,
    route: "guides/best-speech-to-text-apps-for-mac",
    idPrefix: "speech-to-text-mac",
    mainId: "speech-to-text-mac-guide",
    about: ["speech to text Mac", "dictation app for Mac", "voice to text app", "offline dictation"],
    references: SPEECH_TO_TEXT_MAC_GUIDE_REFERENCES,
    introSource: "speech_guide_intro",
    trialPlatform: "macos",
    trialSource: "speech_guide_mac",
    factTable,
    itemList: { name: "Mac speech-to-text apps by workflow", rows: factTable.rows.map((row) => [row[0], row[3]]) },
    headTags: translatedGuideHeadTags(SPEECH_TO_TEXT_MAC_GUIDE_PATHS, "en"),
    hrefForLocale: speechGuideHrefForLocale,
  });
}

// The no-subscription guide: hand-written cells (Dictivo's price from guideLocalPrice) plus a
// "Checked" cell per row. The ItemList description is the "How you pay" cell.
function renderNoSubscriptionGuidePage() {
  const copy = noSubscriptionGuideCopyForRender();
  const factTable = {
    title: copy.factTitle,
    caption: copy.factCaption,
    headers: copy.factHeaders,
    rows: copy.factRows.map((row) => [...row, checkedCell(copy.rowChecked[row[0]])]),
  };
  return renderAnswerGuidePage({
    path: noSubscriptionGuidePath(),
    url: noSubscriptionGuideUrl(),
    copy,
    lastmod: NO_SUBSCRIPTION_GUIDE_LASTMOD,
    route: "guides/mac-dictation-app-no-subscription",
    idPrefix: "no-subscription",
    mainId: "no-subscription-guide",
    about: ["Mac dictation app no subscription", "one-time purchase dictation Mac", "lifetime license dictation", "buy once dictation app"],
    references: NO_SUBSCRIPTION_GUIDE_REFERENCES,
    introSource: "no_subscription_guide_intro",
    trialPlatform: "macos",
    trialSource: "no_subscription_guide_mac",
    factTable,
    itemList: { name: "Mac dictation apps with no subscription", rows: factTable.rows.map((row) => [row[0], row[2]]) },
    headTags: translatedGuideHeadTags(NO_SUBSCRIPTION_GUIDE_PATHS, "en"),
    hrefForLocale: noSubscriptionHrefForLocale,
  });
}

// Batch B3: the Japanese twins of the two guides above, built only once their data file says
// ready (the write loop checks the flag). Same renderer, code "ja", the pair's hreflang.
function renderJaSpeechToTextMacGuidePage() {
  const copy = jaSpeechToTextMacGuideCopyForRender();
  const factTable = speechToTextMacFactTable(copy, "ja");
  return renderAnswerGuidePage({
    code: "ja",
    path: speechToTextMacGuidePath("ja"),
    url: speechToTextMacGuideUrl("ja"),
    copy,
    lastmod: JA_SPEECH_TO_TEXT_MAC_GUIDE_LASTMOD,
    route: "guides/best-speech-to-text-apps-for-mac",
    idPrefix: "ja-speech-to-text-mac",
    mainId: "ja-speech-to-text-mac-guide",
    about: copy.about,
    references: JA_SPEECH_TO_TEXT_MAC_GUIDE_REFERENCES,
    introSource: "ja_speech_guide_intro",
    trialPlatform: "macos",
    trialSource: "ja_speech_guide_mac",
    factTable,
    itemList: { name: copy.itemListName, rows: factTable.rows.map((row) => [row[0], row[3]]) },
    headTags: translatedGuideHeadTags(SPEECH_TO_TEXT_MAC_GUIDE_PATHS, "ja"),
    hrefForLocale: speechGuideHrefForLocale,
  });
}

function renderJaNoSubscriptionGuidePage() {
  return renderTranslatedNoSubscriptionGuidePage("ja", jaNoSubscriptionGuideCopyForRender(), JA_NO_SUBSCRIPTION_GUIDE_LASTMOD, JA_NO_SUBSCRIPTION_GUIDE_REFERENCES);
}

function renderDeNoSubscriptionGuidePage() {
  return renderTranslatedNoSubscriptionGuidePage("de", deNoSubscriptionGuideCopyForRender(), DE_NO_SUBSCRIPTION_GUIDE_LASTMOD, DE_NO_SUBSCRIPTION_GUIDE_REFERENCES);
}

function renderTranslatedNoSubscriptionGuidePage(code, copy, lastmod, references) {
  const factTable = {
    title: copy.factTitle,
    caption: copy.factCaption,
    headers: copy.factHeaders,
    rows: copy.factRows.map((row) => [...row, checkedCell(copy.rowChecked[row[0]], code)]),
  };
  return renderAnswerGuidePage({
    code,
    path: noSubscriptionGuidePath(code),
    url: noSubscriptionGuideUrl(code),
    copy,
    lastmod,
    route: "guides/mac-dictation-app-no-subscription",
    idPrefix: `${code}-no-subscription`,
    mainId: `${code}-no-subscription-guide`,
    about: copy.about,
    references,
    introSource: `${code}_no_subscription_guide_intro`,
    trialPlatform: "macos",
    trialSource: `${code}_no_subscription_guide_mac`,
    factTable,
    itemList: { name: copy.itemListName, rows: factTable.rows.map((row) => [row[0], row[2]]) },
    headTags: translatedGuideHeadTags(NO_SUBSCRIPTION_GUIDE_PATHS, code),
    hrefForLocale: noSubscriptionHrefForLocale,
  });
}

function renderOfflineDictationWindowsGuideSchema() {
  const copy = OFFLINE_DICTATION_WINDOWS_GUIDE_COPY;
  return renderDictationGuideSchema({
    code: "en",
    url: offlineDictationWindowsGuideUrl(),
    copy,
    lastmod: OFFLINE_DICTATION_WINDOWS_GUIDE_LASTMOD,
    route: "guides/offline-dictation-on-windows",
    headline: copy.metaTitle,
    about: ["offline dictation Windows", "dictation software for Windows", "Windows voice typing", "local speech to text"],
    legacyFaqSchema: true,
    itemList: { name: "Windows dictation tools by where audio is processed", rows: copy.appRows },
  });
}

function renderOfflineDictationWindowsGuidePage() {
  const copy = OFFLINE_DICTATION_WINDOWS_GUIDE_COPY;
  const t = HOME_COPY.en;
  const canonical = offlineDictationWindowsGuideUrl();
  return renderLayout({
    lang: "en",
    title: copy.metaTitle,
    description: copy.metaDescription,
    head: [
      socialMeta({ title: copy.metaTitle, description: copy.metaDescription, url: canonical, htmlLang: "en", type: "article" }),
      offlineDictationWindowsGuideHreflangTags(),
      assetTags(),
      renderOfflineDictationWindowsGuideSchema(),
    ],
    skip: { href: "#offline-dictation-windows-guide", label: copy.navLabel },
    header: renderHeader("en", t, { hrefForLocale: (item) => (item.code === "en" ? offlineDictationWindowsGuidePath() : localePath(item.code)) }),
    footer: renderFooterOnly("en"),
    main: `<main class="doc-page offline-guide-page" id="offline-dictation-windows-guide">
      <h1>${html(copy.title)}</h1>
      <p class="doc-lede">${html(copy.lede)}</p>
      <p class="doc-meta">${html(trustUiCopy("en").lastUpdated)} <time datetime="${attr(OFFLINE_DICTATION_WINDOWS_GUIDE_LASTMOD)}">${html(formatLocalizedDate(OFFLINE_DICTATION_WINDOWS_GUIDE_LASTMOD, "en"))}</time></p>

      <section class="doc-section" aria-labelledby="offline-dictation-windows-answer">
        <h2 id="offline-dictation-windows-answer">${html(copy.answerTitle)}</h2>
        <p>${html(copy.answer)}</p>
      </section>

      <section class="doc-section" aria-labelledby="offline-dictation-windows-intents">
        <h2 id="offline-dictation-windows-intents">${html(copy.intentTitle)}</h2>
        ${renderBenchmarkMethodTable(copy.intentCaption, copy.intentHeaders, copy.intentRows)}
      </section>

      <section class="doc-section" aria-labelledby="offline-dictation-windows-apps">
        <h2 id="offline-dictation-windows-apps">${html(copy.appTitle)}</h2>
        ${renderBenchmarkMethodTable(copy.appCaption, copy.appHeaders, copy.appRows)}
      </section>

      ${renderGuideTrial("en", "windows", "offline_guide_windows")}

      ${copy.sections.map(renderGuideSection("offline-dictation-windows")).join("\n\n      ")}

      ${renderGuideFaq("offline-dictation-windows", copy.faqTitle, copy.faqs)}

      ${renderGuideRelated(copy, "offline-dictation-windows")}

      ${renderGuideReferences("offline-dictation-windows", copy.referencesTitle, OFFLINE_DICTATION_WINDOWS_GUIDE_REFERENCES)}
    </main>`,
  });
}

// The Batch B1 answer-page shape, modelled on the Windows offline guide (which keeps its own
// renderer): the query as H1, a dated short answer, the "What is Dictivo?" block, the ways people
// ask, a fact table with a "Checked on" cell per row, a method note signed by the Dictivo team,
// then the trial panel, sections, FAQ, related pages and references. The FAQPage and ItemList
// nodes repeat visible text: the FAQ and, per row, the row header and its "When to choose it" cell.
// factTable rows hold strings or { html } cells; cell 0 is the row header. headTags and
// hrefForLocale default to an English-only page; a translated guide passes its own.
function renderAnswerGuidePage({
  code = "en", path, url, copy, lastmod, route, idPrefix, mainId, about, references,
  introSource, trialPlatform = "macos", trialSource, factTable, itemList,
  headTags = enOnlyHeadTags(url),
  hrefForLocale = (item) => (item.code === code ? path : localePath(item.code)),
}) {
  return renderLayout({
    lang: localeByCode(code).htmlLang,
    title: copy.metaTitle,
    description: copy.metaDescription,
    head: [
      socialMeta({ title: copy.metaTitle, description: copy.metaDescription, url, htmlLang: localeByCode(code).htmlLang, type: "article" }),
      headTags,
      assetTags(),
      renderDictationGuideSchema({ code, url, copy, lastmod, route, headline: copy.metaTitle, about, legacyFaqSchema: true, itemList }),
    ],
    skip: { href: `#${mainId}`, label: copy.navLabel },
    header: renderHeader(code, HOME_COPY[code], { hrefForLocale }),
    footer: renderFooterOnly(code),
    main: `<main class="doc-page offline-guide-page" id="${attr(mainId)}">
      <h1>${html(copy.title)}</h1>
      <p class="doc-lede">${html(copy.lede)}</p>
      <p class="doc-meta">${html(trustUiCopy(code).lastUpdated)} <time datetime="${attr(lastmod)}">${html(formatLocalizedDate(lastmod, code))}</time></p>

      <section class="doc-section" aria-labelledby="${attr(`${idPrefix}-answer`)}">
        <h2 id="${attr(`${idPrefix}-answer`)}">${html(copy.answerTitle)}</h2>
        <p>${html(copy.answer)}</p>
      </section>

      ${renderGuideIntro(code, idPrefix, introSource)}

      <section class="doc-section" aria-labelledby="${attr(`${idPrefix}-intents`)}">
        <h2 id="${attr(`${idPrefix}-intents`)}">${html(copy.intentTitle)}</h2>
        ${renderBenchmarkMethodTable(copy.intentCaption, copy.intentHeaders, copy.intentRows)}
      </section>

      <section class="doc-section" aria-labelledby="${attr(`${idPrefix}-table`)}">
        <h2 id="${attr(`${idPrefix}-table`)}">${html(factTable.title)}</h2>
        ${renderBenchmarkMethodTable(factTable.caption, factTable.headers, factTable.rows)}
      </section>

      <section class="doc-section" aria-labelledby="${attr(`${idPrefix}-method`)}">
        <h2 id="${attr(`${idPrefix}-method`)}">${html(copy.methodTitle)}</h2>
        ${copy.method.map((paragraph) => `<p>${html(paragraph)}</p>`).join("\n        ")}
        <p>${html(copy.methodSignature)}</p>
      </section>

      ${renderGuideTrial(code, trialPlatform, trialSource)}

      ${copy.sections.map(renderGuideSection(idPrefix)).join("\n\n      ")}

      ${renderGuideFaq(idPrefix, copy.faqTitle, copy.faqs)}

      ${renderGuideRelated(copy, idPrefix)}

      ${renderGuideReferences(idPrefix, copy.referencesTitle ?? copy.referenceTitle, references)}
    </main>`,
  });
}

function renderOneTimeLicenseGuidePage() {
  const copy = oneTimeLicenseGuideCopyForRender();
  const factTable = {
    title: copy.factTitle,
    caption: copy.factCaption,
    headers: copy.factHeaders,
    rows: copy.factRows.map((row) => [...row, checkedCell(ONE_TIME_LICENSE_GUIDE_CHECKED)]),
  };
  return renderAnswerGuidePage({
    path: oneTimeLicenseGuidePath(),
    url: oneTimeLicenseGuideUrl(),
    copy,
    lastmod: ONE_TIME_LICENSE_GUIDE_LASTMOD,
    route: "guides/dictation-app-mac-windows-one-time-license",
    idPrefix: "one-time-license",
    mainId: "one-time-license-guide",
    about: ["dictation app Mac and Windows", "one-time license dictation", "cross-platform dictation app", "no subscription"],
    references: ONE_TIME_LICENSE_GUIDE_REFERENCES,
    introSource: "one_time_guide_intro",
    trialPlatform: "both",
    trialSource: "one_time_guide",
    factTable,
    itemList: { name: "Dictation apps for Mac and Windows with a one-time license", rows: factTable.rows.map((row) => [row[0], row[1]]) },
  });
}

// Dictate into Claude Code and Cursor on a Mac: every row is dated by CLAUDE_CODE_GUIDE_CHECKED.
// The ItemList description is the "Speech processed on the Mac?" cell.
function renderClaudeCodeGuidePage() {
  const copy = claudeCodeGuideCopyForRender();
  const factTable = { ...copy.factTable, rows: copy.factTable.rows.map((row) => [...row, checkedCell(copy.checked)]) };
  return renderAnswerGuidePage({
    path: claudeCodeGuidePath(),
    url: claudeCodeGuideUrl(),
    copy,
    lastmod: CLAUDE_CODE_GUIDE_LASTMOD,
    route: "guides/dictate-into-claude-code-and-cursor-on-mac",
    idPrefix: "claude-code",
    mainId: "claude-code-guide",
    about: ["dictate into Claude Code", "Cursor voice input Mac", "voice prompts coding Mac", "terminal dictation Mac"],
    references: CLAUDE_CODE_GUIDE_REFERENCES,
    introSource: "claude_code_guide_intro",
    trialPlatform: "macos",
    trialSource: "claude_code_guide_mac",
    factTable,
    itemList: { name: copy.itemListName, rows: factTable.rows.map((row) => [row[0], row[3]]) },
  });
}

function renderMediaKitSchema() {
  const copy = MEDIA_KIT_COPY;
  const pageUrl = mediaKitUrl();
  const schema = [
    organizationSchema(),
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: copy.metaTitle,
      description: copy.metaDescription,
      url: pageUrl,
      inLanguage: "en",
      dateModified: MEDIA_KIT_LASTMOD,
      isPartOf: {
        "@type": "WebSite",
        name: "Dictivo",
        url: `${BASE_URL}/`,
      },
      about: {
        "@type": "SoftwareApplication",
        name: "Dictivo",
        applicationCategory: "BusinessApplication",
        operatingSystem: hasWindowsRelease ? "macOS, Windows" : "macOS",
        url: `${BASE_URL}/`,
        description: copy.answer,
        publisher: ORGANIZATION_REF,
        offers: [
          { "@type": "Offer", name: "Free Local", price: "0", priceCurrency: "USD" },
          ...localOffers(),
          {
            "@type": "Offer",
            name: "Cloud Fast",
            price: schemaPrice("cloudFast"),
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: schemaPrice("cloudFast"),
              priceCurrency: "USD",
              billingDuration: "P1M",
              valueAddedTaxIncluded: true,
            },
          },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "en",
      mainEntity: copy.faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        homeBreadcrumb("en"),
        { "@type": "ListItem", position: 2, name: copy.navLabel, item: pageUrl },
      ],
    },
  ];
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

function renderMediaKitKeyValueTable(caption, rows) {
  return `<div class="compare-table-wrap">
            <table class="compare-table">
              <caption>${html(caption)}</caption>
              <thead>
                <tr>
                  <th scope="col">Field</th>
                  <th scope="col">Value</th>
                </tr>
              </thead>
              <tbody>
${rows
  .map(
    ([label, value]) => `                <tr>
                  <th scope="row">${html(label)}</th>
                  <td>${html(value)}</td>
                </tr>`,
  )
  .join("\n")}
              </tbody>
            </table>
          </div>`;
}

function renderMediaKitClaimsTable(copy) {
  return `<div class="compare-table-wrap">
            <table class="compare-table">
              <caption>${html(copy.claimsTitle)}</caption>
              <thead>
                <tr>
                  <th scope="col">Use</th>
                  <th scope="col">Recommended wording</th>
                  <th scope="col">Avoid</th>
                  <th scope="col">Risky wording</th>
                </tr>
              </thead>
              <tbody>
${copy.claimRows
  .map(
    ([useLabel, useValue, avoidLabel, avoidValue]) => `                <tr>
                  <th scope="row">${html(useLabel)}</th>
                  <td>${html(useValue)}</td>
                  <th scope="row">${html(avoidLabel)}</th>
                  <td>${html(avoidValue)}</td>
                </tr>`,
  )
  .join("\n")}
              </tbody>
            </table>
          </div>`;
}

function renderMediaKitLinks(copy) {
  return `<div class="compare-table-wrap">
            <table class="compare-table">
              <caption>${html(copy.linksTitle)}</caption>
              <thead>
                <tr>
                  <th scope="col">Source</th>
                  <th scope="col">URL</th>
                </tr>
              </thead>
              <tbody>
${copy.linkRows
  .map(
    ([label, url]) => `                <tr>
                  <th scope="row">${html(label)}</th>
                  <td><a href="${attr(url)}">${html(url)}</a></td>
                </tr>`,
  )
  .join("\n")}
              </tbody>
            </table>
          </div>`;
}

function productFilmSchema() {
  return {
    "@context": "https://schema.org", "@type": "VideoObject", "@id": `${BASE_URL}/demo/#film`,
    name: PRODUCT_FILM.name, description: PRODUCT_FILM.description,
    inLanguage: "en", thumbnailUrl: `${BASE_URL}${PRODUCT_FILM.poster}`,
    uploadDate: PRODUCT_FILM.uploadedAt, duration: PRODUCT_FILM.duration,
    contentUrl: `${BASE_URL}${PRODUCT_FILM.video}`, url: `${BASE_URL}${PRODUCT_FILM.path}`,
    hasPart: FILM_CHAPTERS.map(c => ({ "@type": "Clip", name: c.title, startOffset: c.start, endOffset: c.end, url: `${BASE_URL}/demo/?t=${c.start}` })),
  };
}

// The homepage player waits in a <template> until the visitor presses play (site.js), so its
// poster and captions do not download with the page; <noscript> keeps it for browsers without JS.
function heroFilmPlayer(code) {
  return `
              <video controls preload="none" poster="${PRODUCT_FILM.poster}" playsinline src="${PRODUCT_FILM.video}" width="1920" height="1080" tabindex="0" aria-label="${attr(FILM_COPY[code].play)}">
                ${productFilmTracks(code)}
                <p><a href="${PRODUCT_FILM.video}">${html(FILM_COPY[code].play)}</a></p>
              </video>
            `;
}

function productFilmTracks(code = "en") {
  const selected = code === "zh" ? "zh-CN" : code === HANT ? "zh-Hant" : "en";
  const isDefault = (lang) => (selected === lang ? " default" : "");
  return `<track kind="captions" srclang="en" label="English" src="${PRODUCT_FILM.captions}"${isDefault("en")} />
    <track kind="subtitles" srclang="zh-CN" label="简体中文" src="${PRODUCT_FILM.chinese}"${isDefault("zh-CN")} />
    <track kind="subtitles" srclang="zh-Hant" label="繁體中文" src="${PRODUCT_FILM.chineseTraditional}"${isDefault("zh-Hant")} />`;
}

// Download sizes come from the files, so a new film cannot leave an old size on /demo/.
function filmFileSize(path) {
  return `${(statSync(resolve(root, path.slice(1))).size / 1e6).toFixed(1)} MB`;
}

function renderProductFilmPage() {
  const t = HOME_COPY.en;
  const title = "Watch Dictivo: Your Voice, On Your Device | 68-Second Demo";
  const url = `${BASE_URL}${PRODUCT_FILM.path}`;
  const schema = [productFilmSchema(), { "@context": "https://schema.org", "@type": "WebPage", url, name: title, description: PRODUCT_FILM.description, inLanguage: "en", mainEntity: { "@id": `${BASE_URL}/demo/#film` } }];
  return `<!doctype html><html lang="en"><head>
    <meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${html(title)}</title><meta name="description" content="${attr(PRODUCT_FILM.description)}" />
    <meta name="theme-color" content="#0a1110" /><link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="en" href="${url}" /><link rel="alternate" hreflang="x-default" href="${url}" />
    ${socialMeta({ title, description: PRODUCT_FILM.description, url, imagePath: PRODUCT_FILM.poster, imageWidth: 1600, imageHeight: 900 })}
    ${assetTags()}<script type="application/ld+json">${JSON.stringify(schema)}</script>
  </head><body>
    <a class="skip-link" href="#film">Watch the film</a>
    ${renderHeader("en", t, { hrefForLocale: item => item.code === "en" ? PRODUCT_FILM.path : localePath(item.code) })}
    <main class="doc-page film-page" id="film">
      <h1>Your voice. On your device.</h1>
      <p class="doc-lede">Turn a thought into words. Keep your audio local. Choose Cloud Fast when it suits your work.</p>
      <figure class="hero-film film-watch">
        <video id="product-film" controls playsinline preload="none" poster="${PRODUCT_FILM.poster}" src="${PRODUCT_FILM.video}" width="1920" height="1080" aria-label="Dictivo — Keep your flow, 68-second product film">
          ${productFilmTracks()}<p><a href="${PRODUCT_FILM.video}">Download the film</a></p>
        </video>
        <figcaption>English audio · English and Chinese subtitles · <a href="${PRODUCT_FILM.credits}">${html(FILM_COPY.en.credit)}</a></figcaption>
      </figure>
      <nav class="film-chapters" aria-label="Film chapters">${FILM_CHAPTERS.map(c => `<a href="?t=${c.start}" data-film-time="${c.start}"><span>${Math.floor(c.start / 60)}:${String(c.start % 60).padStart(2, "0")}</span> ${html(c.title)}</a>`).join("")}</nav>
      <div class="compare-intro-actions" data-platform-downloads>
        <a class="button button-light download-link" href="${attr(downloadUrl("macos", "film_mac"))}"${downloadData("macos", "film_mac")}>${html(t.hero.download)}</a>
        ${hasWindowsRelease ? `<a class="button button-outline download-link" href="${attr(downloadUrl("windows", "film_windows"))}"${downloadData("windows", "film_windows")}>Download for Windows</a>` : ""}
      </div>
      <p class="compare-trial">${html(HOME_CONVERSION_COPY.en.trial)}</p>
      <p><a href="/guides/first-local-dictation/">Try your first spoken draft</a> · <a href="${attr(pricingHref("en"))}">See pricing</a></p>
      <section class="doc-section" aria-labelledby="film-story"><h2 id="film-story">In the film</h2>
        ${FILM_CHAPTERS.map(c => `<h3>${html(c.title)}</h3><p>${html(c.description)}</p>`).join("")}
      </section>
      <section class="doc-section" aria-labelledby="film-transcript"><h2 id="film-transcript">Spoken transcript</h2>
        <p>The voice says two lines. Everything else in the film is on-screen text, sound effects and music.</p>
        <ol class="film-transcript"><li><time>0:11</time> Hi Maya, Thursday works for me. Please send the updated agenda before our meeting.</li><li><time>0:50</time> Quick update: the launch moved to Tuesday.</li></ol>
      </section>
      <section class="doc-section" aria-labelledby="film-details"><h2 id="film-details">About this demonstration</h2>
        <p>The app scenes are real screen recordings of Dictivo 0.3.57 on macOS: Mail, Notes, the Dictivo main window and the Companion. Titles, the keycap drawing and the check list are motion graphics; a few cards are still frames from the recordings. The text on screen is the text Dictivo pasted, and the word counts are the app’s own. The Mail scene and the first two Notes scenes used Local. The last Notes scene used Cloud Fast.</p>
        <p>The dictated voice is generated with ElevenLabs text-to-speech. The film contains no recording of a human voice. During recording, the voice files played through the Mac’s speakers, and Dictivo transcribed them from the built-in microphone. Software sent the shortcut presses and the clicks. The music and the sound effects are also generated with ElevenLabs. The key, click and tone sounds are editorial, not the app’s own sounds.</p>
        <p>The film is edited. It is a product film, not a continuous screen recording, a speed test or an accuracy comparison. Nothing plays faster than normal speed. Silent pauses after speech are shortened, and each wait is shown for at most 0.5 s. Real time from the stop to the pasted text: Mail with Local 0.23 s, shown in full; the note with Local 2.73 s; the prompt with Local 3.27 s; the note with Cloud Fast 1.67 s. The last three are each shown as 0.30 s.</p>
        <p>The sender address in Mail is hidden. The Companion was recorded beside the Mail window; the film places its frames from the same moment onto the window. The Local note and prompt scenes in Notes play without the dictated voice. One Notes take is not in the film because the app repeated a clause; it is kept on record.</p>
        <p>The titles name no key. The keycap drawing shows Dictivo’s default shortcut: Cmd+Shift+Space on Mac, Ctrl+Shift+Space on Windows. The recordings show ⌘P, because ⌘P was the shortcut set on the recording Mac. You can change the shortcut in Dictivo.</p>
        <p>Local processes dictation audio on your computer after a model is installed. Cloud Fast uploads the recording you choose for cloud transcription. <a href="/privacy/where-dictation-audio-goes/">See how each mode handles audio</a>.</p>
        <p>Screen recordings, titles and editing: Dictivo team. Voice: ElevenLabs text-to-speech, stock voice. Music: ElevenLabs Music. Sound effects: ElevenLabs sound generation.</p>
        <p><a href="${PRODUCT_FILM.credits}">Full film credits</a> · <a href="/media-kit/#native-example-title">Actual app captures and test conditions</a></p>
      </section>
      <section class="doc-section" aria-labelledby="film-downloads"><h2 id="film-downloads">Download the film</h2>
        <p><a href="${PRODUCT_FILM.video}" download>1080p film · ${filmFileSize(PRODUCT_FILM.video)}</a> · <a href="${PRODUCT_FILM.master}" download>4K film · ${filmFileSize(PRODUCT_FILM.master)}</a> · <a href="${PRODUCT_FILM.captions}" download>English captions</a> · <a href="${PRODUCT_FILM.chinese}" download>Chinese subtitles</a></p>
        <p>When you share the film, link the <a href="${PRODUCT_FILM.credits}">film credits</a>. They say what is recorded, what is generated and how the film was edited.</p>
      </section>
    </main>${renderFooterOnly("en")}</body></html>`;
}

function renderMediaKitPage() {
  const copy = MEDIA_KIT_COPY;
  const t = HOME_COPY.en;
  const canonical = mediaKitUrl();
  return renderLayout({
    lang: "en",
    title: copy.metaTitle,
    description: copy.metaDescription,
    head: [
      socialMeta({ title: copy.metaTitle, description: copy.metaDescription, url: canonical, htmlLang: "en", type: "article" }),
      mediaKitHreflangTags(),
      assetTags(),
      renderMediaKitSchema(),
    ],
    skip: { href: "#media-kit", label: copy.navLabel },
    header: renderHeader("en", t, { hrefForLocale: (item) => (item.code === "en" ? mediaKitPath() : localePath(item.code)) }),
    footer: renderFooterOnly("en"),
    main: `<main class="doc-page offline-guide-page" id="media-kit">
      <h1>${html(copy.title)}</h1>
      <p class="doc-lede">${html(copy.lede)}</p>

      <section class="doc-section" aria-labelledby="media-kit-answer">
        <h2 id="media-kit-answer">${html(copy.answerTitle)}</h2>
        <p>${html(copy.answer)}</p>
      </section>
      <section class="doc-section" aria-labelledby="product-film-title"><h2 id="product-film-title">Product film: Keep your flow</h2><p>68 seconds. Real screen recordings of Dictivo in Mail and Notes on a Mac: Local keeps audio on the device, Cloud Fast when you choose it. The voice and the music are AI-generated.</p><p><a href="${PRODUCT_FILM.path}">Watch the film and read the transcript</a> · <a href="${PRODUCT_FILM.master}" download>Download 4K</a> · <a href="${PRODUCT_FILM.credits}">Film credits: what is recorded and what is generated</a></p></section>
      ${renderNativeExample("en")}

      <section class="doc-section" aria-labelledby="media-kit-facts">
        <h2 id="media-kit-facts">${html(copy.factsTitle)}</h2>
        ${renderMediaKitKeyValueTable(copy.factsTitle, copy.factRows)}
      </section>

      <section class="doc-section" aria-labelledby="media-kit-copy">
        <h2 id="media-kit-copy">${html(copy.copyBlocksTitle)}</h2>
        ${renderMediaKitKeyValueTable(copy.copyBlocksTitle, copy.copyBlocks)}
      </section>

      <section class="doc-section" aria-labelledby="media-kit-categories">
        <h2 id="media-kit-categories">${html(copy.categoriesTitle)}</h2>
        ${renderDocBullets(copy.categories)}
      </section>

      <section class="doc-section" aria-labelledby="media-kit-claims">
        <h2 id="media-kit-claims">${html(copy.claimsTitle)}</h2>
        ${renderMediaKitClaimsTable(copy)}
      </section>

      <section class="doc-section" aria-labelledby="media-kit-comparisons">
        <h2 id="media-kit-comparisons">${html(copy.comparisonTitle)}</h2>
        ${renderMediaKitKeyValueTable(copy.comparisonTitle, copy.comparisonRows)}
      </section>

      <section class="doc-section" aria-labelledby="media-kit-links">
        <h2 id="media-kit-links">${html(copy.linksTitle)}</h2>
        ${renderMediaKitLinks(copy)}
      </section>

      <section class="doc-section" aria-labelledby="media-kit-outreach">
        <h2 id="media-kit-outreach">${html(copy.outreachTitle)}</h2>
        <p>${html(copy.outreach)}</p>
      </section>

      ${renderGuideFaq("media-kit", copy.faqTitle, copy.faqs)}
    </main>`,
  });
}

// The Mac dictation guides (troubleshooting, shortcut) share one page shape: answer first, an
// optional quick-reference table, a table of contents, numbered sections, an optional field test,
// the one section that names Dictivo, the trial panel, a visible FAQ and the references.
// Every statement must come from the references or from `fieldTest`.
const LABEL_SEPARATOR = { ja: "：" };

// Also the schema of the hand-built guides (offline, benchmark method, speech to text, Windows),
// which keep their FAQPage node and may add an ItemList of the apps they compare.
function renderDictationGuideSchema(guide) {
  const { code, url, copy, lastmod, route, headline, about, legacyFaqSchema, itemList, parent } = guide;
  const inLanguage = localeByCode(code).htmlLang;
  const schema = [
    organizationSchema(),
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline,
      description: copy.metaDescription,
      url,
      inLanguage,
      ...publicationDates(route, code, lastmod),
      mainEntityOfPage: url,
      ...articleSchemaFields(),
      about,
    },
    // The Japanese guide and the hand-built guides kept the FAQPage node they shipped with; newer
    // guides have none.
    ...(legacyFaqSchema
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage,
            mainEntity: copy.faqs.map(([question, answer]) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          },
        ]
      : []),
    ...(itemList
      ? [
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: itemList.name,
            itemListElement: itemList.rows.map(([name, bestFit], index) => ({
              "@type": "ListItem",
              position: index + 1,
              name,
              description: bestFit,
            })),
          },
        ]
      : []),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      // A page inside a section (the docs) names the section as the middle crumb.
      itemListElement: parent
        ? [
            homeBreadcrumb(code),
            { "@type": "ListItem", position: 2, name: parent.name, item: parent.item },
            { "@type": "ListItem", position: 3, name: copy.navLabel, item: url },
          ]
        : [
            homeBreadcrumb(code),
            { "@type": "ListItem", position: 2, name: copy.navLabel, item: url },
          ],
    },
  ];
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

// The references list that ends every guide.
function renderGuideReferences(idPrefix, title, references) {
  const id = `${idPrefix}-references`;
  return `<section class="doc-section" aria-labelledby="${attr(id)}">
        <h2 id="${attr(id)}">${html(title)}</h2>
        <ul class="compare-source-list">
${references.map(([label, href]) => `          <li><a href="${attr(href)}">${html(label)}</a></li>`).join("\n")}
        </ul>
      </section>`;
}

// The visible FAQ of a guide or the media kit.
function renderGuideFaq(idPrefix, title, faqs) {
  const id = `${idPrefix}-faq`;
  return `<section class="doc-section" aria-labelledby="${attr(id)}">
        <h2 id="${attr(id)}">${html(title)}</h2>
        ${renderFaqGrid(faqs)}
      </section>`;
}

function renderDictationGuideLinks(links) {
  if (!links?.length) return "";
  return `\n        <p>${links.map(([label, href]) => `<a href="${attr(href)}">${html(label)}</a>`).join(" · ")}</p>`;
}

// An optional table inside a section, after its steps (a vendor's plan list, for example).
function renderDocFigure(figure) {
  if (!figure) return "";
  return `\n        <figure class="doc-figure"><a href="${attr(figure.src)}"><img src="${attr(figure.src)}" width="${attr(figure.width)}" height="${attr(figure.height)}" alt="${attr(figure.alt)}" decoding="async" /></a><figcaption>${html(figure.caption)}</figcaption></figure>`;
}

function renderDictationGuideSectionTable(table) {
  if (!table) return "";
  return `\n        ${renderBenchmarkMethodTable(table.caption, table.headers, table.rows)}`;
}

// Optional named items at the end of a section, each under its own <h3> (one note per product,
// for example). Ids are `<section id>-entry-<n>`.
function renderDictationGuideEntries(entries, sectionId) {
  if (!entries?.length) return "";
  return entries
    .map(
      (entry, index) => `
        <h3 id="${attr(`${sectionId}-entry-${index + 1}`)}">${html(entry.title)}</h3>
        ${entry.paragraphs.map((paragraph) => `<p>${html(paragraph)}</p>`).join("\n        ")}${renderDictationGuideLinks(entry.links)}`,
    )
    .join("");
}

// A section may also carry an unordered list (`bullets`), for picks that are not a ranking.
function renderDictationGuideSection(idPrefix) {
  return (section, index) => {
    const id = `${idPrefix}-section-${index + 1}`;
    return `<section class="doc-section" id="${attr(id)}" aria-labelledby="${attr(`${id}-title`)}">
        <h2 id="${attr(`${id}-title`)}">${html(section.title)}</h2>
        ${(section.paragraphs || []).map((paragraph) => `<p>${html(paragraph)}</p>`).join("\n        ")}
        ${renderDocBullets(section.bullets)}${renderDocSteps(section.steps)}${renderDictationGuideSectionTable(section.table)}${renderDocFigure(section.figure)}
        ${(section.notes || []).map((paragraph) => `<p>${html(paragraph)}</p>`).join("\n        ")}${renderDictationGuideLinks(section.links)}${renderDictationGuideEntries(section.entries, id)}
      </section>`;
  };
}

// Results from an actual Mac. The section exists only once those results do.
function renderDictationGuideFieldTest(copy, idPrefix) {
  const fieldTest = copy.fieldTest;
  if (!fieldTest) return "";
  return `<section class="doc-section" aria-labelledby="${attr(`${idPrefix}-field-test`)}">
        <h2 id="${attr(`${idPrefix}-field-test`)}">${html(fieldTest.title)}</h2>
        <p>${html(fieldTest.environment)}</p>
        ${renderBenchmarkMethodTable(fieldTest.caption, fieldTest.headers, fieldTest.rows)}
        ${(fieldTest.notes || []).map((paragraph) => `<p>${html(paragraph)}</p>`).join("\n        ")}
      </section>`;
}

function renderDictationGuideQuickReference(table, idPrefix) {
  if (!table) return "";
  return `
      <section class="doc-section" aria-labelledby="${attr(`${idPrefix}-quick-reference`)}">
        <h2 id="${attr(`${idPrefix}-quick-reference`)}">${html(table.title)}</h2>
        ${renderBenchmarkMethodTable(table.caption, table.headers, table.rows)}
      </section>
`;
}

// The contents list. After a quick-reference table it sits in its own section, so it gets the
// section spacing and rule: as the first <nav> in <main> it would otherwise lose them
// (.doc-section:first-of-type) and touch the table.
function renderDictationGuideContents(copy, idPrefix, wrapped) {
  const list = `<p class="doc-meta">${html(copy.tocLabel)}</p>
        <ol>
${copy.sections.map((section, index) => `          <li><a href="#${idPrefix}-section-${index + 1}-title">${html(section.title)}</a></li>`).join("\n")}
        </ol>`;
  if (!wrapped) {
    return `<nav class="doc-section" aria-label="${attr(copy.tocLabel)}">
        ${list}
      </nav>`;
  }
  return `<section class="doc-section">
        <nav aria-label="${attr(copy.tocLabel)}">
        ${list}
        </nav>
      </section>`;
}

// The one section that names Dictivo. A guide can leave it out (copy.dictivo null), for
// example a Windows guide while Windows downloads are switched off.
function renderDictationGuideDictivo(copy, idPrefix) {
  if (!copy.dictivo) return "";
  return `<section class="doc-section" aria-labelledby="${attr(`${idPrefix}-dictivo`)}">
        <h2 id="${attr(`${idPrefix}-dictivo`)}">${html(copy.dictivo.title)}</h2>
        ${copy.dictivo.paragraphs.map((paragraph) => `<p>${html(paragraph)}</p>`).join("\n        ")}${renderDocSteps(copy.dictivo.steps)}${renderDocFigure(copy.dictivo.figure)}${renderDictationGuideLinks(copy.dictivo.links)}
      </section>`;
}

function renderDictationGuidePage(guide) {
  const { code, path, url, copy, lastmod, references, headTags, trialSource, idPrefix, mainId, quickReference, hrefForLocale } = guide;
  // The trial panel's download button: "macos" unless the guide is about Windows.
  const platform = guide.platform ?? "macos";
  // `doc-page` alone keeps the 760px table minimum, so three- and four-column tables fit the
  // 880px column on desktop; `offline-guide-page` raises it to 980px (the Japanese guide has no table).
  const mainClass = guide.mainClass ?? "doc-page offline-guide-page";
  const locale = localeByCode(code);
  const t = HOME_COPY[code];
  return renderLayout({
    lang: locale.htmlLang,
    title: copy.metaTitle,
    description: copy.metaDescription,
    head: [
      socialMeta({ title: copy.metaTitle, description: copy.metaDescription, url, htmlLang: locale.htmlLang, type: "article" }),
      headTags,
      assetTags(),
      renderDictationGuideSchema(guide),
    ],
    skip: { href: `#${mainId}`, label: copy.navLabel },
    header: renderHeader(code, t, { hrefForLocale: hrefForLocale ?? ((item) => (item.code === code ? path : localePath(item.code))) }),
    footer: renderFooterOnly(code),
    main: `<main class="${attr(mainClass)}" id="${attr(mainId)}">
      <h1>${html(copy.title)}</h1>
      <p class="doc-lede">${html(copy.lede)}</p>
      <p class="doc-meta">${html(trustUiCopy(code).lastUpdated)} <time datetime="${attr(lastmod)}">${html(formatLocalizedDate(lastmod, code))}</time></p>
      <p class="doc-environment">${html(copy.environmentLabel)}${LABEL_SEPARATOR[code] ?? ": "}${html(copy.environment)}</p>

      <section class="doc-section" aria-labelledby="${attr(`${idPrefix}-answer`)}">
        <h2 id="${attr(`${idPrefix}-answer`)}">${html(copy.answerTitle)}</h2>
        <p>${html(copy.answer)}</p>${renderDictationGuideLinks(copy.answerLinks)}
      </section>
${guide.introSource ? `\n      ${renderGuideIntro(code, idPrefix, guide.introSource)}\n` : ""}${renderDictationGuideQuickReference(quickReference, idPrefix)}
      ${renderDictationGuideContents(copy, idPrefix, Boolean(quickReference))}

      ${copy.sections.map(renderDictationGuideSection(idPrefix)).join("\n\n      ")}

      ${renderDictationGuideFieldTest(copy, idPrefix)}

      ${renderDictationGuideDictivo(copy, idPrefix)}

      ${guide.showTrial === false ? "" : renderGuideTrial(code, platform, trialSource)}

      ${renderGuideFaq(idPrefix, copy.faqTitle, copy.faqs)}

      ${renderGuideReferences(idPrefix, copy.referencesTitle, references)}
    </main>`,
  });
}

function renderMacDictationNotWorkingPage() {
  const url = macDictationNotWorkingUrl();
  const copy = macDictationNotWorkingCopyForRender();
  return renderDictationGuidePage({
    code: "en",
    path: macDictationNotWorkingPath(),
    url,
    copy,
    lastmod: MAC_DICTATION_NOT_WORKING_LASTMOD,
    references: MAC_DICTATION_NOT_WORKING_REFERENCES,
    headTags: macDictationTroubleshootingHeadTags("en"),
    hrefForLocale: macDictationTroubleshootingHrefForLocale,
    trialSource: "troubleshooting_mac",
    introSource: "troubleshooting_intro",
    mainClass: "doc-page",
    idPrefix: "troubleshooting",
    mainId: "mac-dictation-not-working",
    quickReference: copy.quickReference,
    route: "guides/mac-dictation-not-working",
    headline: copy.metaTitle,
    about: ["Mac dictation not working", "macOS Dictation settings", "Voice Control", "Microphone source"],
    legacyFaqSchema: false,
  });
}

function renderMacDictationShortcutPage() {
  const url = macDictationShortcutUrl();
  const copy = macDictationShortcutCopyForRender();
  return renderDictationGuidePage({
    code: "en",
    path: macDictationShortcutPath(),
    url,
    copy,
    lastmod: MAC_DICTATION_SHORTCUT_LASTMOD,
    references: MAC_DICTATION_SHORTCUT_REFERENCES,
    headTags: macDictationShortcutHeadTags("en"),
    hrefForLocale: macDictationShortcutHrefForLocale,
    trialSource: "shortcut_mac",
    introSource: "shortcut_intro",
    mainClass: "doc-page",
    idPrefix: "shortcut",
    mainId: "mac-dictation-shortcut",
    quickReference: copy.quickReference,
    route: "guides/mac-dictation-shortcut",
    headline: copy.metaTitle,
    about: ["Mac dictation shortcut", "Keyboard settings", "Microphone key", "Customize shortcut"],
    legacyFaqSchema: false,
  });
}

function renderWindowsInstallHelpPage(code) {
  const path = windowsInstallHelpPath(code);
  const copy = windowsInstallHelpCopyForRender(code);
  return renderDictationGuidePage({
    code, path, url: absoluteUrl(path), copy,
    lastmod: WINDOWS_INSTALL_HELP_LASTMOD,
    references: WINDOWS_INSTALL_HELP_REFERENCES,
    headTags: translatedGuideHeadTags(WINDOWS_INSTALL_HELP_PATHS, code),
    hrefForLocale: (item) => WINDOWS_INSTALL_HELP_PATHS[item.code] ?? localePath(item.code),
    platform: "windows", showTrial: false,
    mainClass: "doc-page", idPrefix: "windows-install", mainId: "windows-installer-help",
    quickReference: copy.quickReference,
    route: "guides/windows-installer-blocked", headline: copy.metaTitle,
    about: ["Windows installation", "Microsoft Defender SmartScreen", "Smart App Control"],
    legacyFaqSchema: false,
  });
}

// The docs section (Batch B2, English only; data/docs-index.mjs). Each page renders through
// renderDictationGuidePage(): the method line in doc-environment, a short answer, an optional
// quick-reference table, the sections, a generated "All Dictivo docs" section last, a visible FAQ
// that is also the FAQPage node, and the sources. The breadcrumb names /docs/ as the middle crumb.
function docsNavSection(currentSlug) {
  const links = [
    [DOCS_INDEX_COPY.navLabel, docsPath()],
    ...readyDocsEntriesForRender()
      .filter((entry) => entry.slug !== currentSlug)
      .map((entry) => [entry.navLabel, docsPath(entry.slug)]),
  ];
  return {
    title: DOCS_SHARED.navTitle,
    bullets: links.map(([label, href]) => ({ html: `<a href="${attr(href)}">${html(label)}</a>` })),
  };
}

function renderDocsPage(entry) {
  const url = docsUrl(entry.slug);
  const copy = {
    ...DOCS_SHARED,
    ...entry,
    environment: docsEnvironment({ windows: hasWindowsRelease }),
    sections: [...entry.sections, docsNavSection(entry.slug)],
    dictivo: null,
    fieldTest: null,
  };
  return renderDictationGuidePage({
    code: "en",
    path: docsPath(entry.slug),
    url,
    copy,
    lastmod: entry.lastmod,
    references: entry.references,
    headTags: enOnlyHeadTags(url),
    platform: "both",
    showTrial: entry.showTrial === true,
    trialSource: entry.trialSource,
    idPrefix: entry.idPrefix,
    mainId: entry.mainId,
    mainClass: entry.wide ? "doc-page offline-guide-page" : "doc-page",
    quickReference: entry.quickReference,
    route: entry.route,
    headline: entry.metaTitle,
    about: entry.about,
    legacyFaqSchema: true,
    parent: { name: DOCS_INDEX_COPY.navLabel, item: docsUrl() },
  });
}

function renderDocsIndexSchema(entries) {
  const copy = DOCS_INDEX_COPY;
  const url = docsUrl();
  const schema = [
    organizationSchema(),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: copy.metaTitle,
      url,
      description: copy.metaDescription,
      inLanguage: "en",
      dateModified: DOCS_INDEX_LASTMOD,
      isPartOf: { "@type": "WebSite", name: "Dictivo", url: `${BASE_URL}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: copy.itemListName,
      itemListElement: entries.map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: entry.navLabel,
        url: docsUrl(entry.slug),
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [homeBreadcrumb("en"), { "@type": "ListItem", position: 2, name: copy.navLabel, item: url }],
    },
  ];
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

function renderDocsIndexPage() {
  const copy = DOCS_INDEX_COPY;
  const url = docsUrl();
  const entries = readyDocsEntriesForRender();
  const t = HOME_COPY.en;
  return renderLayout({
    lang: "en",
    title: copy.metaTitle,
    description: copy.metaDescription,
    head: [
      socialMeta({ title: copy.metaTitle, description: copy.metaDescription, url }),
      enOnlyHeadTags(url),
      assetTags(),
      renderDocsIndexSchema(entries),
    ],
    skip: { href: "#docs-index", label: copy.navLabel },
    header: renderHeader("en", t, { hrefForLocale: (item) => (item.code === "en" ? docsPath() : localePath(item.code)) }),
    footer: renderFooterOnly("en"),
    main: `<main class="doc-page" id="docs-index">
      <h1>${html(copy.title)}</h1>
      <p class="doc-lede">${html(copy.lede)}</p>
      <p class="doc-meta">${html(trustUiCopy("en").lastUpdated)} <time datetime="${attr(DOCS_INDEX_LASTMOD)}">${html(formatLocalizedDate(DOCS_INDEX_LASTMOD, "en"))}</time></p>
      <p class="doc-environment">${html(DOCS_SHARED.environmentLabel)}: ${html(docsEnvironment({ windows: hasWindowsRelease }))}</p>

      <section class="doc-section" aria-labelledby="docs-index-answer">
        <h2 id="docs-index-answer">${html(copy.answerTitle)}</h2>
        <p>${html(copy.answer)}</p>
      </section>

      <section class="doc-section" aria-labelledby="docs-index-pages">
        <h2 id="docs-index-pages">${html(copy.pagesTitle)}</h2>
        ${renderDocBullets(entries.map((entry) => ({ html: `<a href="${attr(docsPath(entry.slug))}">${html(entry.navLabel)}</a> — ${html(entry.summary)}` })))}
      </section>

      <section class="doc-section" aria-labelledby="docs-index-related">
        <h2 id="docs-index-related">${html(copy.relatedTitle)}</h2>
        ${renderDocBullets(copy.relatedLinks.map(([label, href]) => ({ html: `<a href="${attr(href)}">${html(label)}</a>` })))}
      </section>
    </main>`,
  });
}

function renderWindowsVoiceTypingPage() {
  const url = windowsVoiceTypingUrl();
  const copy = windowsVoiceTypingCopyForRender();
  return renderDictationGuidePage({
    code: "en",
    path: windowsVoiceTypingPath(),
    url,
    copy,
    lastmod: WINDOWS_VOICE_TYPING_LASTMOD,
    references: WINDOWS_VOICE_TYPING_REFERENCES,
    headTags: enOnlyHeadTags(url),
    // Without public Windows downloads the trial panel renders nothing and copy.dictivo is null.
    platform: "windows",
    trialSource: "troubleshooting_windows",
    mainClass: "doc-page",
    idPrefix: "windows-voice-typing",
    mainId: "windows-voice-typing-not-working",
    quickReference: copy.quickReference,
    route: "guides/windows-voice-typing-not-working",
    headline: copy.metaTitle,
    about: ["Windows voice typing", "Win+H", "Online speech recognition", "Voice access"],
    legacyFaqSchema: false,
  });
}

function renderDragonPricingPage() {
  const url = dragonPricingUrl();
  const copy = dragonPricingCopyForRender();
  return renderDictationGuidePage({
    code: "en",
    path: dragonPricingPath(),
    url,
    copy,
    lastmod: dragonPricingLastmod(),
    references: DRAGON_PRICING_REFERENCES,
    headTags: enOnlyHeadTags(url),
    // Dragon Professional is a Windows product; Mac readers get the Mac download.
    platform: hasWindowsRelease ? "windows" : "macos",
    trialSource: "dragon_pricing",
    mainClass: "doc-page",
    idPrefix: "dragon-pricing",
    mainId: "dragon-pricing",
    quickReference: copy.quickReference,
    route: "guides/dragon-pricing",
    headline: copy.metaTitle,
    about: ["Dragon Professional", "Dragon Medical One", "Dragon for Mac", "Dragon pricing"],
    legacyFaqSchema: false,
  });
}

function renderWisprFlowPricingPage() {
  const url = wisprFlowPricingUrl();
  const copy = wisprFlowPricingCopyForRender();
  return renderDictationGuidePage({
    code: "en",
    path: wisprFlowPricingPath(),
    url,
    copy,
    lastmod: wisprFlowPricingLastmod(),
    references: WISPR_FLOW_PRICING_REFERENCES,
    headTags: enOnlyHeadTags(url),
    trialSource: "wispr_pricing",
    introSource: "wispr_pricing_intro",
    mainClass: "doc-page",
    idPrefix: "wispr-pricing",
    mainId: "wispr-flow-pricing",
    quickReference: copy.quickReference,
    route: "guides/wispr-flow-pricing",
    headline: copy.metaTitle,
    about: ["Wispr Flow", "Wispr Flow pricing", "Wispr Flow Pro", "Wispr Flow free plan"],
    legacyFaqSchema: false,
  });
}

// Dictation software for Mac and Windows, grouped by need. Dictivo is disclosed in the lede and
// sits in the groups and table like any other product, so there is no closing Dictivo section.
function renderBestDictationSoftwarePage() {
  const url = bestDictationSoftwareUrl();
  const copy = bestDictationSoftwareCopyForRender();
  return renderDictationGuidePage({
    code: "en",
    path: bestDictationSoftwarePath(),
    url,
    copy,
    lastmod: bestDictationSoftwareLastmod(),
    references: BEST_DICTATION_SOFTWARE_REFERENCES,
    headTags: enOnlyHeadTags(url),
    // A page about Mac and Windows: both downloads, Windows first for Windows visitors.
    platform: "both",
    trialSource: "best_software",
    introSource: "best_software_intro",
    // `doc-page` alone: the five-column table fits the desktop column without scrolling.
    mainClass: "doc-page",
    idPrefix: "best-software",
    mainId: "best-dictation-software",
    quickReference: copy.quickReference,
    route: "guides/best-dictation-software",
    headline: copy.metaTitle,
    about: ["dictation software", "free dictation software", "dictation software for Windows", "offline dictation"],
    legacyFaqSchema: false,
  });
}

function renderJaMacDictationTroubleshootingPage() {
  const url = jaMacDictationTroubleshootingUrl();
  const copy = JA_MAC_DICTATION_TROUBLESHOOTING_COPY;
  return renderDictationGuidePage({
    code: "ja",
    path: jaMacDictationTroubleshootingPath(),
    url,
    copy,
    lastmod: JA_MAC_DICTATION_TROUBLESHOOTING_LASTMOD,
    references: JA_MAC_DICTATION_TROUBLESHOOTING_REFERENCES,
    headTags: macDictationTroubleshootingHeadTags("ja"),
    hrefForLocale: macDictationTroubleshootingHrefForLocale,
    trialSource: "ja_troubleshooting_mac",
    introSource: "ja_troubleshooting_intro",
    idPrefix: "ja-troubleshooting",
    mainId: "ja-mac-dictation-troubleshooting",
    route: "guides/mac-dictation-not-working",
    headline: copy.title,
    about: ["Mac 音声入力", "macOS 音声入力 できない", "音声コントロール", "自動句読点"],
    legacyFaqSchema: true,
  });
}

function renderJaMacDictationShortcutPage() {
  const url = jaMacDictationShortcutUrl();
  const copy = jaMacDictationShortcutCopyForRender();
  return renderDictationGuidePage({
    code: "ja",
    path: jaMacDictationShortcutPath(),
    url,
    copy,
    lastmod: JA_MAC_DICTATION_SHORTCUT_LASTMOD,
    references: JA_MAC_DICTATION_SHORTCUT_REFERENCES,
    headTags: macDictationShortcutHeadTags("ja"),
    hrefForLocale: macDictationShortcutHrefForLocale,
    trialSource: "ja_shortcut_mac",
    introSource: "ja_shortcut_intro",
    mainClass: "doc-page",
    idPrefix: "ja-shortcut",
    mainId: "ja-mac-dictation-shortcut",
    quickReference: copy.quickReference,
    route: "guides/mac-dictation-shortcut",
    headline: copy.metaTitle,
    about: ["Mac 音声入力 ショートカット", "キーボード設定", "マイクキー", "音声入力 ショートカット 変更"],
    legacyFaqSchema: false,
  });
}

function pricingPageLastmod() {
  return latestDate(PRICING_PAGE_LASTMOD, PRICING_LASTMOD);
}

function renderFaqGrid(faqs) {
  return `<div class="faq-grid">
          ${faqs
            .map(
              ([question, answer]) => `<details class="faq-item">
              <summary>
                <span class="faq-question">${html(question)}</span>
                <span class="faq-toggle" aria-hidden="true">+</span>
              </summary>
              <div class="faq-answer">
                <p class="faq-answer-body">${html(answer)}</p>
              </div>
            </details>`,
            )
            .join("\n")}
        </div>`;
}

function renderPricingSection(section) {
  const blocks = section.paragraphs.map((paragraph) => `<p>${html(paragraph)}</p>`);
  if (section.links?.length) blocks.push(`<p>${section.links.map(([label, href]) => `<a href="${attr(href)}">${html(label)}</a>`).join(" · ")}</p>`);
  return `<section class="doc-section" id="${attr(section.id)}" aria-labelledby="${attr(`${section.id}-title`)}">
        <h2 id="${attr(`${section.id}-title`)}">${html(section.title)}</h2>
        ${blocks.join("\n        ")}
      </section>`;
}

function renderPricingSchema(code, copy, t) {
  const schema = [
    organizationSchema(),
    softwareApplicationSchema(code, t),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        homeBreadcrumb(code),
        { "@type": "ListItem", position: 2, name: copy.navLabel, item: pricingUrl(code) },
      ],
    },
  ];
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

function renderPricingPage(code = "en") {
  const copy = PRICING_PAGE_COPY[code];
  const locale = localeByCode(code);
  const t = HOME_COPY[code];
  const canonical = pricingUrl(code);
  const lastmod = pricingPageLastmod();
  // The plan cards sit outside .doc-section, whose paragraph, list and link rules would restyle
  // them. The Free card leaves this page for the homepage downloads, which list every platform.
  const tiers = t.pricing.tiers.map((tier, index) => (index === 0 ? { ...tier, href: localePath(code, "#downloads"), dataAttr: "" } : tier));
  const rows = copy.tableRows(hasWindowsRelease).map(([label, ...cells]) => [label, ...cells.map((cell) => cell ?? pricingPlanPrice(code))]);
  const priceChange = pricingPriceChangeSection(code);
  const sections = copy.sections.flatMap((section) =>
    priceChange && section.id === copy.priceChangeBefore ? [{ id: copy.priceChangeId, ...priceChange }, section] : [section],
  );
  return renderLayout({
    lang: locale.htmlLang,
    title: copy.metaTitle,
    description: copy.metaDescription,
    head: [
      socialMeta({ title: copy.metaTitle, description: copy.metaDescription, url: canonical, htmlLang: locale.htmlLang }),
      enOnlyHeadTags(canonical),
      assetTags(),
      renderPricingSchema(code, copy, t),
    ],
    skip: { href: "#pricing-page", label: copy.navLabel },
    header: renderHeader(code, t, { hrefForLocale: (item) => pricingHref(item.code) }),
    footer: renderFooterOnly(code),
    main: `<main class="doc-page" id="pricing-page">
      <h1>${html(copy.title)}</h1>
      <p class="doc-lede">${html(copy.lede)}</p>
      <p class="doc-meta">${html(copy.lastUpdated)} <time datetime="${attr(lastmod)}">${html(formatLocalizedDate(lastmod, code))}</time></p>

      <section class="doc-section" aria-labelledby="pricing-answer">
        <h2 id="pricing-answer">${html(copy.answerTitle)}</h2>
        <p>${html(pricingPageAnswer(code))}</p>
        <div class="compare-intro-actions" data-platform-downloads>
          <a class="button button-light download-link" href="${attr(downloadUrl("macos", "pricing_page_mac"))}"${downloadData("macos", "pricing_page_mac")}>${html(t.hero.download)}</a>${hasWindowsRelease ? `
          <a class="button button-outline download-link" href="${attr(downloadUrl("windows", "pricing_page_windows"))}"${downloadData("windows", "pricing_page_windows")}>${html(windowsDownloadCopy(code).exeButton)}</a>` : ""}
        </div>
        <p class="compare-trial">${html(HOME_CONVERSION_COPY[code].trial)}</p>
      </section>

      <section class="doc-section" aria-labelledby="pricing-plans">
        <h2 id="pricing-plans">${html(copy.plansTitle)}</h2>
      </section>
      <div class="pricing-band" role="list" aria-labelledby="pricing-plans">
            ${tiers.map((tier, index) => renderTier(tier, index, { plainLinks: true })).join("\n")}
      </div>

      <section class="doc-section" aria-labelledby="pricing-table">
        <h2 id="pricing-table">${html(copy.tableTitle)}</h2>
        ${renderBenchmarkMethodTable(copy.tableCaption(formatLocalizedDate(lastmod, code)), copy.tableHeaders, rows)}
        <p>${html(copy.audioNote[0])} <a href="${attr(copy.audioNote[2])}">${html(copy.audioNote[1])}</a>.</p>
      </section>

      ${sections.map(renderPricingSection).join("\n\n      ")}

      <section class="doc-section" aria-labelledby="pricing-faq">
        <h2 id="pricing-faq">${html(copy.faqTitle)}</h2>
        ${renderFaqGrid(pricingFaqs(code, LOCAL_OFFER, { windows: hasWindowsRelease }))}
      </section>
    </main>`,
  });
}

// Three columns: product, privacy and company, guides. They need no headings to read as groups.
// The second footnote under the homepage tiers, for visitors still choosing an app. Each link
// text is the heading of the page it opens: the compare hub's h1, and in English the buyer guide.
function renderHomeBuyerLinks(currentCode) {
  const links = [`<a href="${attr(localizedComparePath(currentCode))}">${html(compareHubCopy(currentCode).hubH1)}</a>`];
  if (currentCode === "en") links.push(`<a href="${attr(bestDictationSoftwarePath())}">${html(bestDictationSoftwareCopyForRender().navLabel)}</a>`);
  return `<p class="pricing-footnote">${links.join(" · ")}</p>`;
}

function renderHomeFooterLinks(currentCode, t) {
  const ui = trustUiCopy(currentCode);
  const columns = [
    [
      `<a href="${attr(pricingHref(currentCode))}">${html(t.nav.pricing)}</a>`,
      `<a href="${attr(localePath(currentCode, "#downloads"))}">${html(t.nav.downloads)}</a>`,
      `<a href="/changelog/">${html(HOME_CONVERSION_COPY[currentCode].changelog)}</a>`,
      `<a href="/security/">${html(ui.footer.security)}</a>`,
      currentCode === "en" ? `<a href="${attr(docsPath())}">${html(DOCS_INDEX_COPY.navLabel)}</a>` : "",
      `<a href="${attr(localizedComparePath(currentCode))}">${html(compareCopy(currentCode).hubEyebrow)}</a>`,
      currentCode === "en" ? `<a href="${attr(mediaKitPath())}">${html(MEDIA_KIT_COPY.navLabel)}</a>` : "",
    ],
    [
      `<a href="/privacy/">${html(ui.footer.privacy)}</a>`,
      `<a href="${attr(localizedTrustPath(currentCode, "privacy/where-dictation-audio-goes"))}">${html(ui.footer.audioPath)}</a>`,
      `<a href="${attr(privacyProofPath(currentCode))}">${html(t.seo?.privacyProofLabel || ui.footer.privacyProof)}</a>`,
      `<a href="${attr(localizedTrustPath(currentCode, "privacy/local-dictation-network-test"))}">${html(ui.footer.networkTest)}</a>`,
      `<a href="/terms/">${html(ui.footer.terms)}</a>`,
      `<a href="/refund/">${html(ui.footer.refunds)}</a>`,
      `<a href="/contact/">${html(ui.footer.contact)}</a>`,
      `<a href="/about/">${html(ui.footer.about)}</a>`,
      // § 5 DDG requires the Impressum to be "leicht erkennbar und unmittelbar
      // erreichbar" — a footer link on every page is the accepted way to do
      // that. Appears only once data/impressum.json is filled in.
      IMPRESSUM_READY ? `<a href="/impressum/">${html(IMPRESSUM_LABEL)}</a>` : "",
    ],

    [
      FIRST_DICTATION_COPY[currentCode] ? `<a href="${firstDictationPath(currentCode)}">${html(FIRST_DICTATION_COPY[currentCode].navLabel)}</a>` : "",
      `<a href="${attr(windowsInstallHelpPath(currentCode))}">${html(WINDOWS_INSTALL_ENTRY_COPY[currentCode].shortTitle)}</a>`,
      `<a href="${attr(offlineDictationGuidePath(currentCode))}">${html(offlineDictationGuideCopy(currentCode).navLabel)}</a>`,
      currentCode === "ja" ? `<a href="${attr(jaMacDictationTroubleshootingPath())}">${html(JA_MAC_DICTATION_TROUBLESHOOTING_COPY.navLabel)}</a>` : "",
      currentCode === "ja" ? `<a href="${attr(jaMacDictationShortcutPath())}">${html(jaMacDictationShortcutCopyForRender().navLabel)}</a>` : "",
      currentCode === "ja" && JA_SPEECH_GUIDE_READY ? `<a href="${attr(speechToTextMacGuidePath("ja"))}">${html(jaSpeechToTextMacGuideCopyForRender().navLabel)}</a>` : "",
      currentCode === "ja" && JA_NO_SUBSCRIPTION_GUIDE_READY ? `<a href="${attr(noSubscriptionGuidePath("ja"))}">${html(jaNoSubscriptionGuideCopyForRender().navLabel)}</a>` : "",
      currentCode === "de" ? `<a href="${attr(noSubscriptionGuidePath("de"))}">${html(deNoSubscriptionGuideCopyForRender().navLabel)}</a>` : "",
      currentCode === "en" ? `<a href="${attr(macDictationNotWorkingPath())}">${html(macDictationNotWorkingCopyForRender().navLabel)}</a>` : "",
      currentCode === "en" ? `<a href="${attr(macDictationShortcutPath())}">${html(macDictationShortcutCopyForRender().navLabel)}</a>` : "",
      currentCode === "en" ? `<a href="${attr(windowsVoiceTypingPath())}">${html(windowsVoiceTypingCopyForRender().navLabel)}</a>` : "",
      currentCode === "en" ? `<a href="${attr(benchmarkMethodGuidePath())}">${html(BENCHMARK_METHOD_GUIDE_COPY.navLabel)}</a>` : "",
      currentCode === "en" ? `<a href="${attr(speechToTextMacGuidePath())}">${html(speechToTextMacGuideCopyForRender().navLabel)}</a>` : "",
      currentCode === "en" ? `<a href="${attr(oneTimeLicenseGuidePath())}">${html(oneTimeLicenseGuideCopyForRender().navLabel)}</a>` : "",
      currentCode === "en" ? `<a href="${attr(noSubscriptionGuidePath())}">${html(noSubscriptionGuideCopyForRender().navLabel)}</a>` : "",
      currentCode === "en" ? `<a href="${attr(claudeCodeGuidePath())}">${html(claudeCodeGuideCopyForRender().navLabel)}</a>` : "",
    ],
  ];
  return columns
    .map((links) => `        <div class="footer-column">\n${links.filter(Boolean).map((link) => `          ${link}`).join("\n")}\n        </div>`)
    .join("\n");
}

// The homepage hero's film poster was the largest contentful paint at 768, 1440 and 1440@2x
// (measured 2026-10-09, when the film was 720px wide), and on a 390px phone for the Chinese
// homepages, whose headline is shorter; on English and Japanese phones the headline was. LCP has not
// been measured since the film grew to 1080px (2026-11-12). The <img> already loads eagerly at high
// priority, so preloading it everywhere costs no extra bytes. The <img> and its preload
// share these strings so the browser picks the same candidate for both and fetches it once.
// inject-asset-version.mjs rewrites only site.css and site.js, so the preload and the
// <img> keep the same URLs after deployment.
// sizes follows .hero-film in site.css: the content box of .hero-inner, at most 1080px.
// .hero-inner pads clamp(24px, 5vw, 56px) on each side, so the content box is 100vw - 48px up to
// 480px, 90vw up to 1120px and 100vw - 112px above. sizes leaves out the window-height cap, which
// only makes the film narrower, so a short window may get a larger candidate than it needs. A 1x
// desktop now gets poster.jpg instead of poster-800.webp; a 2x desktop gets poster-2160.webp.
const HERO_POSTER = Object.freeze({
  src: PRODUCT_FILM.poster,
  srcset: `${PRODUCT_FILM.posterSmall} 800w, ${PRODUCT_FILM.poster} 1600w, ${PRODUCT_FILM.posterLarge} 2160w`,
  sizes: "(max-width: 480px) calc(100vw - 48px), (max-width: 1120px) 90vw, (max-width: 1192px) calc(100vw - 112px), 1080px",
});

// A phone visitor cannot install the desktop app, so the hero offers to mail them this homepage.
// A plain mailto: link with no recipient and no script: the site learns nothing when it is tapped.
// site.css shows it only on touch-first devices. attr() writes the & between the fields as &amp;.
function renderSendLink(code) {
  const { label, subject, body } = HOME_CONVERSION_COPY[code].sendLink;
  const url = `${BASE_URL}${localePath(code)}?utm_source=send_to_self&utm_medium=email`;
  const href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${body}\n${url}`)}`;
  return `<p class="send-link"><a href="${attr(href)}">${html(label)}</a></p>`;
}

function heroPosterPreload() {
  return `<link rel="preload" as="image" href="${attr(HERO_POSTER.src)}" imagesrcset="${attr(HERO_POSTER.srcset)}" imagesizes="${attr(HERO_POSTER.sizes)}" fetchpriority="high" />`;
}

function renderHome(currentCode) {
  const locale = localeByCode(currentCode);
  const t = HOME_COPY[currentCode];
  if (!t) throw new Error(`Missing home copy for locale ${currentCode}`);
  const liveWindowsCopy = windowsDownloadCopy(currentCode);
  const conversion = HOME_CONVERSION_COPY[currentCode];

  return `<!doctype html>
<html lang="${attr(locale.htmlLang)}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${html(t.metaTitle)}</title>
    <meta name="description" content="${attr(t.metaDescription)}" />
    <meta name="theme-color" content="#0a1110" />
    ${socialMeta({ title: t.metaTitle, description: t.metaDescription, url: localeUrl(currentCode), htmlLang: locale.htmlLang })}
    ${hreflangTags(currentCode)}
    ${assetTags()}
    ${heroPosterPreload()}
    ${renderSchema(currentCode, t)}
  </head>
  <body>
    <a class="skip-link" href="#main">${html(t.skip)}</a>

    ${renderHeader(currentCode, t)}

    <main id="main">
      <section class="hero hero--film" id="demo" aria-labelledby="hero-title">
        <div class="hero-inner">
          <div class="hero-copy">
            <div class="hero-statement">
              <h1 id="hero-title">${html(conversion.title)} <em>${html(conversion.emphasis)}</em></h1>
              <p class="hero-lede">${html(conversion.lede)}</p>
              <div class="hero-actions hero-actions--top" aria-label="Download Dictivo" data-platform-downloads>
                <a class="button button-light download-link" href="${attr(downloadUrl("macos", "hero_top_mac"))}"${downloadData("macos", "hero_top_mac")}>${html(t.hero.download)}</a>
                ${hasWindowsRelease ? `<a class="button button-outline download-link" href="${attr(downloadUrl("windows", "hero_top_windows"))}"${downloadData("windows", "hero_top_windows")}>${html(liveWindowsCopy.exeButton)}</a>` : ""}
              </div>
              ${hasWindowsRelease ? renderWindowsInstallHelpLink(currentCode, "hero", { hidden: true }) : ""}
              <p class="hero-trial">${html(conversion.trial)}</p>
              ${renderSendLink(currentCode)}
            </div>
          </div>

          <figure class="hero-film" id="demo-video">
            <button class="hero-video-poster" type="button" hidden aria-label="${attr(FILM_COPY[currentCode].play)}">
              <img src="${attr(HERO_POSTER.src)}" srcset="${attr(HERO_POSTER.srcset)}" sizes="${attr(HERO_POSTER.sizes)}" alt="${attr(FILM_COPY[currentCode].alt)}" fetchpriority="high" width="1600" height="900" />
              <span class="hero-video-play">${html(FILM_COPY[currentCode].play)}</span>
            </button>
            <template>${heroFilmPlayer(currentCode)}</template>
            <noscript>${heroFilmPlayer(currentCode)}</noscript>
          </figure>

        </div>
      </section>

      <section class="trust-section reveal" id="privacy" aria-labelledby="privacy-title">
        <div class="section-shell">
          <div class="section-heading section-heading-left trust-heading">
            <h2 id="privacy-title">${html(t.privacy.title)}</h2>
          </div>

          <div class="trust-grid">
            <article class="trust-column trust-column--local">
              <header class="trust-column-head">
                <span class="trust-tag trust-tag--local"><span class="trust-dot trust-dot--local" aria-hidden="true"></span>${html(t.privacy.localTitle)}</span>
              </header>
              ${renderList(t.privacy.localItems, "trust-list")}
            </article>

            <article class="trust-column trust-column--network" id="cloud-fast">
              <header class="trust-column-head">
                <span class="trust-tag trust-tag--network"><span class="trust-dot trust-dot--network" aria-hidden="true"></span>${html(t.privacy.cloudTitle)}</span>
              </header>
              ${renderList(t.privacy.cloudItems, "trust-list trust-list--network")}
            </article>
          </div>

          <p class="trust-footnote"><a href="/security/">${html(t.privacy.footnote)}</a></p>
        </div>
      </section>

      <section class="pricing-section reveal" id="pricing" aria-labelledby="pricing-title">
        <div class="section-shell">
          <div class="pricing-head">
            <h2 id="pricing-title">${html(t.pricing.title)}</h2>
            <p>${html(t.pricing.body)}</p>
          </div>

          <div class="pricing-band" role="list">
            ${t.pricing.tiers.map((tier, index) => renderTier(tier, index)).join("\n")}
          </div>

          ${renderHomeBuyerLinks(currentCode)}
          <div class="checkout-pending" id="checkout-local-pending" tabindex="-1" role="status">
            <strong>${html(t.pricing.checkoutTitle)}</strong>
            <p>${html(t.pricing.checkoutBody)}</p>
          </div>
        </div>
      </section>

      <section class="download-band reveal" id="downloads" aria-labelledby="downloads-title">
        <div class="section-shell">
          <div class="section-heading">
            <h2 id="downloads-title">${html(t.downloads.title)}</h2>
          </div>

          <div class="download-grid" data-layout="${hasWindowsRelease ? "multi" : "single"}" aria-label="${attr(t.downloads.available)}">
            <article class="download-card" data-platform-card="macos">
              <div class="card-topline"><span>${html(t.downloads.macTop[0])}</span><span class="recommendation" data-recommendation="macos">${html(t.downloads.macTop[1])}</span></div>
              <h3>${html(t.downloads.macTitle)}</h3>
              <p>${html(t.downloads.macBody)}</p>
              <div class="download-actions">
                <a class="button button-dark download-link" href="${attr(downloadUrl("macos", "downloads_mac_card"))}"${downloadData("macos", "downloads_mac_card")}>${html(t.downloads.macButton)}</a>${hasMacAppStoreButton(currentCode) ? `
                <a class="button button-secondary download-link" href="${attr(MAC_APP_STORE_URL)}" target="_blank" rel="noopener" data-platform="macos" data-artifact="app_store" data-download-content="downloads_mac_app_store">${html(MAC_APP_STORE_LABEL)}</a>` : ""}
              </div>
              <p class="download-note">${html(t.downloads.versionNote(release.version))}</p>
            </article>

            ${hasWindowsRelease ? `<article class="download-card" data-platform-card="windows">
              <div class="card-topline"><span>${html(t.downloads.windowsTop[0])}</span><span>${html(liveWindowsCopy.badge)}</span></div>
              <h3>${html(t.downloads.windowsTitle)}</h3>
              <div class="download-actions">
                <a class="button button-dark download-link" href="${attr(downloadUrl("windows", "downloads_windows_exe"))}"${downloadData("windows", "downloads_windows_exe")}>${html(liveWindowsCopy.exeButton)}</a>
                ${renderWindowsInstallHelpLink(currentCode, "download")}
                <a class="button button-secondary download-link" href="${attr(downloadUrl("windows", "downloads_windows_msi", { artifact: "msi" }))}"${downloadData("windows", "downloads_windows_msi", { artifact: "msi" })}>${html(liveWindowsCopy.msiButton)}</a>
              </div>
              <p class="download-note">${html(liveWindowsCopy.note(release.version))}</p>
            </article>` : ""}
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-meta">
        <a class="brand footer-brand" href="${attr(localePath(currentCode))}" aria-label="Dictivo home">
          <span class="brand-mark" aria-hidden="true">D</span>
          <span class="brand-name">Dictivo</span>
        </a>
      </div>
      <div class="footer-links">
${renderHomeFooterLinks(currentCode, t)}
      </div>
    </footer>
  </body>
</html>
`;
}

function renderDownloadsJson() {
  const windowsArtifacts = hasWindowsRelease
    ? [
        {
          platform: "windows",
          label: "Windows x64 EXE",
          fileName: windowsRelease.exe.fileName,
          architecture: "x64",
          url: windowsRelease.exe.url,
          redirect: `${BASE_URL}/download/windows`,
          sha256: windowsRelease.exe.sha256,
        },
        {
          platform: "windows",
          label: "Windows x64 MSI",
          fileName: windowsRelease.msi.fileName,
          architecture: "x64",
          url: windowsRelease.msi.url,
          redirect: `${BASE_URL}/download/windows-msi`,
          sha256: windowsRelease.msi.sha256,
        },
      ]
    : [];

  return `${JSON.stringify(
    {
      product: "Dictivo",
      domain: BASE_URL,
      downloadHost: "https://downloads.dictivo.app",
      version: release.version,
      channel: release.channel || "stable",
      updatedAt: release.updatedAt,
      artifacts: [
        {
          platform: "macos",
          label: "macOS Universal DMG",
          fileName: release.dmg.fileName,
          architecture: "Apple Silicon + Intel",
          url: release.dmg.url,
          redirect: `${BASE_URL}/download/mac`,
          sha256: release.dmg.sha256,
        },
        ...windowsArtifacts,
      ],
    },
    null,
    2,
  )}\n`;
}

const TRUST_UI = {
  en: {
    lastUpdated: "Last updated",
    faq: "FAQ",
    faqTitle: "Frequently asked questions",
    related: "Related",
    relatedTitle: "Related pages",
    footer: {
      privacy: "Privacy",
      audioPath: "Audio path",
      privacyProof: "Privacy proof",
      networkTest: "Network test",
      security: "Security",
      terms: "Terms",
      refunds: "Refunds",
      contact: "Contact",
      about: "About",
    },
  },
  de: {
    lastUpdated: "Zuletzt aktualisiert",
    faq: "FAQ",
    faqTitle: "Häufige Fragen",
    related: "Verwandt",
    relatedTitle: "Verwandte Seiten",
    footer: {
      privacy: "Datenschutz",
      audioPath: "Audio-Weg",
      privacyProof: "Datenschutznachweis",
      networkTest: "Netzwerktest",
      security: "Sicherheit",
      terms: "Bedingungen",
      refunds: "Rückerstattungen",
      contact: "Kontakt",
      about: "Über Dictivo",
    },
  },
  fr: {
    lastUpdated: "Dernière mise à jour",
    faq: "FAQ",
    faqTitle: "Questions fréquentes",
    related: "Liens associés",
    relatedTitle: "Pages associées",
    footer: {
      privacy: "Confidentialité",
      audioPath: "Chemin audio",
      privacyProof: "Preuve de confidentialité",
      networkTest: "Test réseau",
      security: "Sécurité",
      terms: "Conditions",
      refunds: "Remboursements",
      contact: "Contact",
      about: "À propos",
    },
  },
  es: {
    lastUpdated: "Última actualización",
    faq: "FAQ",
    faqTitle: "Preguntas frecuentes",
    related: "Relacionado",
    relatedTitle: "Páginas relacionadas",
    footer: {
      privacy: "Privacidad",
      audioPath: "Ruta de audio",
      privacyProof: "Prueba de privacidad",
      networkTest: "Prueba de red",
      security: "Seguridad",
      terms: "Términos",
      refunds: "Reembolsos",
      contact: "Contacto",
      about: "Acerca de",
    },
  },
  it: {
    lastUpdated: "Ultimo aggiornamento",
    faq: "FAQ",
    faqTitle: "Domande frequenti",
    related: "Correlati",
    relatedTitle: "Pagine correlate",
    footer: {
      privacy: "Privacy",
      audioPath: "Percorso audio",
      privacyProof: "Prova privacy",
      networkTest: "Test rete",
      security: "Sicurezza",
      terms: "Termini",
      refunds: "Rimborsi",
      contact: "Contatti",
      about: "Informazioni",
    },
  },
  nl: {
    lastUpdated: "Laatst bijgewerkt",
    faq: "FAQ",
    faqTitle: "Veelgestelde vragen",
    related: "Gerelateerd",
    relatedTitle: "Gerelateerde pagina's",
    footer: {
      privacy: "Privacy",
      audioPath: "Audiopad",
      privacyProof: "Privacybewijs",
      networkTest: "Netwerktest",
      security: "Beveiliging",
      terms: "Voorwaarden",
      refunds: "Terugbetalingen",
      contact: "Contact",
      about: "Over",
    },
  },
  pt: {
    lastUpdated: "Última atualização",
    faq: "FAQ",
    faqTitle: "Perguntas frequentes",
    related: "Relacionado",
    relatedTitle: "Páginas relacionadas",
    footer: {
      privacy: "Privacidade",
      audioPath: "Caminho do áudio",
      privacyProof: "Prova de privacidade",
      networkTest: "Teste de rede",
      security: "Segurança",
      terms: "Termos",
      refunds: "Reembolsos",
      contact: "Contato",
      about: "Sobre",
    },
  },
  zh: {
    lastUpdated: "最后更新",
    faq: "FAQ",
    faqTitle: "常见问题",
    related: "相关",
    relatedTitle: "相关页面",
    footer: {
      privacy: "隐私",
      audioPath: "音频流向",
      privacyProof: "隐私说明",
      networkTest: "网络测试",
      security: "安全",
      terms: "条款",
      refunds: "退款",
      contact: "联系",
      about: "关于",
    },
  },
  ja: {
    lastUpdated: "最終更新",
    faq: "FAQ",
    faqTitle: "よくある質問",
    related: "関連",
    relatedTitle: "関連ページ",
    footer: {
      privacy: "プライバシー",
      audioPath: "音声の行き先",
      privacyProof: "プライバシー説明",
      networkTest: "ネットワークテスト",
      security: "セキュリティ",
      terms: "利用規約",
      refunds: "返金",
      contact: "問い合わせ",
      about: "概要",
    },
  },
  ko: {
    lastUpdated: "마지막 업데이트",
    faq: "FAQ",
    faqTitle: "자주 묻는 질문",
    related: "관련",
    relatedTitle: "관련 페이지",
    footer: {
      privacy: "개인정보",
      audioPath: "오디오 경로",
      privacyProof: "개인정보 설명",
      networkTest: "네트워크 테스트",
      security: "보안",
      terms: "약관",
      refunds: "환불",
      contact: "문의",
      about: "소개",
    },
  },
};

function trustUiCopy(currentCode = "en") {
  return TRUST_UI[currentCode] || TRUST_UI.en;
}

const LLMS_LABELS = {
  en: {
    title: "Dictivo",
    summary:
      "Dictivo is a local-first Mac dictation app. Local mode keeps audio on the device, while optional Cloud Fast can be used when speed matters more than keeping audio local.",
    pagesTitle: "Important pages",
    audiencesTitle: "Who Dictivo is for",
    factsTitle: "Key facts",
    pageLabels: {
      home: "Home",
      pricing: "Pricing",
      privacy: "Privacy",
      cloudFast: "Cloud Fast",
      downloads: "Downloads",
      macGuide: "Mac model guide",
      privacyProof: "Privacy proof",
      compare: "Compare alternatives",
      contact: "Contact support",
      refunds: "Refunds",
    },
    audiences: [
      "People who dictate private notes, client work, meeting notes, research notes, or long-form writing on a Mac.",
      "Buyers comparing local dictation apps, cloud dictation apps, file transcription tools, and Apple's built-in Dictation.",
      "Users who want a free tiny local mode, a 7-day full Local trial, and optional Cloud Fast minutes.",
    ],
    facts: [
      "The public Mac download is the primary launch path today.",
      "Windows builds can still receive updates, but public Windows downloads are hidden until that version is ready for broader launch.",
      "Local mode and Cloud Fast are separate choices in the app, so users can keep sensitive audio local and use Cloud Fast only when they decide it is appropriate.",
      "Support is available at support@dictivo.app.",
    ],
    windowsSummary:
      "Dictivo is a local-first desktop dictation app for Mac and Windows. Local mode keeps audio on the device, while optional Cloud Fast can be used when speed matters more than keeping audio local.",
    windowsFacts: [
      "Public downloads are available for both macOS and Windows x64.",
      "The Windows installer is not yet Authenticode-signed, so SmartScreen may show an unknown-publisher notice; SHA-256 checksums are published in downloads.json.",
    ],
  },
  de: {
    title: "Dictivo",
    summary:
      "Dictivo ist eine lokal ausgerichtete Diktier-App für den Mac. Der lokale Modus behält Audio auf dem Gerät; optionales Cloud Fast ist für Situationen gedacht, in denen Geschwindigkeit wichtiger ist.",
    pagesTitle: "Wichtige Seiten",
    audiencesTitle: "Für wen Dictivo gedacht ist",
    factsTitle: "Wichtige Fakten",
    pageLabels: {
      home: "Startseite",
      pricing: "Preise",
      privacy: "Privatsphäre",
      cloudFast: "Cloud Fast",
      downloads: "Downloads",
      macGuide: "Mac-Modellberater",
      privacyProof: "Privacy proof",
      compare: "Alternativen vergleichen",
      contact: "Support kontaktieren",
      refunds: "Rückerstattungen",
    },
    audiences: [
      "Menschen, die private Notizen, Kundenarbeit, Meeting-Notizen, Recherche oder lange Texte auf dem Mac diktieren.",
      "Käufer, die lokale Diktier-Apps, Cloud-Diktat, Datei-Transkription und Apples integrierte Diktierfunktion vergleichen.",
      "Nutzer, die einen kleinen kostenlosen lokalen Modus, eine 7-tägige volle Local-Testphase und optionale Cloud-Fast-Minuten möchten.",
    ],
    facts: [
      "Der öffentliche Mac-Download ist aktuell der wichtigste Launch-Pfad.",
      "Windows-Builds können weiter Updates erhalten, aber neue öffentliche Windows-Downloads bleiben verborgen, bis diese Version breit genug ist.",
      "Local und Cloud Fast sind getrennte Entscheidungen in der App.",
      "Support ist unter support@dictivo.app erreichbar.",
    ],
    windowsSummary:
      "Dictivo ist eine lokal ausgerichtete Diktier-App für Mac und Windows. Der lokale Modus behält Audio auf dem Gerät; optionales Cloud Fast ist für Situationen gedacht, in denen Geschwindigkeit wichtiger ist.",
    windowsFacts: [
      "Öffentliche Downloads gibt es fur macOS und Windows x64.",
      "Der Windows-Installer ist noch nicht Authenticode-signiert; SmartScreen kann daher einen Hinweis zeigen. SHA-256-Prüfsummen stehen in downloads.json.",
    ],
  },
  fr: {
    title: "Dictivo",
    summary:
      "Dictivo est une app de dictée Mac pensée d'abord pour le local. Le mode Local garde l'audio sur l'appareil; Cloud Fast reste optionnel quand la vitesse compte davantage.",
    pagesTitle: "Pages importantes",
    audiencesTitle: "À qui s'adresse Dictivo",
    factsTitle: "Points clés",
    pageLabels: {
      home: "Accueil",
      pricing: "Tarifs",
      privacy: "Confidentialité",
      cloudFast: "Cloud Fast",
      downloads: "Téléchargements",
      macGuide: "Guide des Mac",
      privacyProof: "Preuve de confidentialite",
      compare: "Comparer les alternatives",
      contact: "Contacter le support",
      refunds: "Remboursements",
    },
    audiences: [
      "Les personnes qui dictent des notes privées, du travail client, des comptes rendus, de la recherche ou des textes longs sur Mac.",
      "Les acheteurs qui comparent les apps de dictée locale, les apps cloud, les outils de transcription de fichiers et la dictée intégrée d'Apple.",
      "Les utilisateurs qui veulent un petit mode local gratuit, un essai Local complet de 7 jours et des minutes Cloud Fast optionnelles.",
    ],
    facts: [
      "Le téléchargement Mac public est le principal canal de lancement aujourd'hui.",
      "Les versions Windows peuvent recevoir les mises à jour, mais les nouveaux téléchargements Windows publics restent cachés jusqu'à une disponibilité plus large.",
      "Local et Cloud Fast sont des choix séparés dans l'app.",
      "Le support est disponible à support@dictivo.app.",
    ],
    windowsSummary:
      "Dictivo est une app de dictée pensée d'abord pour le local, sur Mac et Windows. Le mode Local garde l'audio sur l'appareil; Cloud Fast reste optionnel quand la vitesse compte davantage.",
    windowsFacts: [
      "Des téléchargements publics sont disponibles pour macOS et Windows x64.",
      "L'installateur Windows n'est pas encore signé Authenticode; SmartScreen peut afficher un avertissement. Les sommes SHA-256 sont publiées dans downloads.json.",
    ],
  },
  es: {
    title: "Dictivo",
    summary:
      "Dictivo es una app de dictado para Mac con prioridad local. El modo Local mantiene el audio en el dispositivo; Cloud Fast es opcional cuando la velocidad importa más.",
    pagesTitle: "Páginas importantes",
    audiencesTitle: "Para quién es Dictivo",
    factsTitle: "Datos clave",
    pageLabels: {
      home: "Inicio",
      pricing: "Precios",
      privacy: "Privacidad",
      cloudFast: "Cloud Fast",
      downloads: "Descargas",
      macGuide: "Guía de modelos Mac",
      privacyProof: "Prueba de privacidad",
      compare: "Comparar alternativas",
      contact: "Contactar soporte",
      refunds: "Reembolsos",
    },
    audiences: [
      "Personas que dictan notas privadas, trabajo de clientes, notas de reuniones, investigación o textos largos en Mac.",
      "Compradores que comparan apps de dictado local, dictado en la nube, transcripción de archivos y Dictado de Apple.",
      "Usuarios que quieren un modo local pequeño gratis, una prueba Local completa de 7 días y minutos opcionales de Cloud Fast.",
    ],
    facts: [
      "La descarga pública para Mac es el canal principal de lanzamiento hoy.",
      "Las builds de Windows pueden recibir actualizaciones, pero las nuevas descargas públicas de Windows siguen ocultas hasta que esa versión esté lista para más usuarios.",
      "Local y Cloud Fast son decisiones separadas dentro de la app.",
      "El soporte está disponible en support@dictivo.app.",
    ],
    windowsSummary:
      "Dictivo es una app de dictado de escritorio con prioridad local para Mac y Windows. El modo Local mantiene el audio en el dispositivo; Cloud Fast es opcional cuando la velocidad importa más.",
    windowsFacts: [
      "Hay descargas públicas para macOS y Windows x64.",
      "El instalador de Windows aún no tiene firma Authenticode; SmartScreen puede mostrar un aviso. Las sumas SHA-256 están en downloads.json.",
    ],
  },
  it: {
    title: "Dictivo",
    summary:
      "Dictivo è un'app di dettatura per Mac con approccio local-first. Il modo Local mantiene l'audio sul dispositivo; Cloud Fast è opzionale quando la velocità conta di più.",
    pagesTitle: "Pagine importanti",
    audiencesTitle: "Per chi è Dictivo",
    factsTitle: "Fatti chiave",
    pageLabels: {
      home: "Home",
      pricing: "Prezzi",
      privacy: "Privacy",
      cloudFast: "Cloud Fast",
      downloads: "Download",
      macGuide: "Guida ai modelli Mac",
      privacyProof: "Prova privacy",
      compare: "Confronta alternative",
      contact: "Contatta il supporto",
      refunds: "Rimborsi",
    },
    audiences: [
      "Persone che dettano note private, lavoro per clienti, appunti di riunioni, ricerca o testi lunghi su Mac.",
      "Acquirenti che confrontano app di dettatura locale, app cloud, strumenti di trascrizione file e Dettatura di Apple.",
      "Utenti che vogliono una piccola modalità locale gratuita, una prova Local completa di 7 giorni e minuti Cloud Fast opzionali.",
    ],
    facts: [
      "Il download pubblico per Mac è oggi il principale percorso di lancio.",
      "Le build Windows possono ricevere aggiornamenti, ma i nuovi download pubblici per Windows restano nascosti finché la versione non sarà pronta per un lancio più ampio.",
      "Local e Cloud Fast sono scelte separate nell'app.",
      "Il supporto è disponibile a support@dictivo.app.",
    ],
    windowsSummary:
      "Dictivo è un'app di dettatura desktop con priorità locale per Mac e Windows. La modalità Local tiene l'audio sul dispositivo; Cloud Fast è opzionale quando la velocità conta di più.",
    windowsFacts: [
      "I download pubblici sono disponibili per macOS e Windows x64.",
      "L'installer di Windows non è ancora firmato Authenticode; SmartScreen può mostrare un avviso. I checksum SHA-256 sono in downloads.json.",
    ],
  },
  nl: {
    title: "Dictivo",
    summary:
      "Dictivo is een local-first dicteerapp voor Mac. De Local-modus houdt audio op het apparaat; Cloud Fast is optioneel wanneer snelheid belangrijker is.",
    pagesTitle: "Belangrijke pagina's",
    audiencesTitle: "Voor wie Dictivo is",
    factsTitle: "Kernpunten",
    pageLabels: {
      home: "Home",
      pricing: "Prijzen",
      privacy: "Privacy",
      cloudFast: "Cloud Fast",
      downloads: "Downloads",
      macGuide: "Mac-modelgids",
      privacyProof: "Privacybewijs",
      compare: "Alternatieven vergelijken",
      contact: "Support contacteren",
      refunds: "Terugbetalingen",
    },
    audiences: [
      "Mensen die privénotities, klantwerk, vergadernotities, onderzoek of lange teksten op Mac dicteren.",
      "Kopers die lokale dicteerapps, cloud-dictaat, bestandstranscriptie en Apple's ingebouwde Dictation vergelijken.",
      "Gebruikers die een kleine gratis lokale modus, een volledige Local-proef van 7 dagen en optionele Cloud Fast-minuten willen.",
    ],
    facts: [
      "De openbare Mac-download is vandaag het belangrijkste lanceringstraject.",
      "Windows-builds kunnen updates blijven ontvangen, maar nieuwe openbare Windows-downloads blijven verborgen tot die versie klaar is voor bredere lancering.",
      "Local en Cloud Fast zijn aparte keuzes in de app.",
      "Support is bereikbaar via support@dictivo.app.",
    ],
    windowsSummary:
      "Dictivo is een lokaal gerichte desktopdictatie-app voor Mac en Windows. De lokale modus houdt audio op het apparaat; Cloud Fast is optioneel wanneer snelheid belangrijker is.",
    windowsFacts: [
      "Publieke downloads zijn beschikbaar voor macOS en Windows x64.",
      "De Windows-installer is nog niet Authenticode-ondertekend; SmartScreen kan waarschuwen. SHA-256-checksums staan in downloads.json.",
    ],
  },
  pt: {
    title: "Dictivo",
    summary:
      "Dictivo é um app de ditado para Mac com prioridade local. O modo Local mantém o áudio no dispositivo; Cloud Fast é opcional quando velocidade importa mais.",
    pagesTitle: "Páginas importantes",
    audiencesTitle: "Para quem é o Dictivo",
    factsTitle: "Fatos principais",
    pageLabels: {
      home: "Início",
      pricing: "Preços",
      privacy: "Privacidade",
      cloudFast: "Cloud Fast",
      downloads: "Downloads",
      macGuide: "Guia de modelos Mac",
      privacyProof: "Prova de privacidade",
      compare: "Comparar alternativas",
      contact: "Contatar suporte",
      refunds: "Reembolsos",
    },
    audiences: [
      "Pessoas que ditam notas privadas, trabalho de clientes, notas de reunião, pesquisa ou textos longos no Mac.",
      "Compradores que comparam apps de ditado local, ditado na nuvem, transcrição de arquivos e o Dictation da Apple.",
      "Usuários que querem um pequeno modo local grátis, um teste Local completo de 7 dias e minutos Cloud Fast opcionais.",
    ],
    facts: [
      "O download público para Mac é hoje o principal caminho de lançamento.",
      "Builds do Windows ainda podem receber atualizações, mas novos downloads públicos do Windows ficam ocultos até essa versão estar pronta para um lançamento mais amplo.",
      "Local e Cloud Fast são escolhas separadas dentro do app.",
      "O suporte está disponível em support@dictivo.app.",
    ],
    windowsSummary:
      "Dictivo é um app de ditado para desktop com prioridade local, para Mac e Windows. O modo Local mantém o áudio no dispositivo; Cloud Fast é opcional quando a velocidade importa mais.",
    windowsFacts: [
      "Há downloads públicos para macOS e Windows x64.",
      "O instalador do Windows ainda não tem assinatura Authenticode; o SmartScreen pode alertar. Os checksums SHA-256 estão em downloads.json.",
    ],
  },
  zh: {
    title: "Dictivo",
    summary:
      "Dictivo 是一款本地优先的 Mac 听写应用。Local 模式把音频留在本机；当用户更看重速度时，可以选择 Cloud Fast。",
    pagesTitle: "重要页面",
    audiencesTitle: "Dictivo 适合谁",
    factsTitle: "关键信息",
    pageLabels: {
      home: "首页",
      pricing: "价格",
      privacy: "隐私",
      cloudFast: "Cloud Fast",
      downloads: "下载",
      macGuide: "Mac 机型指南",
      privacyProof: "隐私说明",
      compare: "对比替代品",
      contact: "联系支持",
      refunds: "退款",
    },
    audiences: [
      "在 Mac 上听写私人笔记、客户工作、会议记录、研究笔记或长文的人。",
      "正在比较本地听写、云端听写、文件转录工具和 Apple 内置听写的购买者。",
      "想要长期免费的 Tiny 本地模式、7 天完整 Local 试用和可选 Cloud Fast 分钟数的用户。",
    ],
    facts: [
      "当前公开发布以 Mac 下载为主。",
      "Windows 版本仍可接收更新，但新的公开 Windows 下载会等到该版本更成熟后再开放。",
      "Local 和 Cloud Fast 是应用里的两个独立选择。",
      "售后支持邮箱是 support@dictivo.app。",
    ],
    windowsSummary:
      "Dictivo 是一款本地优先的桌面听写应用，支持 Mac 与 Windows。Local 模式让音频留在设备上；需要速度时可选用 Cloud Fast。",
    windowsFacts: [
      "macOS 与 Windows x64 均已提供公开下载。",
      "Windows 安装包暂未进行 Authenticode 代码签名，SmartScreen 可能提示「未知发布者」；SHA-256 校验值见 downloads.json。",
    ],
  },
  ja: {
    title: "Dictivo",
    summary:
      "Dictivo はローカル優先の Mac 向け音声入力アプリです。Local モードでは音声を端末内に残し、速度を優先したい場面では任意で Cloud Fast を使えます。",
    pagesTitle: "重要なページ",
    audiencesTitle: "Dictivo が向いている人",
    factsTitle: "主な情報",
    pageLabels: {
      home: "ホーム",
      pricing: "価格",
      privacy: "プライバシー",
      cloudFast: "Cloud Fast",
      downloads: "ダウンロード",
      macGuide: "Mac モデルガイド",
      privacyProof: "プライバシー説明",
      compare: "代替アプリ比較",
      contact: "サポートに連絡",
      refunds: "返金",
    },
    audiences: [
      "Mac で個人的なメモ、クライアントワーク、会議メモ、調査メモ、長文を音声入力する人。",
      "ローカル音声入力、クラウド音声入力、ファイル文字起こし、Apple の内蔵音声入力を比較している購入者。",
      "小さな無料ローカルモード、7 日間の完全 Local トライアル、任意の Cloud Fast 分数が欲しいユーザー。",
    ],
    facts: [
      "現在の公開ローンチは Mac ダウンロードが中心です。",
      "Windows ビルドは更新を受け取れますが、新規の公開 Windows ダウンロードは広く出せる状態になるまで非表示です。",
      "Local と Cloud Fast はアプリ内で別々に選べます。",
      "サポートは support@dictivo.app で受け付けています。",
    ],
    windowsSummary:
      "Dictivo は Mac と Windows に対応した、ローカル優先のデスクトップ音声入力アプリです。Local モードでは音声がデバイスに残り、速度が必要なときだけ Cloud Fast を選べます。",
    windowsFacts: [
      "macOS と Windows x64 の両方で公開ダウンロードを提供しています。",
      "Windows インストーラーはまだ Authenticode 署名前のため、SmartScreen が警告を表示する場合があります。SHA-256 は downloads.json に掲載しています。",
    ],
  },
  ko: {
    title: "Dictivo",
    summary:
      "Dictivo는 로컬 우선 Mac 받아쓰기 앱입니다. Local 모드는 오디오를 기기에 남기고, 속도가 더 중요할 때 선택적으로 Cloud Fast를 사용할 수 있습니다.",
    pagesTitle: "중요 페이지",
    audiencesTitle: "Dictivo가 맞는 사용자",
    factsTitle: "핵심 정보",
    pageLabels: {
      home: "홈",
      pricing: "가격",
      privacy: "개인정보",
      cloudFast: "Cloud Fast",
      downloads: "다운로드",
      macGuide: "Mac 모델 가이드",
      privacyProof: "개인정보 설명",
      compare: "대안 비교",
      contact: "지원 문의",
      refunds: "환불",
    },
    audiences: [
      "Mac에서 개인 메모, 고객 업무, 회의 메모, 리서치 메모, 긴 글을 받아쓰는 사람.",
      "로컬 받아쓰기 앱, 클라우드 받아쓰기, 파일 전사 도구, Apple 기본 받아쓰기를 비교하는 구매자.",
      "작은 무료 로컬 모드, 7일 전체 Local 체험, 선택형 Cloud Fast 시간을 원하는 사용자.",
    ],
    facts: [
      "현재 공개 출시는 Mac 다운로드가 중심입니다.",
      "Windows 빌드는 계속 업데이트를 받을 수 있지만, 신규 공개 Windows 다운로드는 더 넓은 출시 준비가 될 때까지 숨겨져 있습니다.",
      "Local과 Cloud Fast는 앱 안에서 따로 선택할 수 있습니다.",
      "지원은 support@dictivo.app 으로 받을 수 있습니다.",
    ],
    windowsSummary:
      "Dictivo는 Mac과 Windows를 지원하는 로컬 우선 데스크톱 받아쓰기 앱입니다. Local 모드는 오디오를 기기에 남기고, 속도가 필요할 때만 Cloud Fast를 선택할 수 있습니다.",
    windowsFacts: [
      "macOS와 Windows x64 모두 공개 다운로드를 제공합니다.",
      "Windows 설치 파일은 아직 Authenticode 서명이 없어 SmartScreen 경고가 표시될 수 있습니다. SHA-256 체크섬은 downloads.json에 있습니다.",
    ],
  },
};

function llmsCopy(currentCode = "en") {
  return LLMS_LABELS[currentCode] || LLMS_LABELS.en;
}

// English only: prices and license terms from LOCAL_OFFER, one sentence per mode, and the
// questions this site is tracked on in AI answers, each mapped to the English page that answers it.
function renderLlmsEnglishFacts() {
  const price = (amount) => priceText(amount, "en");
  const offline = offlineDictationGuideCopy("en").navLabel;
  const prices = [
    llmsLocalPriceLine(),
    `The Local license is perpetual for the version you buy, includes ${LOCAL_OFFER.includedUpdateMonths} months of updates and new local models, and covers up to ${LOCAL_OFFER.personalDevices} personal devices.`,
    `Update renewal after the first year is optional at ${price("renewal")} a year; without it, the purchased version keeps working.`,
    `Free: the Tiny local model is free forever, and new installs include a ${LOCAL_OFFER.trialDays}-day full Local trial with every local model, without a card or Dictivo account.`,
    "Purchases have a 14-day no-questions refund.",
    `Cloud Fast is a separate, optional add-on at ${price("cloudFast")} a month.`,
    `Dictivo for Mac is also on the Mac App Store: ${MAC_APP_STORE_URL}. Purchases in that edition go through Apple; a license key bought on dictivo.app does not unlock it.`,
  ];
  const modes = [
    "Local: after a local model is installed, dictation audio is transcribed on the device, and Dictivo does not send Local dictation audio to a transcription server.",
    "Cloud Fast: an optional speed mode that uploads only the selected recording for remote transcription.",
  ];
  const questions = [
    ["Which Mac dictation apps work offline and keep recordings on the device?", offline, offlineDictationGuideUrl("en")],
    ["Which Mac dictation apps are one-time purchases, and what do they cost?", `${offline}: price table`, `${offlineDictationGuideUrl("en")}#offline-guide-table`],
    ["Which Mac dictation apps process speech locally in Japanese, German or Chinese?", `${offline} (each language's llms.txt lists its translated guide)`, offlineDictationGuideUrl("en")],
    ["Which Windows dictation apps transcribe locally without uploading recordings?", OFFLINE_DICTATION_WINDOWS_GUIDE_COPY.navLabel, offlineDictationWindowsGuideUrl()],
    ["Which dictation apps work on both Mac and Windows with a one-time license?", oneTimeLicenseGuideCopyForRender().navLabel, oneTimeLicenseGuideUrl()],
    ["Which speech-to-text app fits my Mac workflow?", speechToTextMacGuideCopyForRender().navLabel, speechToTextMacGuideUrl()],
    ["Which Mac dictation apps have no subscription?", noSubscriptionGuideCopyForRender().navLabel, noSubscriptionGuideUrl()],
    ["What is a local alternative to Wispr Flow?", "Wispr Flow alternative", localizedCompareUrl("en", "wispr-flow-alternative")],
    ["Is there a one-time-purchase alternative to Superwhisper or MacWhisper?", "Superwhisper alternative", localizedCompareUrl("en", "superwhisper-alternative"), ["MacWhisper alternative", localizedCompareUrl("en", "macwhisper-alternative")]],
    ["How can I check whether a dictation app sends my audio to a server?", "Network test", localizedTrustUrl("en", "privacy/local-dictation-network-test")],
    ["Does Dictivo upload my audio, and what is the difference between Local and Cloud Fast?", "Audio path", localizedTrustUrl("en", "privacy/where-dictation-audio-goes")],
    ["What does Dictivo Local cost, and what happens after the included updates end?", PRICING_PAGE_COPY.en.navLabel, pricingUrl("en")],
    ["What has Dictivo actually measured in its Mac dictation benchmark?", BENCHMARK_METHOD_GUIDE_COPY.navLabel, benchmarkMethodGuideUrl()],
    ["Why is built-in Mac dictation not working, and what should I check first?", macDictationNotWorkingCopyForRender().navLabel, macDictationNotWorkingUrl()],
    ["What is the Mac dictation keyboard shortcut, and how do I change it?", macDictationShortcutCopyForRender().navLabel, macDictationShortcutUrl()],
    ["Why is Windows voice typing (Win+H) not working, and does Windows 11 dictation work offline?", windowsVoiceTypingCopyForRender().navLabel, windowsVoiceTypingUrl()],
    ["How much does Dragon cost, and can you still buy Dragon for Mac?", dragonPricingCopyForRender().navLabel, dragonPricingUrl()],
    ["What do Wispr Flow's plans cost, and what does the free plan include?", wisprFlowPricingCopyForRender().navLabel, wisprFlowPricingUrl()],
    ["Which dictation software is free, works offline, or runs on Windows as well as Mac?", bestDictationSoftwareCopyForRender().navLabel, bestDictationSoftwareUrl()],
    ["How can I dictate prompts into Claude Code or Cursor on a Mac?", claudeCodeGuideCopyForRender().navLabel, claudeCodeGuideUrl()],
    ...readyDocsEntriesForRender().map((entry) => [entry.llmsQuestion, entry.navLabel, docsUrl(entry.slug)]),
  ];
  return `
## Prices and license

${prices.map((item) => `- ${item}`).join("\n")}

## Local and Cloud Fast

${modes.map((item) => `- ${item}`).join("\n")}

## Questions and the pages that answer them

${questions.map(([question, label, url, extra]) => `- ${question} → [${label}](${url})${extra ? `, [${extra[0]}](${extra[1]})` : ""}`).join("\n")}
`;
}

function renderLlmsTxt(currentCode = "en") {
  const copy = llmsCopy(currentCode);
  const compare = compareCopy(currentCode);
  const ui = trustUiCopy(currentCode);
  const summaryText = hasWindowsRelease && copy.windowsSummary ? copy.windowsSummary : copy.summary;
  const factsList =
    hasWindowsRelease && copy.windowsFacts ? [...copy.windowsFacts, ...copy.facts.slice(2)] : copy.facts;
  const pages = [
    [copy.pageLabels.home, localeUrl(currentCode)],
    [FILM_COPY[currentCode].link, `${BASE_URL}${PRODUCT_FILM.path}`],
    [copy.pageLabels.pricing, pricingUrl(currentCode)],
    [copy.pageLabels.privacy, `${localeUrl(currentCode)}#privacy`],
    [copy.pageLabels.cloudFast, `${localeUrl(currentCode)}#cloud-fast`],
    [copy.pageLabels.downloads, `${localeUrl(currentCode)}#downloads`],
    [copy.pageLabels.macGuide, macGuideUrl(currentCode)],
    [BENCHMARK_METHOD_GUIDE_COPY.navLabel, benchmarkMethodGuideUrl()],
    // /ja/llms.txt lists the Japanese speech-to-text guide instead of the English one once it is built.
    currentCode === "ja" && JA_SPEECH_GUIDE_READY
      ? [jaSpeechToTextMacGuideCopyForRender().navLabel, speechToTextMacGuideUrl("ja")]
      : [speechToTextMacGuideCopyForRender().navLabel, speechToTextMacGuideUrl()],
    ...(currentCode === "en" ? [[noSubscriptionGuideCopyForRender().navLabel, noSubscriptionGuideUrl()]] : []),
    [OFFLINE_DICTATION_WINDOWS_GUIDE_COPY.navLabel, offlineDictationWindowsGuideUrl()],
    ...(currentCode === "en" ? [[oneTimeLicenseGuideCopyForRender().navLabel, oneTimeLicenseGuideUrl()]] : []),
    ...(currentCode === "en"
      ? [
          [macDictationNotWorkingCopyForRender().navLabel, macDictationNotWorkingUrl()],
          [macDictationShortcutCopyForRender().navLabel, macDictationShortcutUrl()],
          [windowsVoiceTypingCopyForRender().navLabel, windowsVoiceTypingUrl()],
          [dragonPricingCopyForRender().navLabel, dragonPricingUrl()],
          [wisprFlowPricingCopyForRender().navLabel, wisprFlowPricingUrl()],
          [bestDictationSoftwareCopyForRender().navLabel, bestDictationSoftwareUrl()],
          [claudeCodeGuideCopyForRender().navLabel, claudeCodeGuideUrl()],
          [DOCS_INDEX_COPY.navLabel, docsUrl()],
          ...readyDocsEntriesForRender().map((entry) => [entry.navLabel, docsUrl(entry.slug)]),
        ]
      : []),
    [MEDIA_KIT_COPY.navLabel, mediaKitUrl()],
    [copy.pageLabels.privacyProof, privacyProofUrl(currentCode)],
    [offlineDictationGuideCopy(currentCode).navLabel, offlineDictationGuideUrl(currentCode)],
    ...(currentCode === "de" ? [[deNoSubscriptionGuideCopyForRender().navLabel, noSubscriptionGuideUrl("de")]] : []),
    ...(currentCode === "ja"
      ? [
          [JA_MAC_DICTATION_TROUBLESHOOTING_COPY.navLabel, jaMacDictationTroubleshootingUrl()],
          [jaMacDictationShortcutCopyForRender().navLabel, jaMacDictationShortcutUrl()],
          ...(JA_NO_SUBSCRIPTION_GUIDE_READY ? [[jaNoSubscriptionGuideCopyForRender().navLabel, noSubscriptionGuideUrl("ja")]] : []),
        ]
      : []),
    [ui.footer.audioPath, localizedTrustUrl(currentCode, "privacy/where-dictation-audio-goes")],
    [ui.footer.networkTest, localizedTrustUrl(currentCode, "privacy/local-dictation-network-test")],
    [copy.pageLabels.compare, localizedCompareUrl(currentCode)],
    [copy.pageLabels.contact, `${BASE_URL}/contact/`],
    [copy.pageLabels.refunds, `${BASE_URL}/refund/`],
  ];
  const comparisonPages = COMPARE_PAGES.map((page) => [
    currentCode === "en" ? page.title.replace(" (2026)", "") : localizedCompareTitle(page, compare),
    localizedCompareUrl(currentCode, page.slug),
  ]);

  return `# ${copy.title}

${summaryText}

## ${copy.pagesTitle}

${pages.map(([label, url]) => `- [${label}](${url})`).join("\n")}

## ${copy.pageLabels.compare}

${comparisonPages.map(([label, url]) => `- [${label}](${url})`).join("\n")}

## ${copy.audiencesTitle}

${copy.audiences.map((item) => `- ${item}`).join("\n")}

## ${copy.factsTitle}

${factsList.map((item) => `- ${item}`).join("\n")}
${currentCode === "en" ? renderLlmsEnglishFacts() : ""}`;
}

function renderRedirects() {
  const macDownloadRedirect = downloadUrl("macos", "legacy_mac_route");
  const windowsExeUrl = hasWindowsRelease ? downloadUrl("windows", "legacy_windows_route") : "/#downloads";
  const windowsMsiUrl = hasWindowsRelease ? downloadUrl("windows", "legacy_windows_msi", { artifact: "msi" }) : "/#downloads";
  return `/data/* /404.html 404
/scripts/* /404.html 404
/tmp/* /404.html 404
/README.md /404.html 404
/wrangler.toml /404.html 404
/.git/* /404.html 404
/.github/* /404.html 404
/cloud-fast /#cloud-fast 302
/cloud-fast.html /#cloud-fast 302
/download /#downloads 302
/download/ /#downloads 302
/download/mac ${macDownloadRedirect} 302
/download/windows ${windowsExeUrl} 302
/download/windows-msi ${windowsMsiUrl} 302
/downloads/Dictivo-macOS-universal.dmg ${macDownloadRedirect} 302
/downloads/Dictivo-Windows-x64.exe ${windowsExeUrl} 302
/downloads/Dictivo-Windows-x64.msi ${windowsMsiUrl} 302
/privacy /privacy/ 301
/privacy.html /privacy/ 301
/privacy/where-dictation-audio-goes.html /privacy/where-dictation-audio-goes/ 301
/privacy/local-dictation-network-test.html /privacy/local-dictation-network-test/ 301
/terms /terms/ 301
/terms.html /terms/ 301
/refund /refund/ 301
/refund.html /refund/ 301
/contact /contact/ 301
/contact.html /contact/ 301
/about /about/ 301
/about.html /about/ 301
/security /security/ 301
/security.html /security/ 301
/changelog /changelog/ 301
/changelog.html /changelog/ 301
/assets/dictivo-cinematic-demo.mp4 ${PRODUCT_FILM.video} 301
${RETIRED_FILM_URLS.map(([from, to]) => `${from} ${to} 301`).join("\n")}
/checkout/local ${localCheckoutTarget} 302
/checkout/cloud-fast ${cloudFastCheckoutTarget} 302
/checkout/local-renewal ${localRenewalCheckoutTarget} 302
/billing ${BILLING_TARGET} 302
/billing/ ${BILLING_TARGET} 302
`;
}

function renderNotFound() {
  return renderLayout({
    lang: "en",
    noindex: true,
    title: "Page not found · Dictivo",
    description: "This Dictivo page is not available.",
    head: [unverifiedAssetTags()],
    skip: { href: "#not-found", label: "Skip to content" },
    header: renderHeader("en", HOME_COPY.en),
    footer: renderFooterOnly(),
    main: `<main class="doc-page" id="not-found">
      <h1>Page not found</h1>
      <p class="doc-lede">The page you requested is not available. Start from Dictivo home to compare plans, privacy options, and downloads.</p>
      <section class="doc-section" aria-labelledby="not-found-next">
        <h2 id="not-found-next">Continue with Dictivo</h2>
        <p><a href="/">Go to the Dictivo homepage</a></p>
      </section>
    </main>`,
  });
}

function renderTrustPage(sourcePage, currentCode = "en") {
  const page = localizedTrustPage(sourcePage, currentCode);
  const locale = localeByCode(currentCode);
  const t = HOME_COPY[currentCode];
  const ui = trustUiCopy(currentCode);
  const pageUrl = hasLocalizedTrustPage(sourcePage) ? localizedTrustUrl(currentCode, sourcePage.slug) : trustUrl(sourcePage.slug);
  const pageId = sourcePage.slug.replaceAll("/", "-");
  const headerOptions = hasLocalizedTrustPage(sourcePage)
    ? { hrefForLocale: (item) => localizedTrustPath(item.code, sourcePage.slug) }
    : {};
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.title,
      url: pageUrl,
      description: page.metaDescription,
      inLanguage: locale.htmlLang,
      isPartOf: {
        "@type": "WebSite",
        name: "Dictivo",
        url: `${BASE_URL}/`,
      },
    },
    organizationSchema(),
  ];
  if (page.lastModified) schema[0].dateModified = page.lastModified;
  if (["privacy/where-dictation-audio-goes", "privacy/local-dictation-network-test"].includes(sourcePage.slug)) {
    Object.assign(schema[0], publicationDates(sourcePage.slug, currentCode, page.lastModified));
  }
  if (page.faqs?.length) {
    schema.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale.htmlLang,
      mainEntity: page.faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    });
  }

  const sectionHtml = page.sections
    .map(
      (section, index) => `<section class="doc-section"${section.id ? ` id="${attr(section.id)}"` : ""} aria-labelledby="${attr(`${pageId}-${index + 1}`)}">
        <h2 id="${attr(`${pageId}-${index + 1}`)}">${html(section.title)}</h2>
        ${(section.paragraphs || []).map((paragraph) => `<p>${html(paragraph)}</p>`).join("\n        ")}
        ${section.bullets ? `<ul>
          ${section.bullets.map((item) => `<li>${html(item)}</li>`).join("\n          ")}
        </ul>` : ""}
      </section>`,
    )
    .join("\n\n      ");
  const faqHtml = page.faqs?.length
    ? `<section class="doc-section" aria-labelledby="${attr(`${pageId}-faq`)}">
        <h2 id="${attr(`${pageId}-faq`)}">${html(ui.faqTitle)}</h2>
        <div class="faq-grid">
        ${page.faqs
          .map(
            ([question, answer]) => `<details class="faq-item">
          <summary>
            <span class="faq-question">${html(question)}</span>
            <span class="faq-toggle" aria-hidden="true">+</span>
          </summary>
          <div class="faq-answer">
            <p class="faq-answer-body">${html(answer)}</p>
          </div>
        </details>`,
          )
          .join("\n        ")}
        </div>
      </section>`
    : "";
  const updatedHtml = page.lastModified
    ? `<p class="doc-meta">${html(ui.lastUpdated)} <time datetime="${attr(page.lastModified)}">${html(formatLocalizedDate(page.lastModified, currentCode))}</time></p>`
    : "";
  const relatedHtml = page.relatedLinks?.length
    ? `<section class="doc-section" aria-labelledby="${attr(`${pageId}-related`)}">
        <h2 id="${attr(`${pageId}-related`)}">${html(ui.relatedTitle)}</h2>
        <ul>
          ${page.relatedLinks.map((item) => `<li><a href="${attr(localizeTrustHref(item.href, currentCode))}">${html(item.label)}</a></li>`).join("\n          ")}
        </ul>
      </section>`
    : "";

  return renderLayout({
    lang: locale.htmlLang,
    title: page.metaTitle,
    description: page.metaDescription,
    head: [
      socialMeta({ title: page.metaTitle, description: page.metaDescription, url: pageUrl, htmlLang: locale.htmlLang }),
      trustHreflangTags(sourcePage, currentCode),
      assetTags(),
      `<script type="application/ld+json">${JSON.stringify(schema)}</script>`,
    ],
    skip: { href: `#${pageId}`, label: `Skip to ${page.eyebrow.toLowerCase()}` },
    header: renderHeader(currentCode, t, headerOptions),
    footer: renderFooterOnly(currentCode),
    main: `<main class="doc-page" id="${attr(pageId)}">
      <h1>${html(page.title)}</h1>
      <p class="doc-lede">${html(page.lede)}</p>
      ${updatedHtml}

      ${sectionHtml}
      ${faqHtml}
      ${relatedHtml}
    </main>`,
  });
}

// The bare pages of the Mac App Store edition, /privacy/mac-app-store/ (data/mas-privacy-page.mjs)
// and /support/mac-app-store/ (data/mas-support-page.mjs), are bare on purpose: App Review opens
// them, so they do not use renderLayout() and have no shared head, header, footer, skip link,
// site.js or JSON-LD. Each links only to the targets in its own allow list. Every address sits
// inside email_off, as in security.html, so the edge's email obfuscation adds no script.
const BARE_PAGE_EMAIL = "support@dictivo.app";

function barePageInline(text, { path, links }) {
  const out = escapeHtml(text)
    .replaceAll(BARE_PAGE_EMAIL, `<!--email_off--><a href="mailto:${BARE_PAGE_EMAIL}">${BARE_PAGE_EMAIL}</a><!--/email_off-->`)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, label, href) => {
      if (!links.includes(href)) throw new Error(`${path}: link target ${href} is not allowed`);
      return `<a href="${attr(href)}">${label}</a>`;
    })
    .replace(/`([^`]+)`/g, "<code>$1</code>");
  if (/[`[\]]/.test(out)) throw new Error(`${path}: unparsed markup in ${JSON.stringify(text)}`);
  return out;
}

// page: { title, metaDescription, intro, sections: [{ title, blocks }] }. A block is { p }, { ul }
// (a list of sentences) or { qa } (a list of { q, a }: the question in <strong>, then the answer).
function renderBarePage({ page, path, lastmod, links, idPrefix }) {
  const inline = (text) => barePageInline(text, { path, links });
  const renderBlock = (block) => {
    if (block.ul) {
      return `<ul>
          ${block.ul.map((item) => `<li>${inline(item)}</li>`).join("\n          ")}
        </ul>`;
    }
    if (block.qa) {
      return `<ul>
          ${block.qa.map(({ q, a }) => `<li><strong>${inline(q)}</strong> ${inline(a)}</li>`).join("\n          ")}
        </ul>`;
    }
    if (typeof block.p !== "string") throw new Error(`${path}: unknown block ${JSON.stringify(block)}`);
    return `<p>${inline(block.p)}</p>`;
  };
  const sections = page.sections
    .map((section, index) => {
      const id = `${idPrefix}-${index + 1}`;
      const blocks = section.blocks.map(renderBlock).join("\n        ");
      return `<section class="doc-section" aria-labelledby="${id}">
        <h2 id="${id}">${html(section.title)}</h2>
        ${blocks}
      </section>`;
    })
    .join("\n\n      ");
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${html(page.title)}</title>
    <meta name="description" content="${attr(page.metaDescription)}" />
    <link rel="canonical" href="${attr(`${BASE_URL}${path}`)}" />
    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="/assets/site.css?v=local" />
  </head>
  <body>
    <main class="doc-page">
      <h1>${html(page.title)}</h1>
      <p class="doc-meta">${html(trustUiCopy("en").lastUpdated)} <time datetime="${attr(lastmod)}">${html(formatLocalizedDate(lastmod, "en"))}</time></p>
      <p class="doc-lede">${html(page.intro)}</p>

      ${sections}
    </main>
  </body>
</html>
`;
}

function renderMasPrivacyPage() {
  return renderBarePage({ page: MAS_PRIVACY_PAGE, path: MAS_PRIVACY_PATH, lastmod: MAS_PRIVACY_LASTMOD, links: MAS_PRIVACY_LINKS, idPrefix: "mas-privacy" });
}

function renderMasSupportPage() {
  return renderBarePage({ page: MAS_SUPPORT_PAGE, path: MAS_SUPPORT_PATH, lastmod: MAS_SUPPORT_LASTMOD, links: MAS_SUPPORT_LINKS, idPrefix: "mas-support" });
}

function privacyProofCopy(currentCode = "en") {
  return PRIVACY_PROOF_COPY[currentCode] || PRIVACY_PROOF_COPY.en;
}

function renderPrivacyProofSchema(currentCode, copy) {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: copy.title,
      url: privacyProofUrl(currentCode),
      description: copy.metaDescription,
      dateModified: PRIVACY_PROOF_LASTMOD,
      isPartOf: {
        "@type": "WebSite",
        name: "Dictivo",
        url: `${BASE_URL}/`,
      },
      about: [
        "local dictation",
        "desktop privacy",
        "speech to text",
        "Cloud Fast",
        "Mac dictation app",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: copy.faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        homeBreadcrumb(currentCode),
        { "@type": "ListItem", position: 2, name: copy.navLabel, item: privacyProofUrl(currentCode) },
      ],
    },
  ];
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

function renderPrivacyProofPage(currentCode = "en") {
  const locale = localeByCode(currentCode);
  const t = HOME_COPY[currentCode];
  const copy = privacyProofCopy(currentCode);
  const sectionHtml = copy.sections
    .map(
      (section, index) => `<section class="doc-section" aria-labelledby="${attr(`privacy-proof-${index + 1}`)}">
        <h2 id="${attr(`privacy-proof-${index + 1}`)}">${html(section.title)}</h2>
        ${(section.paragraphs || []).map((paragraph) => `<p>${html(paragraph)}</p>`).join("\n        ")}
        ${section.bullets ? `<ul>
          ${section.bullets.map((item) => `<li>${html(item)}</li>`).join("\n          ")}
        </ul>` : ""}
      </section>`,
    )
    .join("\n\n      ");
  const faqHtml = copy.faqs
    .map(
      ([question, answer]) => `<details class="faq-item">
          <summary>
            <span class="faq-question">${html(question)}</span>
            <span class="faq-toggle" aria-hidden="true">+</span>
          </summary>
          <div class="faq-answer">
            <p class="faq-answer-body">${html(answer)}</p>
          </div>
        </details>`,
    )
    .join("\n        ");

  return renderLayout({
    lang: locale.htmlLang,
    title: copy.metaTitle,
    description: copy.metaDescription,
    head: [
      socialMeta({ title: copy.metaTitle, description: copy.metaDescription, url: privacyProofUrl(currentCode), htmlLang: locale.htmlLang, type: "article" }),
      privacyProofHreflangTags(currentCode),
      assetTags(),
      renderPrivacyProofSchema(currentCode, copy),
    ],
    skip: { href: "#privacy-proof", label: copy.navLabel },
    header: renderHeader(currentCode, t, { hrefForLocale: (item) => privacyProofPath(item.code) }),
    footer: renderFooterOnly(currentCode),
    main: `<main class="doc-page" id="privacy-proof">
      <h1>${html(copy.title)}</h1>
      <p class="doc-lede">${html(copy.lede)}</p>

      <section class="doc-section" aria-labelledby="privacy-proof-answer">
        <h2 id="privacy-proof-answer">${html(copy.answerTitle)}</h2>
        <p>${html(copy.answer)}</p>
      </section>

      ${sectionHtml}

      <section class="doc-section" aria-labelledby="privacy-proof-faq">
        <h2 id="privacy-proof-faq">${html(copy.faqTitle)}</h2>
        <div class="faq-grid">
        ${faqHtml}
        </div>
      </section>
    </main>`,
  });
}

// ISO dates compare correctly as strings.
function latestDate(...dates) {
  return dates.filter(Boolean).sort().at(-1);
}

function compareHubLastmod(code) {
  // The hub embeds page-specific titles and descriptions from these overrides.
  const localizedDates = COMPARE_PAGES
    .filter((page) => page.localizedCopy?.[code])
    .map((page) => compareLastUpdated(page, code));
  return latestDate(COMPARE_HUB_GUIDANCE_LASTMOD, COMPARE_HUB_LOCALE_LASTMOD[code], ...localizedDates);
}

// True when page copy names a Dictivo price through a placeholder; such pages report at least
// PRICING_LASTMOD in the sitemap, so the deploy's IndexNow step resubmits them after a price change.
const showsPrice = (copy) => JSON.stringify(copy).includes("{{price.");

function renderSitemap() {
  const alternates = LOCALES.map(
    (locale) => `    <xhtml:link rel="alternate" hreflang="${locale.htmlLang}" href="${localeUrl(locale.code)}" />`,
  ).join("\n");
  const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${localeUrl("en")}" />`;
  const homepageEntries = LOCALES.map(
    (locale) => `  <url>
    <loc>${localeUrl(locale.code)}</loc>
    <lastmod>${latestDate(release.updatedAt, HOME_CONVERSION_LASTMOD, HOME_CONVERSION_LOCALE_LASTMOD[locale.code], HOME_SHARED_CONTENT_LASTMOD, WINDOWS_INSTALL_ENTRY_LASTMOD, WINDOWS_INSTALL_HELP_LASTMOD, PRODUCT_FILM.lastmod, PRICING_LASTMOD)}</lastmod>
${alternates}
${xDefault}
    <priority>${locale.code === "en" ? "1.0" : "0.9"}</priority>
  </url>`,
  ).join("\n");
  const macGuideAlternates = LOCALES.map(
    (locale) => `    <xhtml:link rel="alternate" hreflang="${locale.htmlLang}" href="${macGuideUrl(locale.code)}" />`,
  ).join("\n");
  const macGuideXDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${macGuideUrl("en")}" />`;
  const macGuideEntries = LOCALES.map(
    (locale) => `  <url>
    <loc>${macGuideUrl(locale.code)}</loc>
    <lastmod>${MAC_ADVISOR_LASTMOD}</lastmod>
${macGuideAlternates}
${macGuideXDefault}
    <priority>${locale.code === "en" ? "0.8" : "0.75"}</priority>
  </url>`,
  ).join("\n");
  const privacyProofAlternates = LOCALES.map(
    (locale) => `    <xhtml:link rel="alternate" hreflang="${locale.htmlLang}" href="${privacyProofUrl(locale.code)}" />`,
  ).join("\n");
  const privacyProofXDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${privacyProofUrl("en")}" />`;
  const privacyProofEntries = LOCALES.map(
    (locale) => `  <url>
    <loc>${privacyProofUrl(locale.code)}</loc>
    <lastmod>${PRIVACY_PROOF_LASTMOD}</lastmod>
${privacyProofAlternates}
${privacyProofXDefault}
    <priority>${locale.code === "en" ? "0.85" : "0.8"}</priority>
  </url>`,
  ).join("\n");
  const offlineGuideAlternates = LOCALES.map(
    (locale) => `    <xhtml:link rel="alternate" hreflang="${locale.htmlLang}" href="${offlineDictationGuideUrl(locale.code)}" />`,
  ).join("\n");
  const offlineGuideXDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${offlineDictationGuideUrl("en")}" />`;
  const offlineGuideEntries = LOCALES.map(
    (locale) => `  <url>
    <loc>${offlineDictationGuideUrl(locale.code)}</loc>
    <lastmod>${latestDate(offlineDictationGuideLastmod(locale.code), offlineDictationGuideCopy(locale.code).priceHeaders && PRICING_LASTMOD)}</lastmod>
${offlineGuideAlternates}
${offlineGuideXDefault}
    <priority>${locale.code === "en" ? "0.85" : "0.8"}</priority>
  </url>`,
  ).join("\n");
  const benchmarkMethodEntry = `  <url>
    <loc>${benchmarkMethodGuideUrl()}</loc>
    <lastmod>${BENCHMARK_METHOD_GUIDE_LASTMOD}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${benchmarkMethodGuideUrl()}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${benchmarkMethodGuideUrl()}" />
    <priority>0.8</priority>
  </url>`;
  const speechToTextMacGuideAlternates = translatedGuideSitemapAlternates(SPEECH_TO_TEXT_MAC_GUIDE_PATHS);
  const noSubscriptionGuideAlternates = translatedGuideSitemapAlternates(NO_SUBSCRIPTION_GUIDE_PATHS);
  const speechToTextMacGuideEntry = `  <url>
    <loc>${speechToTextMacGuideUrl()}</loc>
    <lastmod>${latestDate(SPEECH_TO_TEXT_MAC_GUIDE_LASTMOD, PRICING_LASTMOD)}</lastmod>
${speechToTextMacGuideAlternates}
    <priority>0.85</priority>
  </url>`;
  const noSubscriptionGuideEntry = `  <url>
    <loc>${noSubscriptionGuideUrl()}</loc>
    <lastmod>${latestDate(NO_SUBSCRIPTION_GUIDE_LASTMOD, PRICING_LASTMOD)}</lastmod>
${noSubscriptionGuideAlternates}
    <priority>0.85</priority>
  </url>`;
  // The Japanese twins (Batch B3, once built) and the German no-subscription guide follow the
  // English entries.
  const translatedAnswerGuideEntries = [
    JA_SPEECH_GUIDE_READY ? `  <url>
    <loc>${speechToTextMacGuideUrl("ja")}</loc>
    <lastmod>${latestDate(JA_SPEECH_TO_TEXT_MAC_GUIDE_LASTMOD, PRICING_LASTMOD)}</lastmod>
${speechToTextMacGuideAlternates}
    <priority>0.8</priority>
  </url>` : "",
    JA_NO_SUBSCRIPTION_GUIDE_READY ? `  <url>
    <loc>${noSubscriptionGuideUrl("ja")}</loc>
    <lastmod>${latestDate(JA_NO_SUBSCRIPTION_GUIDE_LASTMOD, PRICING_LASTMOD)}</lastmod>
${noSubscriptionGuideAlternates}
    <priority>0.8</priority>
  </url>` : "",
    `  <url>
    <loc>${noSubscriptionGuideUrl("de")}</loc>
    <lastmod>${latestDate(DE_NO_SUBSCRIPTION_GUIDE_LASTMOD, PRICING_LASTMOD)}</lastmod>
${noSubscriptionGuideAlternates}
    <priority>0.8</priority>
  </url>`,
  ].filter(Boolean).map((entry) => `\n${entry}`).join("");
  const offlineDictationWindowsGuideEntry = `  <url>
    <loc>${offlineDictationWindowsGuideUrl()}</loc>
    <lastmod>${latestDate(OFFLINE_DICTATION_WINDOWS_GUIDE_LASTMOD, PRICING_LASTMOD)}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${offlineDictationWindowsGuideUrl()}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${offlineDictationWindowsGuideUrl()}" />
    <priority>0.85</priority>
  </url>`;
  const oneTimeLicenseGuideEntry = `  <url>
    <loc>${oneTimeLicenseGuideUrl()}</loc>
    <lastmod>${latestDate(ONE_TIME_LICENSE_GUIDE_LASTMOD, PRICING_LASTMOD)}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${oneTimeLicenseGuideUrl()}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${oneTimeLicenseGuideUrl()}" />
    <priority>0.85</priority>
  </url>`;
  const macDictationTroubleshootingAlternates = translatedGuideSitemapAlternates(MAC_DICTATION_TROUBLESHOOTING_PATHS);
  const macDictationShortcutAlternates = translatedGuideSitemapAlternates(MAC_DICTATION_SHORTCUT_PATHS);
  const macDictationNotWorkingEntry = `  <url>
    <loc>${macDictationNotWorkingUrl()}</loc>
    <lastmod>${MAC_DICTATION_NOT_WORKING_LASTMOD}</lastmod>
${macDictationTroubleshootingAlternates}
    <priority>0.8</priority>
  </url>`;
  const macDictationShortcutEntry = `  <url>
    <loc>${macDictationShortcutUrl()}</loc>
    <lastmod>${MAC_DICTATION_SHORTCUT_LASTMOD}</lastmod>
${macDictationShortcutAlternates}
    <priority>0.8</priority>
  </url>`;
  const jaMacDictationShortcutEntry = `  <url>
    <loc>${jaMacDictationShortcutUrl()}</loc>
    <lastmod>${JA_MAC_DICTATION_SHORTCUT_LASTMOD}</lastmod>
${macDictationShortcutAlternates}
    <priority>0.8</priority>
  </url>`;
  const windowsInstallHelpEntries = Object.entries(WINDOWS_INSTALL_HELP_PATHS).map(([code, path]) => `  <url>
    <loc>${absoluteUrl(path)}</loc>
    <lastmod>${WINDOWS_INSTALL_HELP_LASTMOD}</lastmod>
${translatedGuideSitemapAlternates(WINDOWS_INSTALL_HELP_PATHS)}
    <priority>0.8</priority>
  </url>`).join("\n");
  const windowsVoiceTypingEntry = `  <url>
    <loc>${windowsVoiceTypingUrl()}</loc>
    <lastmod>${WINDOWS_VOICE_TYPING_LASTMOD}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${windowsVoiceTypingUrl()}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${windowsVoiceTypingUrl()}" />
    <priority>0.8</priority>
  </url>`;
  const dragonPricingEntry = `  <url>
    <loc>${dragonPricingUrl()}</loc>
    <lastmod>${dragonPricingLastmod()}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${dragonPricingUrl()}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${dragonPricingUrl()}" />
    <priority>0.8</priority>
  </url>`;
  const wisprFlowPricingEntry = `  <url>
    <loc>${wisprFlowPricingUrl()}</loc>
    <lastmod>${wisprFlowPricingLastmod()}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${wisprFlowPricingUrl()}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${wisprFlowPricingUrl()}" />
    <priority>0.8</priority>
  </url>`;
  const bestDictationSoftwareEntry = `  <url>
    <loc>${bestDictationSoftwareUrl()}</loc>
    <lastmod>${bestDictationSoftwareLastmod()}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${bestDictationSoftwareUrl()}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${bestDictationSoftwareUrl()}" />
    <priority>0.8</priority>
  </url>`;
  const claudeCodeGuideEntry = `  <url>
    <loc>${claudeCodeGuideUrl()}</loc>
    <lastmod>${latestDate(CLAUDE_CODE_GUIDE_LASTMOD, PRICING_LASTMOD)}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${claudeCodeGuideUrl()}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${claudeCodeGuideUrl()}" />
    <priority>0.85</priority>
  </url>`;
  const docsEntriesXml = [
    `  <url>
    <loc>${docsUrl()}</loc>
    <lastmod>${DOCS_INDEX_LASTMOD}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${docsUrl()}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${docsUrl()}" />
    <priority>0.75</priority>
  </url>`,
    ...readyDocsEntriesForRender().map((entry) => `  <url>
    <loc>${docsUrl(entry.slug)}</loc>
    <lastmod>${docsPageLastmod(entry)}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${docsUrl(entry.slug)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${docsUrl(entry.slug)}" />
    <priority>0.7</priority>
  </url>`),
  ].join("\n");
  const jaMacDictationTroubleshootingEntry = `  <url>
    <loc>${jaMacDictationTroubleshootingUrl()}</loc>
    <lastmod>${JA_MAC_DICTATION_TROUBLESHOOTING_LASTMOD}</lastmod>
${macDictationTroubleshootingAlternates}
    <priority>0.8</priority>
  </url>`;
  const pricingEntries = Object.keys(PRICING_PAGE_COPY).map((code) => `  <url>
    <loc>${pricingUrl(code)}</loc>
    <lastmod>${pricingPageLastmod()}</lastmod>
${Object.keys(PRICING_PAGE_COPY).map((alt) => `    <xhtml:link rel="alternate" hreflang="${localeByCode(alt).htmlLang}" href="${pricingUrl(alt)}" />`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${pricingUrl("en")}" />
    <priority>0.9</priority>
  </url>`).join("\n");
  const mediaKitEntry = `  <url>
    <loc>${mediaKitUrl()}</loc>
    <lastmod>${latestDate(MEDIA_KIT_LASTMOD, PRICING_LASTMOD)}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${mediaKitUrl()}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${mediaKitUrl()}" />
    <priority>0.75</priority>
  </url>`;
  const compareEntry = (code, slug = "", priority = "0.7") => {
    const compareAlternates = LOCALES.map(
      (locale) => `    <xhtml:link rel="alternate" hreflang="${locale.htmlLang}" href="${localizedCompareUrl(locale.code, slug)}" />`,
    ).join("\n");
    const compareXDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${localizedCompareUrl("en", slug)}" />`;
    return `  <url>
    <loc>${localizedCompareUrl(code, slug)}</loc>
    <lastmod>${latestDate(slug ? compareLastUpdated(COMPARE_PAGES.find((page) => page.slug === slug), code) : compareHubLastmod(code), PRICING_LASTMOD)}</lastmod>
${compareAlternates}
${compareXDefault}
    <priority>${priority}</priority>
  </url>`;
  };
  const compareEntries = LOCALES.flatMap((locale) => [
    compareEntry(locale.code, "", locale.code === "en" ? "0.8" : "0.75"),
    ...COMPARE_PAGES.map((page) =>
      compareEntry(locale.code, page.slug, page.slug === "wispr-flow-alternative" ? "0.8" : "0.7"),
    ),
  ]).join("\n");
  const trustEntry = (page, code = "en") => {
    if (!hasLocalizedTrustPage(page)) {
      return `  <url>
    <loc>${trustUrl(page.slug)}</loc>
    <lastmod>${latestDate(page.lastModified || release.updatedAt, showsPrice(page) && PRICING_LASTMOD)}</lastmod>
    <priority>${page.slug === "privacy" ? "0.7" : "0.6"}</priority>
  </url>`;
    }
    const trustAlternates = LOCALES.map(
      (locale) => `    <xhtml:link rel="alternate" hreflang="${locale.htmlLang}" href="${localizedTrustUrl(locale.code, page.slug)}" />`,
    ).join("\n");
    const trustXDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${localizedTrustUrl("en", page.slug)}" />`;
    const localized = localizedTrustPage(page, code);
    return `  <url>
    <loc>${localizedTrustUrl(code, page.slug)}</loc>
    <lastmod>${latestDate(localized.lastModified || release.updatedAt, showsPrice({ ...localized, locales: undefined }) && PRICING_LASTMOD)}</lastmod>
${trustAlternates}
${trustXDefault}
    <priority>${code === "en" ? "0.7" : "0.65"}</priority>
  </url>`;
  };
  const trustEntries = TRUST_PAGES.flatMap((page) =>
    hasLocalizedTrustPage(page) ? LOCALES.map((locale) => trustEntry(page, locale.code)) : [trustEntry(page)],
  ).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${homepageEntries}
${pricingEntries}
${macGuideEntries}
${privacyProofEntries}
${offlineGuideEntries}
${benchmarkMethodEntry}
${speechToTextMacGuideEntry}
${noSubscriptionGuideEntry}${translatedAnswerGuideEntries}
${offlineDictationWindowsGuideEntry}
${oneTimeLicenseGuideEntry}
${macDictationNotWorkingEntry}
${jaMacDictationTroubleshootingEntry}
${macDictationShortcutEntry}
${jaMacDictationShortcutEntry}
${windowsVoiceTypingEntry}
${windowsInstallHelpEntries}
${dragonPricingEntry}
${wisprFlowPricingEntry}
${bestDictationSoftwareEntry}
${claudeCodeGuideEntry}
${docsEntriesXml}
${mediaKitEntry}
  <url><loc>${BASE_URL}${PRODUCT_FILM.path}</loc><lastmod>${PRODUCT_FILM.lastmod}</lastmod><xhtml:link rel="alternate" hreflang="en" href="${BASE_URL}${PRODUCT_FILM.path}" /><xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${PRODUCT_FILM.path}" /></url>
${Object.keys(FIRST_DICTATION_COPY).map(code => `  <url>
    <loc>${BASE_URL}${firstDictationPath(code)}</loc>
    <lastmod>${latestDate(firstDictationLastmod(code), PRICING_LASTMOD)}</lastmod>
${Object.keys(FIRST_DICTATION_COPY).map(alt => `    <xhtml:link rel="alternate" hreflang="${localeByCode(alt).htmlLang}" href="${BASE_URL}${firstDictationPath(alt)}" />`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${firstDictationPath("en")}" />
  </url>`).join("\n")}
${compareEntries}
${trustEntries}
  <url>
    <loc>${BASE_URL}${MAS_PRIVACY_PATH}</loc>
    <lastmod>${MAS_PRIVACY_LASTMOD}</lastmod>
    <priority>0.4</priority>
  </url>
  <url>
    <loc>${BASE_URL}${MAS_SUPPORT_PATH}</loc>
    <lastmod>${MAS_SUPPORT_LASTMOD}</lastmod>
    <priority>0.4</priority>
  </url>
  <url>
    <loc>${BASE_URL}/changelog/</loc>
    <lastmod>${release.updatedAt}</lastmod>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${BASE_URL}/security/</loc>
    <lastmod>${release.updatedAt}</lastmod>
    <priority>0.6</priority>
  </url>
</urlset>
`;
}

function renderChangelog() {
  const currentNotes = releaseNotesFor(release.version, hasWindowsRelease);
  const description = "Release notes for Dictivo, the local-first dictation app with optional Cloud Fast.";
  const url = `${BASE_URL}/changelog/`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Dictivo Changelog",
      description,
      url,
      inLanguage: "en",
      dateModified: release.updatedAt,
      isPartOf: { "@type": "WebSite", name: "Dictivo", url: `${BASE_URL}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        homeBreadcrumb("en"),
        { "@type": "ListItem", position: 2, name: "Changelog", item: url },
      ],
    },
  ];
  return renderLayout({
    lang: "en",
    title: "Changelog · Dictivo",
    description,
    head: [
      socialMeta({ title: "Dictivo · Changelog", description, url, htmlLang: "en" }),
      `<link rel="canonical" href="${url}" />`,
      unverifiedAssetTags(),
      `<script type="application/ld+json">${JSON.stringify(schema)}</script>`,
    ],
    skip: { href: "#changelog", label: "Skip to changelog" },
    header: renderHeader("en", HOME_COPY.en),
    footer: renderFooterOnly(),
    main: `<main class="doc-page" id="changelog">
      <h1>Changelog</h1>
      <p class="doc-lede">What shipped, when, and what changed for the people using Dictivo every day.</p>

      <section class="doc-section" id="${release.version}" aria-labelledby="release-${release.version.replaceAll(".", "-")}">
        <p class="release-line">
          <span class="release-tag">${html(release.tag)}</span>
          <span class="release-status">Public beta</span>
          <time class="release-date" datetime="${html(release.updatedAt)}">${html(formatEnglishDate(release.updatedAt))}</time>
        </p>
        <h2 id="release-${release.version.replaceAll(".", "-")}">${html(currentNotes.title)}</h2>
        <ul>
          ${currentNotes.bullets.map((bullet) => `<li>${html(bullet)}</li>`).join("\n          ")}
        </ul>
      </section>
${earlierReleaseNotes(release.version).map((notes) => {
    const anchor = `release-${notes.version.replaceAll(".", "-")}`;
    return `
      <section class="doc-section" id="${notes.version}" aria-labelledby="${anchor}">
        <p class="release-line"><span class="release-tag">v${notes.version}</span><span class="release-status">Public beta</span><time class="release-date" datetime="${notes.date}">${html(formatEnglishDate(notes.date))}</time></p>
        <h2 id="${anchor}">${html(notes.title)}</h2>
        <ul>
          ${notes.bullets.map((bullet) => `<li>${html(bullet)}</li>`).join("\n          ")}
        </ul>
      </section>`;
  }).join("\n")}

      <section class="doc-section" id="0.3.37" aria-labelledby="release-0-3-37">
        <p class="release-line"><span class="release-tag">v0.3.37</span><span class="release-status">Public beta</span><time class="release-date" datetime="2026-07-25">July 25, 2026</time></p>
        <h2 id="release-0-3-37">Maintenance release.</h2>
        <ul>
          <li>No changes to how dictation works. Nothing was added, removed, or moved.</li>
          <li>Fixed a gap in the opt-in anonymous usage statistics: one onboarding milestone was dropped before you were asked for consent, so the onboarding funnel was reported incomplete. If you never opted in, nothing was sent before and nothing is sent now.</li>
        </ul>
        <p><em>Correction (September 26, 2026):</em> “nothing is sent” above applies to usage statistics only. Independent of the usage-statistics setting, the Local trial reports its start and its first successful transcript to Dictivo — a hashed device identifier, platform, app version and timestamps, never audio or text. See <a href="/security/#network-traffic">Security › What actually crosses the network</a>.</p>
      </section>

      <section class="doc-section" id="0.3.36" aria-labelledby="release-0-3-36">
        <p class="release-line"><span class="release-tag">v0.3.36</span><span class="release-status">Public beta</span><time class="release-date" datetime="2026-07-12">July 12, 2026</time></p>
        <h2 id="release-0-3-36">Maintenance release.</h2>
        <ul>
          <li>No changes to how dictation works.</li>
          <li>For people who turned on anonymous usage statistics, events now carry the app version they came from, so a problem introduced by one release can be told apart from a problem that was always there. If you never turned usage statistics on, nothing is sent.</li>
        </ul>
        <p><em>Correction (September 26, 2026):</em> “nothing is sent” above applies to usage statistics only. Independent of the usage-statistics setting, the Local trial reports its start and its first successful transcript to Dictivo — a hashed device identifier, platform, app version and timestamps, never audio or text. See <a href="/security/#network-traffic">Security › What actually crosses the network</a>.</p>
      </section>

      <section class="doc-section" id="0.3.35" aria-labelledby="release-0-3-35">
        <p class="release-line"><span class="release-tag">v0.3.35</span><span class="release-status">Public beta</span><time class="release-date" datetime="2026-07-04">July 4, 2026</time></p>
        <h2 id="release-0-3-35">Model downloads you can watch, cancel, and resume.</h2>
        <ul>
          <li>Local model downloads now show live progress and can be cancelled and resumed, both during onboarding and in the model manager. If a model will not fit the machine, Dictivo suggests a smaller one instead of failing late.</li>
          <li>Models download from Dictivo's own mirror first and fall back to the original source, so a slow or unavailable upstream no longer blocks local setup.</li>
          <li>Your license, trial state, and anonymous device ID are now also kept in the operating system credential store (Keychain on macOS, Credential Manager on Windows) and restored automatically after a reinstall or a wiped profile.</li>
          <li>Cloud Fast device sign-out is now self-serve from Settings, so freeing a device no longer needs a support request.</li>
        </ul>
      </section>

      <section class="doc-section" id="0.3.34" aria-labelledby="release-0-3-34">
        <p class="release-line"><span class="release-tag">v0.3.34</span><span class="release-status">Public beta</span><time class="release-date" datetime="2026-06-13">June 13, 2026</time></p>
        <h2 id="release-0-3-34">Hotkey setup in onboarding, and a trial you can always see.</h2>
        <ul>
          <li>Onboarding now includes a hotkey step with a real test dictation, plus recovery when the shortcut you picked is already taken by another app.</li>
          <li>A persistent alert appears if the dictation hotkey stops being available, instead of dictation silently doing nothing.</li>
          <li>The 14-day full Local trial now starts when you begin setup rather than at first launch, and the days remaining stay visible.</li>
          <li>This release introduced a metadata-only trial-start report, separate from opt-in usage statistics. Current versions also report the first Local transcript successfully copied or pasted. Reports contain no audio or transcript text; see the current fields and retry behavior in the <a href="/privacy/">Privacy Policy</a>.</li>
        </ul>
      </section>

      <section class="doc-section" id="0.3.33" aria-labelledby="release-0-3-33">
        <p class="release-line"><span class="release-tag">v0.3.33</span><span class="release-status">Public beta</span><time class="release-date" datetime="2026-06-11">June 11, 2026</time></p>
        <h2 id="release-0-3-33">Up to 3x faster local dictation on Apple Silicon.</h2>
        <ul>
          <li>Local transcription now runs on the Metal GPU on Apple Silicon Macs. Calibration measures both CPU and Metal and picks the faster engine - measured 1.9-2.9x faster end-to-end per model on an M4 Pro.</li>
          <li>On the published M4 Pro calibration test, Large v3 measured RTF 0.41 with Metal versus 0.81 with CPU. This was a 5-second clip, not a measured one-minute recording.</li>
          <li>Settings and the dictation workbench show a live engine indicator (Metal GPU, Vulkan GPU, or CPU) in every display language, refreshed after each dictation so a GPU-to-CPU fallback is visible immediately.</li>
          <li>Measured results and method: <a href="/guides/mac-dictation-benchmark-method/#measured-results">Mac dictation benchmarks</a>.</li>
        </ul>
      </section>

      <section class="doc-section" id="0.3.32" aria-labelledby="release-0-3-32">
        <p class="release-line"><span class="release-tag">v0.3.32</span><span class="release-status">Public beta</span><time class="release-date" datetime="2026-06-07">June 7, 2026</time></p>
        <h2 id="release-0-3-32">Language display, sound themes, and release sync.</h2>
        <ul>
          <li>Added display language options for German, French, Spanish, Italian, Dutch, Portuguese, Chinese, Japanese, and Korean while dictation language detection stays automatic.</li>
          <li>Refined dictation sound themes so start, stop, success, and error cues stay short and less fatiguing.</li>
          <li>Updated the public Mac download to the latest Dictivo build.</li>
          <li>Kept the website download and in-app version messaging aligned.</li>
        </ul>
      </section>

      <section class="doc-section" id="0.3.13" aria-labelledby="release-0-3-13">
        <p class="release-line"><span class="release-tag">v0.3.13</span><span class="release-status">Public beta</span><time class="release-date" datetime="2026-05-24">May 24, 2026</time></p>
        <h2 id="release-0-3-13">Reliable dictation sounds and mute control.</h2>
        <ul>
          <li>Start and stop cues now use native macOS playback first, keeping dictation sounds reliable over long sessions.</li>
          <li>The Settings preview buttons now play the selected cue, and the new Off option mutes dictation start and stop sounds.</li>
          <li>The latest desktop installer is available from the Dictivo website.</li>
        </ul>
      </section>

      <section class="doc-section" id="0.3.12" aria-labelledby="release-0-3-12">
        <p class="release-line"><span class="release-tag">v0.3.12</span><span class="release-status">Public beta</span><time class="release-date" datetime="2026-05-20">May 20, 2026</time></p>
        <h2 id="release-0-3-12">One-click install and restart for updates.</h2>
        <ul>
          <li>Check for updates now installs the downloaded update immediately and restarts Dictivo into the new version.</li>
          <li>The Settings and update banner copy now says install and restart, matching the actual update flow.</li>
          <li>The updater keeps existing settings, licenses, and local data in place during the app update.</li>
          <li>The latest desktop installer is available from the Dictivo website.</li>
        </ul>
      </section>

      <section class="doc-section" id="0.3.11" aria-labelledby="release-0-3-11">
        <p class="release-line"><span class="release-tag">v0.3.11</span><span class="release-status">Public beta</span><time class="release-date" datetime="2026-05-20">May 20, 2026</time></p>
        <h2 id="release-0-3-11">Cloud Fast recovery for upgraded installs.</h2>
        <ul>
          <li>Fixed upgraded Windows installs that could stay stuck on Local setup after Cloud Fast was activated.</li>
          <li>Manual Cloud Fast activation and cached Cloud Fast licenses now switch the desktop app into Cloud Fast when Local is not ready.</li>
          <li>The floating companion now distinguishes Local setup blocks from Cloud Fast subscription blocks.</li>
          <li>The latest desktop installer is available from the Dictivo website.</li>
        </ul>
      </section>

      ${hasWindowsRelease ? `<section class="doc-section" id="windows-public-beta" aria-labelledby="windows-public-title">
        <p class="release-line"><span class="release-tag">Windows</span><span class="release-status">Public beta</span></p>
        <h2 id="windows-public-title">Windows x64 downloads and in-app updates are available.</h2>
        <ul>
          <li>The Windows NSIS installer is now published with the same stable release version as macOS.</li>
          <li>Windows Check for updates reads the shared Dictivo updater manifest.</li>
          <li>The MSI installer is available for users who prefer that package format.</li>
        </ul>
      </section>` : `<section class="doc-section" id="windows-downloads-unavailable" aria-labelledby="windows-unavailable-title">
        <p class="release-line"><span class="release-tag">Windows</span><span class="release-status" data-status="alpha">Temporarily unavailable</span></p>
        <h2 id="windows-unavailable-title">Windows x64 support remains public, but downloads are temporarily unavailable.</h2>
        <ul>
          <li>The Windows product has already launched; this state means the current release metadata is missing a required installer.</li>
          <li>The site hides incomplete Windows releases instead of linking mismatched EXE and MSI files.</li>
          <li>Use the available macOS download or check back after the Windows artifacts are restored.</li>
        </ul>
      </section>`}

      <section class="doc-section" aria-labelledby="release-0-2-8">
        <p class="release-line"><span class="release-tag">v0.2.8</span><span class="release-status">Public beta</span><time class="release-date" datetime="2026-05-17">May 17, 2026</time></p>
        <h2 id="release-0-2-8">Local first, <em>Cloud Fast</em> optional.</h2>
        <ul>
          <li>Added the Local / Cloud Fast mode switch to the desktop dictation surface.</li>
          <li>Cloud Fast runs as a separate optional subscription for selected recordings.</li>
          <li>Settings now shows Local model controls only when Local mode is selected.</li>
          <li>Text cleanup is shared across Local and Cloud Fast.</li>
          <li>Floating companion behavior was updated for hotkey-driven recording and completion states.</li>
          <li>Native desktop recording keeps hotkey dictation working when the main window is minimized.</li>
        </ul>
      </section>

      <section class="doc-section" aria-labelledby="release-0-2-0">
        <p class="release-line"><span class="release-tag">v0.2.0</span><span class="release-status">Public beta</span><time class="release-date" datetime="2026-05-13">May 13, 2026</time></p>
        <h2 id="release-0-2-0">Onboarding tiers &amp; <em>history</em>.</h2>
        <ul>
          <li>Onboarding matches the local engine tier to detected hardware on first launch.</li>
          <li>History view keeps recent dictations reachable for review and reuse.</li>
          <li>Dedicated panes for privacy controls and local engine settings.</li>
          <li>Companion overlay during dictation keeps the transcript visible while you work.</li>
          <li>Mac download path established ahead of later Windows packaging.</li>
          <li>Windows packaging groundwork added ahead of the public beta.</li>
        </ul>
      </section>

      <section class="doc-section" aria-labelledby="release-0-1-0">
        <p class="release-line"><span class="release-tag">v0.1.0</span><span class="release-status" data-status="alpha">Private alpha</span></p>
        <h2 id="release-0-1-0">Initial dictation surface.</h2>
        <ul>
          <li>Local-first dictation for turning speech into text on the desktop.</li>
          <li>Active transcript surface with a visible recording state.</li>
          <li>Hotkey scaffolding and a local user dictionary.</li>
          <li>macOS and Windows builds from the same workspace.</li>
        </ul>
      </section>
    </main>`,
  });
}

function renderFooterOnly(currentCode = "en") {
  const t = HOME_COPY[currentCode] || HOME_COPY.en;
  return `<footer class="site-footer">
      <div class="footer-meta">
        <a class="brand footer-brand" href="${attr(localePath(currentCode))}" aria-label="Dictivo home"><span class="brand-mark" aria-hidden="true">D</span><span class="brand-name">Dictivo</span></a>
      </div>
      <div class="footer-links">
${renderHomeFooterLinks(currentCode, t)}
      </div>
    </footer>`;
}

function formatEnglishDate(isoDate) {
  return new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${isoDate}T00:00:00Z`));
}

function formatLocalizedDate(isoDate, currentCode = "en") {
  const locale = localeByCode(currentCode);
  return new Intl.DateTimeFormat(locale.htmlLang, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${isoDate}T00:00:00Z`));
}

/** Month + year only, for the comparison pages' "Last updated" stamp. The label
 *  used to be a hardcoded English "July 2026" on all ten languages. */
function formatLocalizedMonth(isoDate, currentCode = "en") {
  const locale = localeByCode(currentCode);
  return new Intl.DateTimeFormat(locale.htmlLang, { year: "numeric", month: "long", timeZone: "UTC" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
}

function write(path, body) {
  const abs = resolve(outDir, path);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, resolvePriceTokens(path, body).replace(/[ \t]+$/gm, ""));
  console.log(`Wrote ${path}`);
}

function writeBinary(path, body) {
  const abs = resolve(outDir, path);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, body);
  console.log(`Wrote ${path}`);
}

function copyStatic(path) {
  const src = resolve(root, path);
  const dest = resolve(outDir, path);
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(src, dest, { recursive: true });
  console.log(`Copied ${path}`);
}

function listFiles(dir, prefix = "") {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const relative = `${prefix}${entry.name}`;
    const absolute = resolve(dir, entry.name);
    return entry.isDirectory() ? listFiles(absolute, `${relative}/`) : [relative];
  });
}

function tombstoneBody(path) {
  if (path.endsWith(".mjs") || path.endsWith(".js")) return "// Not available.\n";
  if (path.endsWith(".json")) return "{}\n";
  return "Not available.\n";
}

function writeLegacyTombstone(path) {
  if (path.endsWith(".png")) {
    writeBinary(path, transparentPng);
    return;
  }
  if (path.endsWith(".jpg") || path.endsWith(".jpeg")) {
    writeBinary(path, blankJpeg);
    return;
  }
  write(path, tombstoneBody(path));
}

function writeLegacyPrivateTombstones() {
  const legacyTextPaths = [
    ".github/workflows/deploy-cloudflare-pages.yml",
    ".gitignore",
    "README.md",
    "wrangler.toml",
    "data/compare-pages.mjs",
    "data/mac-model-advisor.mjs",
    "data/offline-dictation-guide.mjs",
    "data/release.json",
    "data/site-content.mjs",
    "data/trust-pages.mjs",
    "scripts/check-asset-version.mjs",
    "scripts/check-cloud-fast-checkout.mjs",
    "scripts/check-local-checkout.mjs",
    "scripts/check-public-output.mjs",
    "scripts/generate-site.mjs",
    "scripts/inject-asset-version.mjs",
    "scripts/purge-cloudflare-cache.mjs",
    "scripts/set-cloud-fast-checkout.mjs",
    "scripts/set-local-checkout.mjs",
    "scripts/sync-latest-release.mjs",
    "scripts/upload-downloads.sh",
  ];

  for (const path of legacyTextPaths) writeLegacyTombstone(path);
  const tmpDir = resolve(root, "tmp");
  if (existsSync(tmpDir)) {
    for (const path of listFiles(tmpDir, "tmp/")) writeLegacyTombstone(path);
  }
}

// Traditional Chinese (zh-hant) is derived from the Simplified copy at build time.
// Only zh entries pass through OpenCC, so Japanese Kanji copy is never converted.
for (const map of [
  HOME_COPY, HOME_CONVERSION_COPY, FILM_COPY, COMPARISON_EVIDENCE_COPY, MAC_ADVISOR_COPY,
  OFFLINE_DICTATION_GUIDE_COPY, PRIVACY_PROOF_COPY, NATIVE_DEMO.summary, WINDOWS_DOWNLOAD_COPY,
  TRUST_UI, LLMS_LABELS,
  WINDOWS_INSTALL_HELP_COPY, WINDOWS_INSTALL_ENTRY_COPY,
]) addHant(map);
for (const page of TRUST_PAGES) if (page.locales?.zh) page.locales[HANT] = toHant(page.locales.zh);

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
copyStatic("assets");
write(PRODUCT_FILM.chineseTraditional.slice(1), toHant(readFileSync(resolve(root, PRODUCT_FILM.chinese.slice(1)), "utf8")));
copyFileSync(resolve(root, "_headers"), resolve(outDir, "_headers"));
copyFileSync(resolve(root, "robots.txt"), resolve(outDir, "robots.txt"));
copyFileSync(resolve(root, "a466589ed8677749e2b7fdd18c7ddcf6.txt"), resolve(outDir, "a466589ed8677749e2b7fdd18c7ddcf6.txt"));
copyFileSync(resolve(root, "BingSiteAuth.xml"), resolve(outDir, "BingSiteAuth.xml"));
write("security/index.html", readFileSync(resolve(root, "security.html"), "utf8"));

for (const locale of LOCALES) {
  write(locale.code === "en" ? "index.html" : `${locale.code}/index.html`, renderHome(locale.code));
  write(locale.code === "en" ? "mac-model-guide/index.html" : `${locale.code}/mac-model-guide/index.html`, renderMacModelGuidePage(locale.code));
  write(locale.code === "en" ? "privacy-proof/index.html" : `${locale.code}/privacy-proof/index.html`, renderPrivacyProofPage(locale.code));
  write(
    locale.code === "en" ? "guides/offline-dictation-on-mac/index.html" : `${locale.code}/guides/offline-dictation-on-mac/index.html`,
    renderOfflineDictationGuidePage(locale.code),
  );
  write(locale.code === "en" ? "llms.txt" : `${locale.code}/llms.txt`, renderLlmsTxt(locale.code));
}

write("guides/mac-dictation-benchmark-method/index.html", renderBenchmarkMethodGuidePage());
write("guides/best-speech-to-text-apps-for-mac/index.html", renderSpeechToTextMacGuidePage());
write(`${noSubscriptionGuidePath().slice(1)}index.html`, renderNoSubscriptionGuidePage());
if (JA_SPEECH_GUIDE_READY) write(`${speechToTextMacGuidePath("ja").slice(1)}index.html`, renderJaSpeechToTextMacGuidePage());
write(`${noSubscriptionGuidePath("de").slice(1)}index.html`, renderDeNoSubscriptionGuidePage());
if (JA_NO_SUBSCRIPTION_GUIDE_READY) write(`${noSubscriptionGuidePath("ja").slice(1)}index.html`, renderJaNoSubscriptionGuidePage());
write("guides/offline-dictation-on-windows/index.html", renderOfflineDictationWindowsGuidePage());
write("guides/dictation-app-mac-windows-one-time-license/index.html", renderOneTimeLicenseGuidePage());
write(`${macDictationNotWorkingPath().slice(1)}index.html`, renderMacDictationNotWorkingPage());
write(`${macDictationShortcutPath().slice(1)}index.html`, renderMacDictationShortcutPage());
write(`${windowsVoiceTypingPath().slice(1)}index.html`, renderWindowsVoiceTypingPage());
for (const code of Object.keys(WINDOWS_INSTALL_HELP_PATHS)) write(`${windowsInstallHelpPath(code).slice(1)}index.html`, renderWindowsInstallHelpPage(code));
write(`${dragonPricingPath().slice(1)}index.html`, renderDragonPricingPage());
write(`${wisprFlowPricingPath().slice(1)}index.html`, renderWisprFlowPricingPage());
write(`${bestDictationSoftwarePath().slice(1)}index.html`, renderBestDictationSoftwarePage());
write(`${claudeCodeGuidePath().slice(1)}index.html`, renderClaudeCodeGuidePage());
write(`${docsPath().slice(1)}index.html`, renderDocsIndexPage());
for (const entry of readyDocsEntriesForRender()) write(`${docsPath(entry.slug).slice(1)}index.html`, renderDocsPage(entry));
write(`${jaMacDictationTroubleshootingPath().slice(1)}index.html`, renderJaMacDictationTroubleshootingPage());
write(`${jaMacDictationShortcutPath().slice(1)}index.html`, renderJaMacDictationShortcutPage());
write("media-kit/index.html", renderMediaKitPage());
for (const code of Object.keys(PRICING_PAGE_COPY)) write(`${pricingPath(code).slice(1)}index.html`, renderPricingPage(code));
write("demo/index.html", renderProductFilmPage());
for (const code of Object.keys(FIRST_DICTATION_COPY)) write(`${firstDictationPath(code).slice(1)}index.html`, renderFirstDictationPage(code));

for (const locale of LOCALES) {
  const compareRoot = locale.code === "en" ? "compare" : `${locale.code}/compare`;
  write(`${compareRoot}/index.html`, renderCompareHub(locale.code));
  for (const page of COMPARE_PAGES) {
    write(`${compareRoot}/${page.slug}/index.html`, renderComparePage(page, locale.code));
  }
}

write("downloads.json", renderDownloadsJson());
write("_redirects", renderRedirects());
write("sitemap.xml", renderSitemap());
write("changelog/index.html", renderChangelog());
if (!IMPRESSUM_READY) {
  console.warn(
    "\n  !! No Impressum published: data/impressum.json still holds FILL_IN placeholders.\n" +
    "     dictivo.app is a commercial site operated from Germany, so § 5 DDG requires one.\n" +
    "     Fill the file and re-run this script; the page, footer link and sitemap entry\n" +
    "     then appear automatically.\n",
  );
}

for (const page of TRUST_PAGES) {
  write(`${page.slug}/index.html`, renderTrustPage(page, "en"));
  if (hasLocalizedTrustPage(page)) {
    for (const locale of LOCALES.filter((item) => item.code !== "en")) {
      write(`${locale.code}/${page.slug}/index.html`, renderTrustPage(page, locale.code));
    }
  }
}
// English only, and in no llms.txt. /privacy/ and the support page link to the privacy page.
write(`${MAS_PRIVACY_PATH.slice(1)}index.html`, renderMasPrivacyPage());
write(`${MAS_SUPPORT_PATH.slice(1)}index.html`, renderMasSupportPage());
write("404.html", renderNotFound());

// Locale routing reads the finished pages, so it runs after every HTML file is written.
const localeRoutes = buildLocaleRoutes({ distDir: outDir, locales: LOCALES });
mkdirSync(resolve(root, "lib/locale-routing/generated"), { recursive: true });
writeFileSync(resolve(root, "lib/locale-routing/generated/routes.json"), `${JSON.stringify(localeRoutes)}\n`);
write("_routes.json", `${JSON.stringify(buildRoutesConfig(localeRoutes, languageChoicePaths(outDir)), null, 2)}\n`);
