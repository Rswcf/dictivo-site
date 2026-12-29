// The homepage film player waits in a <template>, so its poster and captions download only
// when the visitor presses play. play() runs inside the click, which counts as user activation.
// If the window cuts the player, the same click then scrolls all of it into view.
function initHeroFilm(film) {
  const posterButton = film.querySelector(".hero-video-poster");
  const template = film.querySelector("template");

  if (!posterButton || !template) {
    return;
  }

  posterButton.hidden = false;

  posterButton.addEventListener("click", () => {
    const video = template.content.querySelector("video").cloneNode(true);
    template.replaceWith(video);
    posterButton.hidden = true;
    video.focus({ preventScroll: true });

    const playPromise = video.play();
    if (playPromise?.catch) {
      playPromise.catch(() => {
        video.focus({ preventScroll: true });
      });
    }

    // The 1080px player can run below the window; centre it so its controls show. No behavior
    // option: html's scroll-behavior in site.css makes this smooth, or instant for reduced motion.
    const box = video.getBoundingClientRect();
    if (box.top < 0 || box.bottom > window.innerHeight) {
      video.scrollIntoView({ block: "center" });
    }
  }, { once: true });
}

document.querySelectorAll(".hero-film").forEach(initHeroFilm);

// Phones hide .nav-links (site.css, 880 px and below). The menu button opens them as a panel and
// follows the WAI-ARIA disclosure pattern: aria-expanded reports the state, Escape closes and
// returns focus, and the panel closes on a chosen link, a click outside or the language menu.
function initSiteNav(header) {
  const toggle = header.querySelector(".nav-toggle");
  const nav = header.querySelector(".nav-links");
  const languageMenu = header.querySelector(".language-menu");

  if (!toggle || !nav) {
    return;
  }

  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    header.classList.toggle("is-nav-open", open);
    if (open && languageMenu) {
      languageMenu.open = false;
    }
  };

  toggle.hidden = false;
  toggle.addEventListener("click", () => setOpen(!isOpen()));
  // The links come before the button in the page, so Tab from the open button goes to them.
  toggle.addEventListener("keydown", (event) => {
    const first = nav.querySelector("a");
    if (event.key === "Tab" && !event.shiftKey && isOpen() && first) {
      event.preventDefault();
      first.focus();
    }
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setOpen(false);
    }
  });
  languageMenu?.addEventListener("toggle", () => {
    if (languageMenu.open) {
      setOpen(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (isOpen() && !header.contains(event.target)) {
      setOpen(false);
    }
  });
}

document.querySelectorAll(".site-header").forEach(initSiteNav);

// The language menu is a <details>. Escape and a click outside close it; Escape returns focus.
function initLanguageMenu(menu) {
  const summary = menu.querySelector("summary");
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      summary?.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (menu.open && !menu.contains(event.target)) {
      menu.open = false;
    }
  });
}

document.querySelectorAll(".language-menu").forEach(initLanguageMenu);

// A wide table scrolls sideways in its wrapper. While it overflows, the wrapper is a focusable
// region named by the table caption, so the arrow keys can scroll it.
function initTableScroll(wrap) {
  const caption = wrap.querySelector("caption")?.textContent.trim();
  const update = () => {
    if (wrap.scrollWidth > wrap.clientWidth + 1) {
      wrap.tabIndex = 0;
      wrap.setAttribute("role", "region");
      if (caption) wrap.setAttribute("aria-label", caption);
    } else {
      ["tabindex", "role", "aria-label"].forEach((name) => wrap.removeAttribute(name));
    }
  };
  update();
  if ("ResizeObserver" in window) {
    new ResizeObserver(update).observe(wrap);
  }
}

document.querySelectorAll(".compare-table-wrap").forEach(initTableScroll);

// The desktop installer this browser can run: "windows", "macos" or "" when unknown.
// Windows wins when any signal says Windows (client hints, navigator.platform or the
// user agent string), so a browser that reports Windows anywhere is offered Windows.
// Phones and consoles never count, even when their user agent names Windows.
function preferredDownloadPlatform(nav) {
  const hints = nav?.userAgentData;
  const hintPlatform = String(hints?.platform || "").toLowerCase();
  const legacyPlatform = String(nav?.platform || "").toLowerCase();
  const agent = String(nav?.userAgent || "");
  if (hints?.mobile === true || /Windows Phone|Xbox|Mobile|Android|iPhone|iPad|iPod/i.test(agent)) return "";
  if (hintPlatform === "windows" || legacyPlatform.startsWith("win") || /Windows/i.test(agent)) return "windows";
  if (hintPlatform === "macos" || legacyPlatform.startsWith("mac") || /Macintosh|Mac OS X/i.test(agent)) return "macos";
  return "";
}

// The pages render the Mac download first and solid, and the Windows download beside it
// as an outline button; that stays the order without JavaScript, on a Mac and on any
// other platform. For a Windows browser, swap each such pair: the existing Windows link
// moves first and takes the solid style, so its own href, label, data-platform and
// data-download-content travel with it and click attribution is unchanged. While
// Windows downloads are switched off the pages render no Windows link, so nothing moves.
function promoteWindowsDownloads(root, platform) {
  if (platform !== "windows") return 0;
  let promoted = 0;
  root.querySelectorAll("[data-platform-downloads]").forEach((group) => {
    const mac = group.querySelector('a.download-link[data-platform="macos"]');
    const windows = group.querySelector('a.download-link[data-platform="windows"]');
    if (!mac || !windows || mac.parentNode !== group || windows.parentNode !== group) return;
    const macClass = mac.className;
    mac.className = windows.className;
    windows.className = macClass;
    group.insertBefore(windows, mac);
    group.setAttribute("data-platform-promoted", "windows");
    promoted += 1;
  });
  return promoted;
}

const visitorPlatform = preferredDownloadPlatform(navigator);

if (visitorPlatform) {
  document.querySelector(`[data-platform-card="${visitorPlatform}"]`)?.setAttribute("data-recommended", "true");
}
promoteWindowsDownloads(document, visitorPlatform);
// The first-screen installer help is for Windows browsers only; the download card keeps its own.
if (visitorPlatform === "windows") {
  document.querySelectorAll("[data-windows-install-help][hidden]").forEach((link) => { link.hidden = false; });
}

function normalizeDownloadPlatform(value) {
  const platform = String(value || "").toLowerCase();
  if (platform.includes("win")) return "windows";
  if (platform.includes("mac")) return "macos";
  return platform || "unknown";
}

function referrerHost() {
  try {
    if (!document.referrer) return "";
    const host = new URL(document.referrer).hostname;
    if (["dictivo.app", "www.dictivo.app"].includes(host)) return "";
    return host && host !== window.location.hostname ? host : "";
  } catch {
    return "";
  }
}

function cleanReferrer(value) {
  try {
    if (!value) return undefined;
    const url = new URL(value);
    return `${url.origin}${url.pathname}`;
  } catch {
    return undefined;
  }
}

function createAnalyticsVisitId() {
  try {
    if (typeof crypto.randomUUID === "function") {
      return crypto.randomUUID().replace(/-/g, "");
    }
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  } catch {
    return undefined;
  }
}

// One id per page load. It links this page view to its CTA and redirect but is
// never persisted in cookies, localStorage, or a cross-page browser profile.
const analyticsInstrumentationVersion = "web-linked-v1";
const analyticsVisitId = createAnalyticsVisitId();
const isPublicSite = ["dictivo.app", "www.dictivo.app"].includes(window.location.hostname);

// A visitor can exclude their own browser: /?self=1 stores a single flag named
// dictivo-self in local storage, /?self=0 removes it, and any other value leaves
// it alone. While the flag is set this browser sends no page views or download
// clicks and keeps download links static. Storage that is missing or throws
// (blocked cookies, private browsing) counts as not excluded. The address is not
// rewritten and nothing else is ever stored.
function readSelfExclusion() {
  const requested = new URLSearchParams(window.location.search).get("self");
  try {
    if (requested === "1") window.localStorage.setItem("dictivo-self", "1");
    else if (requested === "0") window.localStorage.removeItem("dictivo-self");
  } catch {
    // Storage is unavailable; the flag cannot change.
  }
  try {
    return window.localStorage.getItem("dictivo-self") === "1";
  } catch {
    return false;
  }
}

const selfExcluded = readSelfExclusion();
// Beacons and download-link decoration happen only on the public site and only
// for browsers that did not exclude themselves. Local and preview hosts keep
// their static links and send nothing.
const analyticsEnabled = isPublicSite && !selfExcluded;

function campaignValue(value) {
  return String(value || "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 120) || undefined;
}

function readPageAttribution() {
  const params = new URLSearchParams(window.location.search);
  const referral = referrerHost();
  // Existing public backlinks use these coarse campaign labels. Never copy an
  // arbitrary ref value (which could be a person or identifier) into analytics.
  // Explicit UTM and an actual external referrer keep their existing priority.
  const knownRefs = new Map([
    ["producthunt", "producthunt"],
    ...["trustmrr", "dealmrr", "mrrwars", "stockmrrket", "whatitmakes", "epicsaas"].map(name => [name, "directory"]),
  ]);
  const taggedSource = params.getAll("ref").length === 1 ? knownRefs.get(params.get("ref")) : undefined;
  return {
    source: campaignValue(params.get("utm_source")) || referral || taggedSource || "direct",
    medium: campaignValue(params.get("utm_medium")) || (referral || taggedSource ? "referral" : "direct"),
    campaign: campaignValue(params.get("utm_campaign")),
    content: campaignValue(params.get("utm_content")),
    term: campaignValue(params.get("utm_term")),
  };
}

const pageAttribution = readPageAttribution();

// Carry only campaign metadata through a user-initiated internal navigation.
// No visit id crosses pages and no cookie is created; the only browser storage
// is the dictivo-self opt-out flag. Keep the static links clean for crawlers.
// Checkout receives only a registered channel.
function checkoutChannel(source) {
  const value = String(source || "").toLowerCase();
  const channels = ["google", "google_ads", "bing", "chatgpt", "perplexity", "claude", "gemini", "copilot", "reddit", "hackernews", "producthunt", "alternativeto", "setapp", "github", "x", "linkedin", "youtube", "tiktok", "instagram", "facebook", "threads", "newsletter", "email", "partner", "affiliate", "podcast", "directory", "qiita", "zenn", "note", "zhihu", "xiaohongshu", "bilibili", "wechat", "deepviews"];
  if (channels.includes(value)) return value;
  const hosts = {
    "www.google.com": "google", "google.com": "google", "www.google.co.jp": "google",
    "www.google.de": "google", "www.bing.com": "bing", "bing.com": "bing",
    "chatgpt.com": "chatgpt", "chat.openai.com": "chatgpt", "www.perplexity.ai": "perplexity", "perplexity.ai": "perplexity",
    "claude.ai": "claude", "gemini.google.com": "gemini", "copilot.microsoft.com": "copilot",
    "www.reddit.com": "reddit", "reddit.com": "reddit", "old.reddit.com": "reddit",
    "news.ycombinator.com": "hackernews", "hn": "hackernews", "producthunt.com": "producthunt", "www.producthunt.com": "producthunt",
    "alternativeto.net": "alternativeto", "setapp.com": "setapp", "github.com": "github",
    "saashub.com": "directory", "www.saashub.com": "directory", "trustmrr.com": "directory", "www.trustmrr.com": "directory",
    "twitter": "x", "twitter.com": "x", "x.com": "x", "t.co": "x",
    "www.linkedin.com": "linkedin", "linkedin.com": "linkedin", "www.youtube.com": "youtube", "youtube.com": "youtube",
    "qiita.com": "qiita", "zenn.dev": "zenn", "note.com": "note"
  };
  return Object.hasOwn(hosts, value) ? hosts[value] : null;
}

function carryCampaign(event) {
  if (event.defaultPrevented || !event.isTrusted) return;
  const link = event.target.closest?.("a[href]");
  if (!link || link.hasAttribute("download") || link.classList.contains("download-link")) return;
  const href = new URL(link.href, window.location.href);
  if (href.origin !== window.location.origin || !/^https?:$/.test(href.protocol)) return;
  if (/^\/checkout\/(local|cloud-fast|local-renewal)\/?$/.test(href.pathname)) {
    const channel = checkoutChannel(pageAttribution.source);
    if (isPublicSite && channel && !href.searchParams.has("checkout[custom][channel]")) {
      href.searchParams.set("checkout[custom][channel]", channel);
      link.href = href.toString();
    }
    return;
  }
  if (href.pathname === window.location.pathname || /^\/(checkout|download|downloads)\//.test(href.pathname)) return;
  if (!href.pathname.endsWith("/") && !href.pathname.endsWith(".html")) return;
  if (href.searchParams.has("utm_source") || pageAttribution.source === "direct") return;
  for (const key of ["source", "medium", "campaign", "content", "term"]) {
    if (pageAttribution[key]) href.searchParams.set(`utm_${key}`, pageAttribution[key]);
  }
  link.href = href.toString();
}

document.addEventListener("click", carryCampaign);
document.addEventListener("auxclick", carryCampaign);

function pageViewPayload() {
  return {
    event: "page_view",
    visitId: analyticsVisitId,
    instrumentationVersion: analyticsInstrumentationVersion,
    path: window.location.pathname || "/",
    locale: document.documentElement.lang || undefined,
    ...pageAttribution,
    referrer: cleanReferrer(document.referrer),
  };
}

function sendPageView() {
  if (!analyticsEnabled) return;
  const endpoint = "https://api.dictivo.app/v1/analytics/page-view";
  const body = JSON.stringify(pageViewPayload());

  try {
    if (navigator.sendBeacon?.(endpoint, body)) return;
  } catch {
    // Fall through to fetch with keepalive.
  }

  fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "text/plain;charset=UTF-8" },
    body,
    keepalive: true,
    credentials: "include",
  }).catch(() => {});
}

sendPageView();

function downloadEventPayload(link, href = new URL(link.href, window.location.href)) {
  const platform = normalizeDownloadPlatform(link.dataset.platform || href.pathname);
  const artifact = link.dataset.artifact || href.searchParams.get("artifact") || (platform === "macos" ? "dmg" : "nsis");

  return {
    event: "download_cta_clicked",
    visitId: analyticsVisitId,
    instrumentationVersion: analyticsInstrumentationVersion,
    platform,
    releaseVersion:
      link.dataset.releaseVersion ||
      href.searchParams.get("version") ||
      href.searchParams.get("releaseVersion") ||
      href.searchParams.get("tag") ||
      undefined,
    artifact,
    source: href.searchParams.get("utm_source") || "site",
    medium: href.searchParams.get("utm_medium") || "download_cta",
    campaign: href.searchParams.get("utm_campaign") || undefined,
    content: link.dataset.downloadContent || href.searchParams.get("utm_content") || undefined,
    term: href.searchParams.get("utm_term") || undefined,
    referrer: cleanReferrer(window.location.href),
  };
}

function sendDownloadClick(link) {
  if (!analyticsEnabled) return;

  let href;
  try {
    href = new URL(link.href, window.location.href);
  } catch {
    return;
  }

  // The Mac App Store link leaves for Apple. Count the click like a Mac download,
  // with this page's channel, but never decorate Apple's address.
  const appStore = link.dataset.artifact === "app_store";
  if (appStore) href = new URL("https://api.dictivo.app/download/mac");
  else if (!href.pathname.includes("/download/")) return;

  // Release version and CTA position already have their own fields. Attribute
  // the click and redirect to the same channel as this page, not "site".
  for (const key of ["source", "medium", "campaign", "term"]) {
    if (pageAttribution[key]) href.searchParams.set(`utm_${key}`, pageAttribution[key]);
    else href.searchParams.delete(`utm_${key}`);
  }

  if (analyticsVisitId) {
    href.searchParams.set("visitId", analyticsVisitId);
  }
  href.searchParams.set("instrumentationVersion", analyticsInstrumentationVersion);
  if (!appStore) link.href = href.toString();

  const endpoint = new URL("/v1/analytics/download-events", href.origin).toString();
  const body = JSON.stringify(downloadEventPayload(link, href));

  try {
    if (navigator.sendBeacon?.(endpoint, body)) return;
  } catch {
    // Fall through to fetch with keepalive.
  }

  fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "text/plain;charset=UTF-8" },
    body,
    keepalive: true,
    credentials: "include",
  }).catch(() => {});
}

document.querySelectorAll("a.download-link").forEach((link) => {
  link.addEventListener("click", () => sendDownloadClick(link));
});

function fillTemplate(template, values) {
  return String(template || "").replace(/\{([a-z]+)\}/gi, (_match, key) => values[key] ?? "");
}

// A plain target for the desktop app's paste action. Never read practice text
// for analytics, send it over the network, or persist it in browser storage.
document.querySelectorAll("[data-dictation-practice]").forEach((root) => {
  const field = root.querySelector("[data-practice-text]");
  const status = root.querySelector("[data-practice-status]");
  const buttons = root.querySelectorAll("[data-practice-sample]");
  if (!field || !status) return;
  buttons.forEach((button) => button.addEventListener("click", () => {
    buttons.forEach((item) => {
      const selected = item === button;
      item.setAttribute("aria-pressed", String(selected));
      const sample = root.querySelector(`#${item.dataset.practiceSample}`);
      if (sample) sample.hidden = !selected;
    });
  }));
  root.querySelector("[data-practice-clear]")?.addEventListener("click", () => {
    field.value = "";
    status.textContent = status.dataset.clearedMessage;
    field.focus();
  });
  window.addEventListener("pagehide", () => { field.value = ""; });
});

function initMacAdvisor(root) {
  const dataNode = root.querySelector("[data-mac-advisor-json]");
  const familySelect = root.querySelector("[data-mac-family]");
  const memorySelect = root.querySelector("[data-mac-memory]");
  if (!dataNode || !familySelect || !memorySelect) return;

  let data;
  try {
    data = JSON.parse(dataNode.textContent || "{}");
  } catch {
    return;
  }

  const familyById = new Map((data.families || []).map((family) => [family.id, family]));
  const memoryById = new Map((data.memory || []).map((memory) => [memory.id, memory]));
  const copy = data.copy || {};

  const resultNodes = {
    title: root.querySelector("[data-mac-title]"),
    summary: root.querySelector("[data-mac-summary]"),
    fit: root.querySelector("[data-mac-fit]"),
    dailyModel: root.querySelector("[data-mac-daily-model]"),
    qualityModel: root.querySelector("[data-mac-quality-model]"),
    cloud: root.querySelector("[data-mac-cloud]"),
    note: root.querySelector("[data-mac-note]"),
  };

  function memoryLabel(id) {
    return memoryById.get(id)?.label || id;
  }

  function currentFamily() {
    return familyById.get(familySelect.value) || data.families?.[0];
  }

  function setText(node, value) {
    if (node) node.textContent = value || "";
  }

  function syncMemoryOptions() {
    const family = currentFamily();
    if (!family) return;
    const previous = memorySelect.value;
    const options = family.memoryOptions || [];
    memorySelect.textContent = "";
    for (const id of options) {
      const option = document.createElement("option");
      option.value = id;
      option.textContent = memoryLabel(id);
      memorySelect.appendChild(option);
    }
    memorySelect.value = options.includes(previous) ? previous : family.defaultMemoryId || options[0] || "";
  }

  function renderResult() {
    const family = currentFamily();
    if (!family) return;
    const memoryId = family.memoryOptions?.includes(memorySelect.value) ? memorySelect.value : family.defaultMemoryId;
    const profileId = family.profiles?.[memoryId] || family.profiles?.[family.defaultMemoryId] || family.profiles?.unknown;
    const profile = data.profiles?.[profileId];
    if (!profile) return;

    const memory = memoryLabel(memoryId);
    setText(resultNodes.title, fillTemplate(copy.resultTitle, { mac: family.label, memory }));
    setText(resultNodes.summary, copy.fitSummary?.[profile.fit]);
    setText(resultNodes.fit, copy.fit?.[profile.fit]);
    setText(resultNodes.dailyModel, profile.dailyModel);
    setText(resultNodes.qualityModel, profile.qualityModel);
    setText(resultNodes.cloud, copy.cloud?.[profile.cloud]);
    setText(resultNodes.note, copy.notes?.[profile.note]);
  }

  familySelect.addEventListener("change", () => {
    syncMemoryOptions();
    renderResult();
  });
  memorySelect.addEventListener("change", renderResult);
  syncMemoryOptions();
  renderResult();
}

document.querySelectorAll("[data-mac-advisor]").forEach(initMacAdvisor);

const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const reveals = document.querySelectorAll(".reveal");
// Find the anchor's element by id: as a selector, an id that starts with a digit,
// like the changelog's #0.3.48, would throw and stop the rest of this script.
let initialAnchorTarget = null;
try {
  initialAnchorTarget = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
} catch {
  // A malformed escape such as #%E4 names no element.
}

if (initialAnchorTarget?.classList.contains("reveal")) {
  initialAnchorTarget.classList.add("is-in");
}

if (reveals.length && !prefersReducedMotion && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-in"));
}

// The dedicated film page keeps a native player even when JavaScript is disabled.
const productFilm = document.querySelector('#product-film');
if (productFilm) {
  let chapterRequest = 0;
  async function seekFilm(seconds, play) {
    const request = ++chapterRequest;
    if (!Number.isFinite(seconds) || seconds < 0 || seconds >= 35) return;
    try {
      if (productFilm.readyState < 1) {
        await new Promise((resolve, reject) => {
          const cleanup = () => { productFilm.removeEventListener('loadedmetadata', ready); productFilm.removeEventListener('error', failed); };
          const ready = () => { cleanup(); resolve(); };
          const failed = () => { cleanup(); reject(new Error('Media unavailable')); };
          productFilm.addEventListener('loadedmetadata', ready, { once: true });
          productFilm.addEventListener('error', failed, { once: true });
          productFilm.preload = 'metadata';
          productFilm.load();
        });
      }
      if (request !== chapterRequest) return;
      productFilm.currentTime = Math.min(seconds, productFilm.duration - .05);
      if (play) {
        productFilm.focus({ preventScroll: true });
        await productFilm.play();
      }
    } catch {
      productFilm.focus({ preventScroll: true });
    }
  }
  const initialTime = new URL(location.href).searchParams.get('t');
  if (initialTime !== null) void seekFilm(Number(initialTime), false);
  document.querySelectorAll('[data-film-time]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const seconds = Number(link.dataset.filmTime);
      const url = new URL(location.href); url.searchParams.set('t', String(seconds));
      history.pushState(null, '', url);
      void seekFilm(seconds, true);
    });
  });
  window.addEventListener('popstate', () => void seekFilm(Number(new URL(location.href).searchParams.get('t') || 0), false));
}

// An optional, coarse handoff after a download click. The installer is unchanged.
// The desktop app asks again before saving or reporting the source. No page ID
// or arbitrary URL parameter crosses this boundary; nothing is stored here.
document.addEventListener("click", (event) => {
  if (!event.isTrusted || !analyticsEnabled) return;
  const link = event.target.closest?.("a.download-link");
  const channel = checkoutChannel(pageAttribution.source);
  const release = String(link?.dataset.releaseVersion || "").match(/^(\d+)\.(\d+)\.(\d+)$/);
  const supported = release && (Number(release[1]) > 0 || Number(release[2]) > 3 || (Number(release[2]) === 3 && Number(release[3]) >= 56));
  if (!link || !supported || !channel || document.getElementById("desktop-source-handoff")) return;
  const locale = document.documentElement.lang;
  const copy = locale.startsWith("zh")
    ? ["安装之后（可选）", "如果你愿意，可将发现 Dictivo 的渠道交给应用，用于试用和购买统计。只传渠道名，不传页面标识或浏览历史。需要 Dictivo 0.3.56 或更新版本；应用会先征求同意。", "打开 Dictivo，查看来源共享选项", "关闭"]
    : locale.startsWith("ja")
      ? ["インストール後（任意）", "経路名だけをアプリに渡し、試用と購入の統計に使用できます。ページ ID や閲覧履歴は渡しません。Dictivo 0.3.56 以降が必要です。アプリで同意を確認します。", "Dictivo で共有の選択肢を確認", "閉じる"]
      : ["After installing (optional)", "You can share how you found Dictivo for trial and purchase statistics. Only the channel name is passed, never page IDs or browsing history. Requires Dictivo 0.3.56 or later; the app asks for your agreement first.", "Open Dictivo to review source sharing", "Dismiss"];
  // An empty status region first, filled on the next frame, so screen readers announce it.
  const panel = document.createElement("aside");
  panel.id = "desktop-source-handoff";
  panel.className = "source-handoff";
  panel.setAttribute("role", "status");
  panel.setAttribute("aria-label", copy[0]);
  const title = document.createElement("strong"); title.textContent = copy[0];
  const body = document.createElement("p"); body.textContent = `${copy[1]} (${channel})`;
  const open = document.createElement("a"); open.href = `dictivo://source?channel=${encodeURIComponent(channel)}`; open.textContent = copy[2];
  const close = document.createElement("button"); close.type = "button"; close.textContent = copy[3]; close.addEventListener("click", () => panel.remove());
  document.body.append(panel);
  const fill = () => panel.append(title, body, open, close);
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(fill); else fill();
});
