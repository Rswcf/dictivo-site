import { guideLocalPrice } from "./local-offer-copy.mjs";

// 2026-11-24: the Local trial is 7 days instead of 14.
// 2026-12-29: the VoiceInk row, every language (VOICEINK_CHECKED).
export const OFFLINE_DICTATION_GUIDE_LASTMOD = "2026-12-29";

// Every price in the comparison table was read on the vendor's own pricing page or App Store
// listing on this date (Superwhisper, MacWhisper, Wispr Flow and VoiceInk figures come from the
// comparison pages and were re-read the same day). Never copy a price from a third-party list.
export const OFFLINE_GUIDE_PRICES_CHECKED = "2026-09-29";

// Batch B3: the de, zh (and so zh-hant) and ja Voibe prices come from the live spot-check of this
// day (raw/price-spotcheck-2026-11-10.md): "$9.90 per seat per month, $99 per seat per year, or
// $199 per seat once for lifetime access"; the lifetime seat includes every future update of that
// plan; paid seats cover Mac & Windows. Every other translated row keeps OFFLINE_GUIDE_PRICES_CHECKED.
export const OFFLINE_GUIDE_VOIBE_CHECKED = "2026-11-10";

// VoiceInk's site, pricing and privacy pages, re-read on this day (prices unchanged): it needs macOS 15,
// runs on Intel Macs but recommends cloud transcription there, and its optional cloud transcription
// sends audio. Its row carries this date here and in both speech-to-text guides.
export const VOICEINK_CHECKED = "2026-12-29";

// The German guide's vendor pages, all re-read on this day (prices unchanged; VoiceInk can also send
// audio to an optional cloud provider). Every German row and priced reference carries it.
export const OFFLINE_GUIDE_DE_CHECKED = "2026-12-29";

// zh-hant follows zh: the build copies the zh object to zh-hant (addHant), the test process does not.
export function offlineDictationGuideLastmod(code) {
  const key = code === "zh-hant" ? "zh" : code;
  return OFFLINE_DICTATION_GUIDE_COPY[key]?.lastUpdated || OFFLINE_DICTATION_GUIDE_LASTMOD;
}

export const OFFLINE_DICTATION_GUIDE_REFERENCES = [
  ["Dictivo benchmark method", "https://dictivo.app/guides/mac-dictation-benchmark-method/"],
  ["Dictivo audio path", "https://dictivo.app/privacy/where-dictation-audio-goes/"],
  ["Dictivo privacy proof", "https://dictivo.app/privacy-proof/"],
  ["VoiceInk privacy policy", "https://tryvoiceink.com/privacy"],
  ["Voice Type App Store listing and price, checked 2026-09-29", "https://apps.apple.com/us/app/voice-type-offline-dictation/id6736525125?mt=12"],
  [`VoiceInk pricing, checked ${VOICEINK_CHECKED}`, "https://tryvoiceink.com/pricing"],
  ["Voibe security", "https://www.getvoibe.com/security/"],
  ["Voibe pricing, checked 2026-09-29", "https://www.getvoibe.com/pricing/"],
  ["Superwhisper models", "https://superwhisper.com/models"],
  ["Superwhisper plans, checked 2026-09-29", "https://superwhisper.com/docs/billing/plans"],
  ["MacWhisper pricing, checked 2026-09-29", "https://www.macwhisper.com/"],
  ["MacWhisper privacy support", "https://macwhisper.helpscoutdocs.com/article/52-keeping-transcriptions-private"],
  ["Aiko US App Store listing and price, checked 2026-09-29", "https://apps.apple.com/us/app/aiko/id1672085276?platform=mac"],
  ["Wispr Flow data controls", "https://wisprflow.ai/data-controls"],
  ["Wispr Flow pricing, checked 2026-09-29", "https://wisprflow.ai/pricing"],
  ["Apple Dictation support", "https://support.apple.com/guide/mac-help/use-dictation-mh40584/mac"],
];

// The reference list of a translated guide (the old shape). A language whose Voibe row carries its
// own check date (Batch B3: de, zh, zh-hant, ja) dates the Voibe pricing reference the same way;
// every other language shares OFFLINE_DICTATION_GUIDE_REFERENCES unchanged.
export function offlineDictationGuideReferences(code) {
  const key = code === "zh-hant" ? "zh" : code;
  if (key === "de") {
    return OFFLINE_DICTATION_GUIDE_REFERENCES.map(([label, url]) => [label.replace(OFFLINE_GUIDE_PRICES_CHECKED, OFFLINE_GUIDE_DE_CHECKED), url]);
  }
  if (!OFFLINE_DICTATION_GUIDE_COPY[key]?.rowChecked?.Voibe) return OFFLINE_DICTATION_GUIDE_REFERENCES;
  return OFFLINE_DICTATION_GUIDE_REFERENCES.map(([label, url]) =>
    url === "https://www.getvoibe.com/pricing/" ? [`Voibe pricing, checked ${OFFLINE_GUIDE_VOIBE_CHECKED}`, url] : [label, url],
  );
}

// 2026-11-10 (Batch B1): the English guide is rebuilt in the answer-page shape of the Windows
// offline guide; the other ten languages keep their objects below and their old shape. Ten rows;
// Handy is new. Every row except Voice Type and Aiko was re-read on
// OFFLINE_DICTATION_GUIDE_EN_CHECKED (competitor facts file of that date in the desktop
// repository; Voibe's price from a live spot-check the same day); those two keep the site's
// OFFLINE_GUIDE_PRICES_CHECKED facts. The de, zh and ja Voibe prices use OFFLINE_GUIDE_VOIBE_CHECKED (Batch B3).
export const OFFLINE_DICTATION_GUIDE_EN_CHECKED = "2026-11-10";

// The English references: the shared list (the translated guides keep exactly that list) plus the
// pages read for the rebuild.
export const OFFLINE_DICTATION_GUIDE_EN_REFERENCES = [
  ...OFFLINE_DICTATION_GUIDE_REFERENCES.map(([label, url]) =>
    url === "https://www.getvoibe.com/pricing/" ? [`Voibe pricing (checked ${OFFLINE_DICTATION_GUIDE_EN_CHECKED})`, url] : [label, url],
  ),
  [`Handy on GitHub: README and license (checked ${OFFLINE_DICTATION_GUIDE_EN_CHECKED})`, "https://github.com/cjpais/Handy"],
  [`Handy downloads (checked ${OFFLINE_DICTATION_GUIDE_EN_CHECKED})`, "https://handy.computer/download"],
  [`Apple: Use Dictation on Mac, macOS 14 guide (checked ${OFFLINE_DICTATION_GUIDE_EN_CHECKED})`, "https://support.apple.com/en-us/guide/mac-help/mh40584/14.0/mac/14.0"],
  [`Wispr Flow: What is Flow (checked ${OFFLINE_DICTATION_GUIDE_EN_CHECKED})`, "https://docs.wisprflow.ai/articles/2772472373-what-is-flow"],
  ["Dictivo Homebrew tap", "https://github.com/deepviewsdev/homebrew-tap"],
];

const formatEnDate = (isoDate) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${isoDate}T00:00:00Z`));

// [App, Does speech stay on the Mac?, Cloud or workflow caveat, Best fit]. The generator adds the
// price and "Checked on" cells. The ItemList description is the "Best fit" cell.
const EN_ROWS = [
  [
    "Dictivo Local",
    "Yes in Local mode. Audio is transcribed on the Mac after the model download and is not uploaded.",
    "Optional Cloud Fast, a separate paid add-on, uploads the selected recording. Updates and license checks use the network.",
    "Hotkey dictation into the app you are using, with a clear Local vs Cloud Fast boundary.",
  ],
  [
    "Apple Dictation",
    "On a Mac with Apple silicon, yes for supported languages, with no internet connection needed. On an Intel Mac, no: speech is sent to Apple.",
    "Languages without on-device support are also sent to Apple. On-device processing covers general dictation, not dictation into a search box.",
    "Occasional dictation with no extra app.",
  ],
  [
    "Handy",
    "Yes. It transcribes on the computer with local Whisper or Parakeet models.",
    "The project describes no cloud transcription. Builds exist for Apple Silicon and Intel Macs, Windows and Linux.",
    "A free local app whose source code you can read.",
  ],
  [
    "VoiceInk",
    "Yes with local models, the default.",
    "Optional cloud transcription sends audio to the provider you choose; optional AI enhancement sends text. Needs macOS 15 or later. On Intel Macs, the vendor recommends cloud transcription.",
    "Local dictation on an Apple Silicon Mac, from an app that is open source under GPL-3.0.",
  ],
  [
    "Superwhisper",
    "Yes with local models. The free plan uses local models only.",
    "Pro adds cloud voice models and AI modes, so check which model each mode uses. Its offline models run best on Apple Silicon.",
    "Power users who want modes and a choice of local or cloud models.",
  ],
  [
    "MacWhisper",
    "Yes by default. It transcribes with local models.",
    "Remote models are optional. You can switch to models from providers such as OpenAI, Anthropic or Google Gemini.",
    "Live dictation plus audio and video file transcription.",
  ],
  [
    "Voice Type",
    "Yes. Its App Store listing says no internet is required and audio stays on the device.",
    "May contact Apple for receipt validation. Check optional rewriting features separately.",
    "Simple hold-to-talk dictation in any text field.",
  ],
  [
    "Voibe",
    "Only in On-Device Mode. Intel Macs use cloud transcription.",
    "It still collects account identifiers, usage analytics and crash reports, but says dictated content is not included.",
    "A simple workflow, if you can use On-Device Mode.",
  ],
  [
    "Aiko",
    "Yes for transcription. Its App Store listing says Whisper runs locally on your device.",
    "It transcribes recordings more than it handles live system-wide dictation.",
    "Private transcription of recordings and files.",
  ],
  [
    "Wispr Flow",
    "No. Its documentation says transcription needs an internet connection.",
    "Setup includes creating an account or signing in. The free plan has a weekly word limit.",
    "Cloud voice typing when uploading speech is acceptable.",
  ],
];

// Rows that keep the site's 2026-09-29 facts instead of a re-read.
const EN_SITE_CHECKED_ROWS = ["Voice Type", "Aiko"];

// Price cells for apps without an entry in the generator's GUIDE_PRICE_SOURCES, as the vendor
// shows them on OFFLINE_DICTATION_GUIDE_EN_CHECKED.
const EN_HAND_PRICES = {
  Handy: "Free and open source (MIT license)",
};

// The English guide. `windows` is the generator's hasWindowsRelease; the copy map below holds the
// default result, which the footer, llms.txt, the dates and the price lookups read.
export function offlineDictationGuideEnCopy({ windows = true, checked = OFFLINE_DICTATION_GUIDE_EN_CHECKED } = {}) {
  const checkedOn = formatEnDate(checked);
  const platforms = windows
    ? "One Dictivo Local license covers both desktop platforms, macOS and Windows x64, at the same price."
    : "macOS is available. Windows x64 downloads are temporarily unavailable.";
  return {
    navLabel: "Offline Mac dictation",
    metaTitle: "Offline Dictation on Mac: Local Speech-to-Text Compared",
    metaDescription:
      "Which Mac dictation apps turn speech into text locally and which upload it: Dictivo, Apple Dictation, VoiceInk, Superwhisper, MacWhisper and more, with prices.",
    title: "Offline dictation on Mac: which apps keep speech on your Mac?",
    lede: "Use this guide when the deciding factor is where your speech is processed. It separates apps that transcribe on the Mac from apps that upload audio to a cloud service.",
    answerTitle: "Short answer",
    answer: `The table compares ${EN_ROWS.length} Mac dictation apps by where speech is processed; most rows were checked on ${checkedOn}. Dictivo Local, this site's product, transcribes on the Mac after a model download. Apple Dictation processes supported languages on Macs with Apple silicon, but sends speech to Apple on Intel Macs. Handy is a free, open-source local option. Wispr Flow needs an internet connection for transcription.`,
    intentTitle: "Which offline dictation question are you asking?",
    intentCaption: "Common ways people search for offline Mac dictation, and what to check for each",
    intentHeaders: ["How people ask", "Short answer", "What to check"],
    intentRows: [
      [
        "offline dictation mac",
        "Use an app that transcribes on the Mac after a model download, such as Dictivo Local, Handy, VoiceInk, or Superwhisper with local models.",
        "Whether the default mode is local, and which features still use the network.",
      ],
      [
        "dictation app mac without internet",
        "Install the model while you are online. After that, a local app transcribes with Wi-Fi off.",
        "Turn off Wi-Fi and dictate one sentence before you rely on it.",
      ],
      [
        "which Mac dictation apps process audio locally",
        "Dictivo Local, Handy, VoiceInk, MacWhisper, Voice Type and Aiko by default; Superwhisper and Voibe in their local modes; Apple Dictation on Apple silicon for supported languages.",
        "The vendor's privacy page and the mode you select.",
      ],
      [
        "private dictation app for mac",
        "A local app keeps audio on the Mac. A cloud app with zero retention still uploads it.",
        "Optional cloud features that send text or audio, such as AI cleanup.",
      ],
      [
        "does Apple Dictation work offline",
        "On a Mac with Apple silicon, for supported languages. On an Intel Mac, speech is sent to Apple.",
        "Your Mac's chip and your dictation language.",
      ],
      [
        "free offline dictation mac",
        "Apple Dictation on Apple silicon, Handy, and the free versions of Superwhisper and MacWhisper. Dictivo includes the Tiny model free forever.",
        "The limits of the free version and which models it includes.",
      ],
    ],
    tableCaption: "Mac dictation apps compared by whether dictation audio stays local",
    headers: ["App", "Does speech stay on the Mac?", "Cloud or workflow caveat", "Best fit"],
    priceHeaders: ["Price / purchase model", "Checked on"],
    purchaseModels: { once: "One-time purchase", subscription: "Subscription", both: "Subscription or one-time", included: "Included with macOS" },
    prices: {
      "Dictivo Local": guideLocalPrice("en"),
      Voibe: "Voibe Dictation, per seat: $9.90 a month, $99 a year, or $199 once for lifetime access.",
      "Voice Type": "Free for 7 days, then $19.99 once for lifetime access (App Store in-app purchase).",
      Aiko: "US Mac App Store: $24.",
    },
    rows: EN_ROWS,
    handPrices: EN_HAND_PRICES,
    rowChecked: Object.fromEntries(EN_ROWS.map(([name]) => [name, name === "VoiceInk" ? VOICEINK_CHECKED : EN_SITE_CHECKED_ROWS.includes(name) ? OFFLINE_GUIDE_PRICES_CHECKED : checked])),
    methodTitle: "How this page was checked",
    method: [
      "We read each vendor's own pages on the date in the Checked on column. The pages are listed under References. Prices are shown as each vendor shows them, in its own currency.",
      `The Voice Type and Aiko rows keep the facts this site read on ${formatEnDate(OFFLINE_GUIDE_PRICES_CHECKED)}.`,
      "Dictivo facts come from Dictivo's own documentation and the app's source code.",
      "This page does not measure speed or error rates, and it does not score the apps against each other.",
    ],
    methodSignature: `Dictivo team, ${checkedOn}.`,
    sections: [
      {
        title: "Local audio is not the same as zero retention",
        paragraphs: [
          "A local dictation app transcribes speech on the Mac. A cloud app with zero retention uploads the audio, processes it and then deletes it. Both can be legitimate, but they answer different privacy questions.",
          "Use a local model when the audio is sensitive. A cloud product with strong retention controls may be acceptable when speed, mobile sync or cloud rewriting matter more.",
        ],
        bullets: [
          "Local means the Mac processes the audio after the model is installed.",
          "Zero retention means the vendor says its remote service does not store data after processing.",
          "For private notes, client work, journals, drafts or confidential meetings, the safer default is no upload path.",
        ],
        link: {
          label: "Moving off cloud transcription? Compare a local workflow with Wispr Flow",
          href: "/compare/wispr-flow-alternative/",
        },
      },
      {
        title: "Apple Dictation: on-device on Apple Silicon, sent to Apple on Intel",
        paragraphs: [
          "Apple Dictation is built into macOS. Apple's macOS 14 guide says a Mac with Apple silicon handles dictation in supported languages on the device, with no internet connection needed.",
          "On an Intel-based Mac, or in a language without on-device support, Apple says your speech is sent to Apple for processing. The on-device path also does not cover dictation into a search box.",
          "Dictation is not available in every language or region. Apple's troubleshooting page adds that Dictation may need an internet connection. If Dictation does not work offline, check your Mac's chip and your dictation language first.",
        ],
        link: {
          label: "Mac Dictation not working? Check the settings symptom by symptom",
          href: "/guides/mac-dictation-not-working/",
        },
      },
      {
        title: "Where Dictivo fits on a Mac",
        paragraphs: [
          "Dictivo is this site's product. It is a dictation app for Apple Silicon and Intel Macs. Press Cmd+Shift+Space, speak, and press the shortcut again. Dictivo copies the text to the clipboard and pastes it into the app you are using. If the paste keystroke cannot be sent, the text stays on the clipboard for a manual paste.",
          "Local mode transcribes on the Mac after the model download. Dictivo does not send Local dictation audio to a transcription server. Cloud Fast is a separate, optional paid add-on that uploads the selected recording for remote transcription. Updates, license checks and optional Cloud Fast use the network.",
          `Local needs no Dictivo account: you activate it with the license key from your purchase email. ${platforms}`,
        ],
        bullets: [
          "Use Dictivo Local for sensitive everyday dictation into the current app.",
          "Use Cloud Fast only for selected low-sensitivity recordings where speed matters.",
          "Dictivo is for live dictation and does not import recorded files.",
        ],
        link: {
          label: "Need Windows or a free option too? See the best dictation software by need",
          href: "/guides/best-dictation-software/",
        },
      },
      {
        title: "How to verify a 'local' claim instead of trusting it",
        paragraphs: [
          "Any app can say 'private' on its website. The question you can check is whether dictation audio leaves the Mac. Open the Network tab in Activity Monitor, or run nettop in Terminal, and watch the app while you dictate. A local app should show no upload during speech.",
          "Dictivo publishes a network test that you can repeat against its Local mode. It also documents where dictation audio goes in each mode.",
        ],
        bullets: [
          "Watch network activity while you dictate: local processing means no audio upload.",
          "Turn off Wi-Fi and dictate again. A local app still produces text.",
          "Apply the same test to any app in this guide, including Dictivo.",
        ],
        link: {
          label: "Run the local dictation network test",
          href: "/privacy/local-dictation-network-test/",
        },
      },
      {
        title: "Try one offline sentence on your Mac",
        paragraphs: [
          "Dictivo is this site's product. Use the 7-day full Local trial to check your microphone, your writing app and how much editing the text needs. The trial needs no account or card.",
        ],
        steps: [
          "Install Dictivo with the download button on this page.",
          { html: "Or install with Homebrew: <code>brew install --cask deepviewsdev/tap/dictivo</code>. The cask installs the same signed, notarized universal app." },
          "Open Dictivo, choose Set up Local and download the recommended model while you are online.",
          "Allow Microphone access. Allow Accessibility when macOS asks, so that the shortcut and the paste work reliably.",
          "Click a text field and press Cmd+Shift+Space. Speak one sentence, then press the shortcut again to stop.",
          "Check the sentence for names, numbers and punctuation. If no text appears, paste it with Cmd+V: Dictivo leaves it on the clipboard.",
          "Turn off Wi-Fi and repeat. Keep Local selected; Cloud Fast is a separate online mode.",
        ],
        link: {
          label: "Open the first-dictation guide and private practice field",
          href: "/guides/first-local-dictation/",
        },
      },
      {
        title: "When is paid offline dictation worth it on a Mac?",
        paragraphs: [
          "Start with a task you already do: a short email, a work note or an AI prompt. Dictate the same text with Apple Dictation or a free app, then with Dictivo Local. Count the time you spend correcting names, numbers and punctuation, and test the paste in your real writing app. Results depend on your Mac, your microphone and your speech. This page does not claim a measured advantage.",
          "Keep Apple Dictation if it works offline on your Mac and meets your needs. Keep Dictivo's free Tiny model if its results are usable. Consider paid Local only if a larger model from the 7-day trial saves you enough editing.",
          "Dictivo Local is a one-time purchase that includes 12 months of updates. Renewing updates is optional. One license works on up to 3 personal devices. Cloud Fast is a separate monthly add-on and is not needed for Local. Read the current price and the refund terms before checkout.",
        ],
        link: { label: "Check Local pricing, license and refund terms", href: "/pricing/" },
      },
    ],
    faqTitle: "Offline dictation questions",
    faqs: [
      [
        "Is Dictivo fully offline?",
        "Dictivo Local transcribes on the Mac after the local model is installed, so dictation works with no internet connection. The app still uses the network for updates, license checks and optional Cloud Fast.",
      ],
      [
        "Does Apple Dictation work offline on a Mac?",
        "On a Mac with Apple silicon, Apple says dictation in supported languages is processed on the device and needs no internet connection. On an Intel-based Mac, or in other languages, speech is sent to Apple.",
      ],
      [
        "Which Mac dictation apps keep speech on the Mac?",
        "In this guide's table: Dictivo Local, Handy, VoiceInk, MacWhisper, Voice Type and Aiko by default; Superwhisper with local models; Voibe in On-Device Mode; and Apple Dictation on Apple silicon for supported languages. Several of these apps have optional cloud features, so check the settings you use.",
      ],
      [
        "Is Wispr Flow an offline dictation app?",
        "No. Wispr Flow's documentation says transcription needs an internet connection, and setup includes an account. Use it when cloud processing is acceptable.",
      ],
      [
        "Can I install Dictivo with Homebrew?",
        "Yes. Run brew install --cask deepviewsdev/tap/dictivo. The cask installs the same signed, notarized universal app as the download button. Dictivo updates itself, and brew upgrade --cask dictivo also works. brew uninstall --zap --cask dictivo removes the app and moves five Dictivo folders in ~/Library to the Trash: settings, caches, license files, history and downloaded models. The Keychain items named com.dictivo.desktop, which hold backup copies of your licenses, stay. The install and uninstall docs page lists the folders and the items.",
      ],
      [
        "How can I check that a dictation app does not upload my audio?",
        "Watch the app in the Network tab of Activity Monitor, or with nettop in Terminal, while you dictate. A local app shows no upload during speech. Then turn off Wi-Fi and dictate again: a local app still produces text.",
      ],
      [
        "Do I need an Apple Silicon Mac for offline dictation?",
        "Not for every app. Dictivo and Handy run on Apple Silicon and Intel Macs. VoiceInk recommends cloud transcription on Intel Macs, Voibe uses it there, and Superwhisper says its offline models run best on Apple Silicon. Apple Dictation sends speech to Apple on an Intel Mac.",
      ],
      [
        "Which apps handle recorded files?",
        "MacWhisper transcribes audio and video files as well as live dictation. Aiko transcribes recordings. Dictivo is for live dictation and does not import recorded files.",
      ],
    ],
    relatedTitle: "Related Dictivo pages",
    relatedRows: [
      ["Offline dictation on Windows", "Compare Windows dictation tools by where audio is processed.", "https://dictivo.app/guides/offline-dictation-on-windows/"],
      ["Best speech-to-text apps for Mac", "Compare Mac speech-to-text apps by workflow.", "https://dictivo.app/guides/best-speech-to-text-apps-for-mac/"],
      ["Mac dictation apps with no subscription", "Compare Mac dictation apps you can buy once.", "https://dictivo.app/guides/mac-dictation-app-no-subscription/"],
      ["Dictation apps for Mac and Windows with a one-time license", "Compare apps where one purchase covers both desktop platforms.", "https://dictivo.app/guides/dictation-app-mac-windows-one-time-license/"],
      ["Dictate into Claude Code and Cursor", "Speak prompts into coding tools on a Mac.", "https://dictivo.app/guides/dictate-into-claude-code-and-cursor-on-mac/"],
      ["Best dictation software", "Cross-platform picks by need: free, fully local, Windows, several languages and buy-once.", "https://dictivo.app/guides/best-dictation-software/"],
      ["Benchmark method", "Hear a 25-second human-speech sample and see how Dictivo maps local model fit.", "https://dictivo.app/guides/mac-dictation-benchmark-method/#human-speech-example"],
      ["Where dictation audio goes", "See where Dictivo processes audio in Local and Cloud Fast modes.", "https://dictivo.app/privacy/where-dictation-audio-goes/"],
      ["Local dictation network test", "Repeat a network check against Dictivo's Local mode.", "https://dictivo.app/privacy/local-dictation-network-test/"],
      ["Wispr Flow alternative", "Compare local-first Mac dictation with a cloud AI voice workflow.", "https://dictivo.app/compare/wispr-flow-alternative/"],
      ["Install and uninstall", "Homebrew tap, brew uninstall --zap, and the Keychain items that stay.", "https://dictivo.app/docs/install-and-uninstall/"],
    ],
    referenceTitle: "References",
    // 2026-10-10: the Dictivo fit section links the cross-platform dictation software guide.
    // 2026-11-10: a "What is Dictivo?" block with downloads follows the answer.
    // 2026-11-10 (Batch B1): rebuilt in the answer-page shape.
    // 2026-11-11 (Batch B3): the Homebrew --zap FAQ says the Keychain items stay; install docs row.
    lastUpdated: "2026-12-29",
  };
}

export const OFFLINE_DICTATION_GUIDE_COPY = {
  en: offlineDictationGuideEnCopy(),
  de: {
    navLabel: "Offline-Diktat für Mac",
    metaTitle: "Offline-Diktat-App für Mac: lokales Audio im Vergleich",
    metaDescription:
      "Vergleich von Mac-Diktat-Apps, die Audio lokal halten: Dictivo, VoiceInk, Voice Type, Voibe, Superwhisper, MacWhisper, Aiko und Apple Dictation.",
    eyebrow: "Offline-Diktat-Guide",
    title: "Welche Mac-Diktat-Apps halten Audio lokal?",
    lede:
      "Dieser Guide hilft, wenn der Verarbeitungsort des Diktat-Audios entscheidend ist. Er trennt lokales/offline Diktat von Cloud-Transkription mit Aufbewahrungskontrollen.",
    answerTitle: "Kurzantwort",
    answer:
      "Diese Mac-Diktat-Apps transkribieren standardmäßig auf dem Gerät: VoiceInk, Voice Type, MacWhisper, Aiko (für Aufnahmen) und Dictivo Local, das Produkt dieser Website. Superwhisper und Voibe halten Audio nur mit lokalen Modellen oder im On-Device-Modus lokal, und bei Apple Dictation hängt es von Mac und Sprache ab. Wispr Flow transkribiert immer in der Cloud.",
    tableCaption: "Mac-Diktat-Apps danach verglichen, ob Diktat-Audio lokal bleibt",
    headers: ["App", "Bleibt Diktat-Audio lokal?", "Cloud- oder Workflow-Einschränkung", "Beste Eignung"],
    priceHeaders: ["Preis / Kaufmodell", "Geprüft am"],
    purchaseModels: { once: "Einmalkauf", subscription: "Abo", both: "Abo oder Einmalkauf", included: "In macOS enthalten" },
    prices: {
      "Dictivo Local": guideLocalPrice("de"),
      Voibe: "Voibe Dictation, pro Arbeitsplatz: $9.90 pro Monat, $99 pro Jahr oder einmalig $199 für lebenslangen Zugang.",
      "Voice Type": "7 Tage kostenlos, danach einmalig $19.99 für lebenslangen Zugang (In-App-Kauf im App Store).",
      Aiko: "Mac App Store: $24 (US-Preis).",
    },
    rows: [
      ["Dictivo Local", "Ja im Local Mode. Audio wird auf dem Gerät verarbeitet und Local-Aufnahmen/Transkripte werden nicht hochgeladen.", "Optionales Cloud Fast lädt nur die ausgewählte Aufnahme für schnellere Remote-Transkription hoch.", "Local-first Hotkey-Diktat mit klarer Grenze zwischen Local und Cloud Fast."],
      ["VoiceInk", "Ja standardmäßig für lokale Transkriptionsmodelle laut Datenschutzrichtlinie.", "Optionale Cloud-Transkription sendet Audio an den gewählten Anbieter, optionale KI-Nachbearbeitung sendet Text. Prüfen Sie die aktivierten Funktionen vor sensiblen Inhalten.", "Local-first Diktat mit optionalen Erweiterungsmodi."],
      ["Voice Type", "Ja. Der App-Store-Eintrag nennt kein erforderliches Internet, Audio auf dem Gerät und keine Cloud-Transkription oder Audio-Uploads.", "Kann Apple für Belegprüfung kontaktieren; optionale Rewrite-Funktionen separat prüfen.", "Einfaches Hold-to-talk-Diktat in jedem Textfeld."],
      ["Voibe", "Nur im On-Device-Modus. Intel-Macs nutzen Cloud-Transkription.", "Erfasst weiterhin Konto-IDs, Nutzungsanalytik und Crash-Berichte, aber laut Anbieter keine diktierten Inhalte.", "Poliertes Offline-Diktat für einfache Workflows."],
      ["Superwhisper", "Ja, wenn lokale Sprachmodelle konfiguriert sind.", "Cloud-Sprachmodelle und Sprachmodelle sind ebenfalls verfügbar; Sprachmodell und AI-Nachbearbeitung prüfen.", "Power-User mit Modi, lokaler/Cloud-Wahl und mehr Automatisierung."],
      ["MacWhisper", "Ja standardmäßig für Transkription.", "Cloud-Anbieter senden Audio an diesen Anbieter; Übersetzung oder AI Prompts können Text an externe Dienste senden.", "Live-Diktat sowie Transkription von Audio- und Videodateien."],
      ["Aiko", "Ja für Transkription. Der App-Store-Eintrag sagt, dass Whisper lokal auf dem Gerät läuft.", "Eher Transkriptions-App als Live-Diktat in beliebige Apps.", "Private Transkription von Aufnahmen und Dateien."],
      ["Apple Dictation", "Manchmal. Apple sagt, Mac-Einstellungen zeigen, ob Diktat-Audio/Transkripte auf dem Gerät verarbeitet werden.", "Sonst können diktierte Inhalte an Apple-Server gehen; Improve Siri & Dictation kann Samples speichern und prüfen.", "Eingebaute Basis ohne zusätzliche App."],
      ["Wispr Flow", "Nein für Offline-Transkription. Die Docs beschreiben Transkription als cloudbasiert.", "Datenfreigabe zur Modellverbesserung und Cloud-Speicherung werden getrennt eingestellt; die Transkription bleibt in der Cloud.", "Cloud-AI-Diktat, wenn Remote-Verarbeitung akzeptabel ist."],
    ],
    sections: [
      {
        title: "Lokales Audio ist nicht dasselbe wie Zero Retention",
        paragraphs: [
          "Eine lokale/offline Diktat-App hält die Spracherkennung auf dem Gerät. Eine Cloud-Diktat-App mit Zero Retention kann Audio trotzdem zur Verarbeitung hochladen und danach verwerfen. Beide Modelle können seriös sein, beantworten aber andere Datenschutzfragen.",
          "Wenn das Audio sensibel ist, wählen Sie einen lokalen Modellpfad. Wenn Geschwindigkeit, mobile Synchronisierung oder Cloud-Rewrite wichtiger sind, kann ein Cloud-Produkt mit starken Aufbewahrungskontrollen passen.",
        ],
        bullets: [
          "Lokal/offline bedeutet: Audio wird nach Modellinstallation auf dem Mac verarbeitet.",
          "Zero Retention bedeutet: Der Anbieter sagt, dass der Remote-Dienst Daten nach Verarbeitung nicht speichert.",
          "Für private Notizen, Kundenarbeit, Journals, Entwürfe oder vertrauliche Meetings ist kein Upload-Pfad der sicherere Standard.",
        ],
      },
      {
        title: "Wann Dictivo die stärkere Antwort ist",
        paragraphs: [
          "Dictivo passt am besten, wenn systemweites Hotkey-Diktat, lokales Audio als Standard, kein Dictivo-Konto für Local Mode und eine sichtbare Wahl zwischen Local und optionalem Cloud Fast wichtig sind.",
          "Testen Sie nach der Modellinstallation eine kurze E-Mail oder Notiz im Local-Modus. Trennen Sie die Netzwerkverbindung, prüfen Sie die Transkription und fügen Sie das Ergebnis in Ihre übliche App ein. Optionale Cloud-Verarbeitung bleibt dabei aus.",
        ],
        bullets: [
          "Nutzen Sie Dictivo Local für sensibles Alltagsdiktat in die aktive Desktop-App.",
          "Nutzen Sie Cloud Fast nur für ausgewählte wenig sensible Aufnahmen, wenn Geschwindigkeit zählt.",
          "Nutzen Sie Dictivo, wenn eine einmalige Local-Lizenz leichter zu begründen ist als wiederkehrendes Cloud-Diktat.",
        ],
        link: { label: "Mac-Diktat-Apps ohne Abo vergleichen", href: "/de/guides/mac-dictation-app-no-subscription/" },
      },
    ],
    faqTitle: "Fragen zu Offline-Diktat",
    faqs: [
      ["Was ist die beste Offline-Diktat-App für Mac?", "Für systemweites Alltagsdiktat zuerst Dictivo Local, VoiceInk, Voice Type und Voibe (lokaler Modus) vergleichen. Superwhisper ist ebenfalls lokal möglich, wenn lokale Modelle gewählt werden."],
      ["Ist Wispr Flow eine Offline-Diktat-App?", "Nein. Die öffentlichen Wispr-Flow-Docs beschreiben Transkription als cloudbasiert. Datenfreigabe zur Modellverbesserung und Cloud-Speicherung werden getrennt eingestellt; die Transkription bleibt in der Cloud."],
      ["Ist Dictivo vollständig offline?", "Dictivo Local Mode hält Diktat-Audio nach Installation des lokalen Modells auf dem Gerät. Die App kann trotzdem Netzwerk für Updates, Lizenz/Zahlung, Support und optional Cloud Fast nutzen."],
      ["Welche Apps verarbeiten aufgenommene Dateien?", "MacWhisper unterstützt Diktat und Dateien; Aiko transkribiert Aufnahmen."],
    ],
    referenceTitle: "Referenzen",
    rowChecked: Object.fromEntries(
      ["Dictivo Local", "VoiceInk", "Voice Type", "Voibe", "Superwhisper", "MacWhisper", "Aiko", "Apple Dictation", "Wispr Flow"].map((app) => [app, OFFLINE_GUIDE_DE_CHECKED]),
    ),
    // 2026-12-29: shorter answer, vendor pages re-read, link to the German no-subscription guide.
    lastUpdated: "2026-12-29",
  },
  fr: {
    navLabel: "Dictée Mac hors ligne",
    metaTitle: "Application de dictée hors ligne pour Mac : comparaison audio local",
    metaDescription:
      "Comparez les apps de dictée Mac qui gardent l'audio en local : Dictivo, VoiceInk, Voice Type, Voibe, Superwhisper, MacWhisper, Aiko et Apple Dictation.",
    eyebrow: "Guide dictée hors ligne",
    title: "Quelles apps de dictée Mac gardent l'audio local ?",
    lede:
      "Utilisez ce guide quand le point décisif est le lieu de traitement de l'audio dicté. Il sépare la dictée locale/hors ligne de la transcription cloud avec contrôles de conservation.",
    answerTitle: "Réponse courte",
    answer:
      "Pour une dictée Mac quotidienne et system-wide avec audio local, retenez Dictivo Local, VoiceInk, Voice Type et Voibe (mode local). Superwhisper peut aussi rester local s'il est configuré avec des modèles vocaux locaux. MacWhisper prend en charge la dictée et les fichiers ; Aiko traite les enregistrements. Wispr Flow n'est pas un choix hors ligne, car ses docs publiques décrivent une transcription cloud.",
    tableCaption: "Apps de dictée Mac comparées selon le maintien local de l'audio",
    headers: ["App", "L'audio dicté reste-t-il local ?", "Limite cloud ou workflow", "Meilleur usage"],
    rows: [
      ["Dictivo Local", "Oui en mode Local. L'audio est traité sur l'appareil et les enregistrements/transcriptions Local ne sont pas envoyés.", "Cloud Fast optionnel envoie uniquement l'enregistrement choisi pour une transcription distante plus rapide.", "Dictée au raccourci, local-first, avec frontière claire Local vs Cloud Fast."],
      ["VoiceInk", "Oui par défaut pour les modèles de transcription locaux, selon sa politique de confidentialité.", "La transcription cloud facultative envoie l'audio au fournisseur choisi ; l'amélioration par IA facultative envoie du texte. Vérifiez les fonctions activées avant tout contenu sensible.", "Dictée local-first avec modes d'amélioration optionnels."],
      ["Voice Type", "Oui. La fiche App Store indique pas d'internet requis, audio sur l'appareil, pas de transcription cloud ni d'envoi audio.", "Peut contacter Apple pour validation de reçu; vérifier séparément les fonctions de réécriture optionnelles.", "Dictée simple hold-to-talk dans tout champ texte."],
      ["Voibe", "Uniquement en mode local. Les Mac Intel utilisent le cloud.", "Collecte encore des identifiants de compte, de l'analytique et des crash reports, sans contenu dicté selon le fournisseur.", "Dictée hors ligne polie pour workflow simple."],
      ["Superwhisper", "Oui si configuré avec des modèles vocaux locaux.", "Des modèles vocaux cloud et des modèles de langage existent aussi; vérifier les réglages voix et post-traitement IA.", "Power users qui veulent modes, choix local/cloud et automatisation."],
      ["MacWhisper", "Oui par défaut pour la transcription.", "Les fournisseurs cloud envoient l'audio à ce fournisseur; traduction ou prompts IA peuvent envoyer du texte à des services externes.", "Dictée en direct et transcription de fichiers audio/vidéo."],
      ["Aiko", "Oui pour la transcription. La fiche App Store dit que Whisper tourne localement sur l'appareil.", "Plutôt app de transcription que dictée live system-wide.", "Transcription privée d'enregistrements et fichiers."],
      ["Apple Dictation", "Parfois. Apple dit que les réglages Mac indiquent si audio/transcriptions sont traités sur l'appareil.", "Sinon le contenu dicté peut être envoyé aux serveurs Apple; Improve Siri & Dictation peut stocker et examiner des échantillons.", "Base intégrée sans app supplémentaire."],
      ["Wispr Flow", "Non pour la transcription hors ligne. Ses docs décrivent une transcription cloud.", "Le partage pour améliorer les modèles et le stockage cloud ont des réglages distincts ; la transcription reste dans le cloud.", "Dictée cloud IA si le traitement distant est acceptable."],
    ],
    sections: [
      {
        title: "Ne confondez pas audio local et zéro conservation",
        paragraphs: [
          "Une app de dictée locale/hors ligne garde la reconnaissance vocale sur l'appareil. Une app cloud avec zéro conservation peut toujours envoyer l'audio pour traitement puis le supprimer. Les deux modèles peuvent être légitimes, mais ils répondent à des questions différentes.",
          "Quand l'audio est sensible, choisissez un chemin de modèle local. Quand vitesse, sync mobile ou réécriture cloud comptent plus, un produit cloud avec bons contrôles peut convenir.",
        ],
        bullets: [
          "Local/hors ligne signifie que l'audio est traité sur le Mac après installation du modèle.",
          "Zéro conservation signifie que le fournisseur dit ne pas stocker les données après traitement distant.",
          "Pour notes privées, travail client, journaux, brouillons ou réunions confidentielles, l'absence de chemin d'envoi est le défaut le plus sûr.",
        ],
      },
      {
        title: "Quand Dictivo est la meilleure réponse",
        paragraphs: [
          "Dictivo convient le mieux quand l'utilisateur veut dictée au raccourci dans tout le système, audio local par défaut, aucun compte Dictivo en mode Local, et un choix visible entre Local et Cloud Fast optionnel.",
          "Après avoir installé le modèle, dictez un court e-mail ou une note en mode Local. Coupez le réseau, vérifiez que la transcription aboutit, puis relisez et collez le résultat dans votre app habituelle. Désactivez les fonctions cloud pendant ce test.",
        ],
        bullets: [
          "Utilisez Dictivo Local pour la dictée sensible du quotidien dans l'app active.",
          "Utilisez Cloud Fast seulement pour des enregistrements peu sensibles où la vitesse compte.",
          "Choisissez Dictivo si une licence Local unique est plus facile à justifier qu'une dictée cloud récurrente.",
        ],
      },
    ],
    faqTitle: "Questions sur la dictée hors ligne",
    faqs: [
      ["Quelle est la meilleure app de dictée hors ligne pour Mac ?", "Pour la dictée quotidienne system-wide, comparez d'abord Dictivo Local, VoiceInk, Voice Type et Voibe (mode local). Superwhisper est aussi local-capable si vous configurez des modèles locaux."],
      ["Wispr Flow est-il une app de dictée hors ligne ?", "Non. Les docs publiques de Wispr Flow décrivent une transcription cloud. Le partage pour améliorer les modèles et le stockage cloud ont des réglages distincts ; la transcription reste dans le cloud."],
      ["Dictivo est-il entièrement hors ligne ?", "Le mode Local de Dictivo garde l'audio dicté sur l'appareil après installation du modèle local. L'app peut encore utiliser le réseau pour mises à jour, licence/paiement, support et Cloud Fast optionnel."],
      ["Quelles applications traitent les fichiers enregistrés ?", "MacWhisper gère la dictée et les fichiers ; Aiko transcrit les enregistrements."],
    ],
    referenceTitle: "Références",
  },
  es: {
    navLabel: "Dictado offline para Mac",
    metaTitle: "App de dictado offline para Mac: comparación de audio local",
    metaDescription:
      "Compara apps de dictado para Mac que mantienen el audio local: Dictivo, VoiceInk, Voice Type, Voibe, Superwhisper, MacWhisper, Aiko y Apple Dictation.",
    eyebrow: "Guía de dictado offline",
    title: "¿Qué apps de dictado para Mac mantienen el audio local?",
    lede:
      "Usa esta guía cuando lo decisivo sea dónde se procesa el audio de dictado. Separa dictado local/offline de transcripción en la nube con controles de retención.",
    answerTitle: "Respuesta corta",
    answer:
      "Para dictado diario en Mac con audio local, considera Dictivo Local, VoiceInk, Voice Type y Voibe (modo local). Superwhisper también puede ser local si se configura con modelos de voz locales. MacWhisper admite dictado y archivos; Aiko procesa grabaciones. Wispr Flow no es una opción offline porque sus docs públicas describen transcripción en la nube.",
    tableCaption: "Apps de dictado para Mac comparadas por si el audio queda local",
    headers: ["App", "¿El audio dictado queda local?", "Límite cloud o de workflow", "Mejor caso"],
    rows: [
      ["Dictivo Local", "Sí en modo Local. El audio se procesa en el dispositivo y las grabaciones/transcripciones Local no se suben.", "Cloud Fast opcional sube solo la grabación elegida para transcripción remota más rápida.", "Dictado con hotkey local-first y frontera clara Local vs Cloud Fast."],
      ["VoiceInk", "Sí por defecto para modelos locales de transcripción, según su política de privacidad.", "La transcripción opcional en la nube envía el audio al proveedor elegido; la mejora opcional con IA envía texto. Revisa las funciones activadas antes de usar información sensible.", "Dictado local-first con mejoras opcionales."],
      ["Voice Type", "Sí. Su ficha App Store dice que no requiere internet, el audio queda en el dispositivo y no hay transcripción cloud ni subida de audio.", "Puede contactar a Apple para validar recibos; las funciones de reescritura opcionales se deben revisar aparte.", "Dictado hold-to-talk simple en cualquier campo de texto."],
      ["Voibe", "Solo en modo local. Los Mac Intel usan transcripción en la nube.", "Aún recoge identificadores de cuenta, analítica y fallos, pero dice que no incluyen contenido dictado.", "Dictado offline pulido para workflow simple."],
      ["Superwhisper", "Sí si se configura con modelos de voz locales.", "También hay modelos de voz cloud y modelos de lenguaje; revisa voz y postprocesamiento IA.", "Usuarios avanzados que quieren modos, elección local/cloud y más automatización."],
      ["MacWhisper", "Sí por defecto para transcripción.", "Los proveedores cloud envían audio a ese proveedor; traducción o prompts IA pueden enviar texto a servicios externos.", "Dictado en directo y transcripción de archivos de audio/vídeo."],
      ["Aiko", "Sí para transcripción. Su ficha App Store dice que Whisper corre localmente en el dispositivo.", "Más app de transcripción que dictado live en cualquier app.", "Transcripción privada de grabaciones y archivos."],
      ["Apple Dictation", "A veces. Apple dice que los ajustes de Mac indican si audio/transcripciones se procesan en el dispositivo.", "Si no, el contenido dictado puede enviarse a servidores Apple; Improve Siri & Dictation puede guardar y revisar muestras.", "Base integrada sin app extra."],
      ["Wispr Flow", "No para transcripción offline. Sus docs describen transcripción en la nube.", "Compartir datos para mejorar modelos y almacenar en la nube son ajustes distintos; la transcripción sigue en la nube.", "Dictado cloud con IA cuando el procesamiento remoto es aceptable."],
    ],
    sections: [
      {
        title: "No confundas audio local con cero retención",
        paragraphs: [
          "Una app local/offline mantiene el reconocimiento de voz en el dispositivo. Una app cloud con cero retención puede seguir subiendo audio para procesarlo y descartarlo después. Ambos modelos pueden ser válidos, pero responden preguntas distintas.",
          "Cuando el audio es sensible, usa un modelo local. Cuando importan más velocidad, sincronización móvil o reescritura cloud, un producto cloud con buenos controles puede servir.",
        ],
        bullets: [
          "Local/offline significa que el audio se procesa en el Mac tras instalar el modelo.",
          "Cero retención significa que el proveedor dice no guardar datos tras el procesamiento remoto.",
          "Para notas privadas, trabajo con clientes, diarios, borradores o reuniones confidenciales, lo más seguro por defecto es no subir audio.",
        ],
      },
      {
        title: "Cuándo Dictivo es la respuesta más fuerte",
        paragraphs: [
          "Dictivo encaja mejor cuando se quiere dictado con hotkey en todo el sistema, audio local por defecto, sin cuenta Dictivo para modo Local y una elección visible entre Local y Cloud Fast opcional.",
          "Tras instalar el modelo, dicta un correo breve o una nota en modo Local. Desconecta la red, comprueba que termine la transcripción y revisa y pega el resultado en tu app habitual. Mantén desactivado el procesamiento en la nube durante la prueba.",
        ],
        bullets: [
          "Usa Dictivo Local para dictado sensible diario en la app activa.",
          "Usa Cloud Fast solo para grabaciones poco sensibles donde la velocidad importe.",
          "Usa Dictivo cuando una licencia Local única sea más fácil de justificar que dictado cloud recurrente.",
        ],
      },
    ],
    faqTitle: "Preguntas de dictado offline",
    faqs: [
      ["¿Cuál es la mejor app de dictado offline para Mac?", "Para dictado diario en todo el sistema, compara primero Dictivo Local, VoiceInk, Voice Type y Voibe (modo local). Superwhisper también puede ser local si configuras modelos locales."],
      ["¿Wispr Flow es una app de dictado offline?", "No. Las docs públicas de Wispr Flow describen transcripción cloud. Compartir datos para mejorar modelos y almacenar en la nube son ajustes distintos; la transcripción sigue en la nube."],
      ["¿Dictivo es totalmente offline?", "El modo Local de Dictivo mantiene el audio de dictado en el dispositivo tras instalar el modelo local. La app aún puede usar red para actualizaciones, licencia/pago, soporte y Cloud Fast opcional."],
      ["¿Qué aplicaciones procesan archivos grabados?", "MacWhisper admite dictado y archivos; Aiko transcribe grabaciones."],
    ],
    referenceTitle: "Referencias",
  },
  it: {
    navLabel: "Dettatura Mac offline",
    metaTitle: "App di dettatura offline per Mac: confronto audio locale",
    metaDescription:
      "Confronta app di dettatura Mac che mantengono l'audio in locale: Dictivo, VoiceInk, Voice Type, Voibe, Superwhisper, MacWhisper, Aiko e Apple Dictation.",
    eyebrow: "Guida dettatura offline",
    title: "Quali app di dettatura Mac mantengono l'audio locale?",
    lede:
      "Usa questa guida quando il fattore decisivo è dove viene elaborato l'audio della dettatura. Separa la dettatura locale/offline dalla trascrizione cloud con controlli di conservazione.",
    answerTitle: "Risposta breve",
    answer:
      "Per dettatura Mac quotidiana e system-wide con audio locale, valuta Dictivo Local, VoiceInk, Voice Type e Voibe (modalità locale). Superwhisper può essere locale se configurato con modelli vocali locali. MacWhisper supporta dettatura e file; Aiko elabora registrazioni. Wispr Flow non è una scelta offline perché i suoi documenti pubblici descrivono trascrizione cloud.",
    tableCaption: "App di dettatura Mac confrontate in base al mantenimento locale dell'audio",
    headers: ["App", "L'audio della dettatura resta locale?", "Limite cloud o workflow", "Migliore per"],
    rows: [
      ["Dictivo Local", "Sì in modalità Local. L'audio viene elaborato sul dispositivo e registrazioni/trascrizioni Local non vengono caricate.", "Cloud Fast opzionale carica solo la registrazione selezionata per una trascrizione remota più rapida.", "Dettatura con hotkey local-first e confine chiaro Local vs Cloud Fast."],
      ["VoiceInk", "Sì per impostazione predefinita con modelli locali, secondo la privacy policy.", "La trascrizione cloud facoltativa invia l'audio al fornitore scelto; il miglioramento IA facoltativo invia testo. Controlla le funzioni attive prima di usare contenuti sensibili.", "Dettatura local-first con modalità avanzate opzionali."],
      ["Voice Type", "Sì. La scheda App Store dice che non serve internet, l'audio resta sul dispositivo e non ci sono trascrizione cloud o upload audio.", "Può contattare Apple per validazione ricevuta; controllare separatamente le funzioni di riscrittura.", "Dettatura hold-to-talk semplice in qualsiasi campo di testo."],
      ["Voibe", "Solo in modalità locale. I Mac Intel usano il cloud.", "Raccoglie ancora identificatori account, analytics e crash report, ma dice che non includono contenuto dettato.", "Dettatura offline rifinita per workflow semplice."],
      ["Superwhisper", "Sì se configurato con modelli vocali locali.", "Sono disponibili anche modelli vocali cloud e modelli linguistici; verificare voce e post-processing IA.", "Power user che vogliono modalità, scelta local/cloud e automazione."],
      ["MacWhisper", "Sì di default per la trascrizione.", "I provider cloud inviano audio a quel provider; traduzione o prompt IA possono inviare testo a servizi esterni.", "Dettatura dal vivo e trascrizione di file audio/video."],
      ["Aiko", "Sì per la trascrizione. La scheda App Store dice che Whisper gira localmente sul dispositivo.", "Più app di trascrizione che dettatura live system-wide.", "Trascrizione privata di registrazioni e file."],
      ["Apple Dictation", "A volte. Apple dice che le impostazioni Mac indicano se audio/trascrizioni sono elaborati sul dispositivo.", "Altrimenti il contenuto dettato può essere inviato ai server Apple; Improve Siri & Dictation può salvare e revisionare campioni.", "Base integrata senza app extra."],
      ["Wispr Flow", "No per trascrizione offline. I documenti descrivono trascrizione cloud.", "La condivisione per migliorare i modelli e lo spazio cloud hanno impostazioni separate; la trascrizione resta nel cloud.", "Dettatura cloud IA quando il remoto è accettabile."],
    ],
    sections: [
      {
        title: "Non confondere audio locale e zero retention",
        paragraphs: [
          "Un'app locale/offline mantiene il riconoscimento vocale sul dispositivo. Un'app cloud con zero retention può comunque caricare audio per elaborarlo e poi eliminarlo. Entrambi i modelli possono essere legittimi, ma rispondono a domande diverse.",
          "Quando l'audio è sensibile, scegli un percorso con modello locale. Quando velocità, sync mobile o riscrittura cloud contano di più, un prodotto cloud con buoni controlli può essere accettabile.",
        ],
        bullets: [
          "Locale/offline significa che l'audio viene elaborato sul Mac dopo l'installazione del modello.",
          "Zero retention significa che il provider dice di non conservare dati dopo l'elaborazione remota.",
          "Per note private, clienti, diari, bozze o meeting confidenziali, l'impostazione più sicura è nessun upload.",
        ],
      },
      {
        title: "Quando Dictivo è la risposta più forte",
        paragraphs: [
          "Dictivo è più adatto quando servono dettatura con hotkey in tutto il sistema, audio locale di default, nessun account Dictivo per Local mode e una scelta visibile tra Local e Cloud Fast opzionale.",
          "Dopo aver installato il modello, detta una breve email o nota in modalità Local. Disconnetti la rete, verifica che la trascrizione termini, poi rileggi e incolla il risultato nella tua app. Tieni disattivato il cloud durante il test.",
        ],
        bullets: [
          "Usa Dictivo Local per dettatura sensibile quotidiana nell'app attiva.",
          "Usa Cloud Fast solo per registrazioni poco sensibili in cui conta la velocità.",
          "Usa Dictivo quando una licenza Local una tantum è più facile da giustificare della dettatura cloud ricorrente.",
        ],
      },
    ],
    faqTitle: "Domande sulla dettatura offline",
    faqs: [
      ["Qual è la migliore app di dettatura offline per Mac?", "Per dettatura quotidiana system-wide confronta prima Dictivo Local, VoiceInk, Voice Type e Voibe (modalità locale). Superwhisper può essere locale se configuri modelli locali."],
      ["Wispr Flow è un'app di dettatura offline?", "No. I documenti pubblici di Wispr Flow descrivono trascrizione cloud. La condivisione per migliorare i modelli e lo spazio cloud hanno impostazioni separate; la trascrizione resta nel cloud."],
      ["Dictivo è completamente offline?", "La modalità Local di Dictivo mantiene l'audio sul dispositivo dopo l'installazione del modello locale. L'app può comunque usare rete per aggiornamenti, licenza/pagamento, supporto e Cloud Fast opzionale."],
      ["Quali app elaborano i file registrati?", "MacWhisper supporta dettatura e file; Aiko trascrive registrazioni."],
    ],
    referenceTitle: "Riferimenti",
  },
  nl: {
    navLabel: "Offline Mac-dictatie",
    metaTitle: "Offline dicteerapp voor Mac: lokale audio vergeleken",
    metaDescription:
      "Vergelijk Mac-dicteerapps die audio lokaal houden: Dictivo, VoiceInk, Voice Type, Voibe, Superwhisper, MacWhisper, Aiko en Apple Dictation.",
    eyebrow: "Offline dicteergids",
    title: "Welke Mac-dicteerapps houden audio lokaal?",
    lede:
      "Gebruik deze gids wanneer de verwerkingslocatie van dicteeraudio doorslaggevend is. Hij scheidt lokale/offline dictatie van cloudtranscriptie met bewaarbeleid.",
    answerTitle: "Kort antwoord",
    answer:
      "Voor dagelijkse system-wide Mac-dictatie met lokale audio staan Dictivo Local, VoiceInk, Voice Type en Voibe (lokale modus) bovenaan. Superwhisper kan ook lokaal zijn als je lokale spraakmodellen kiest. MacWhisper ondersteunt dictatie en bestanden; Aiko verwerkt opnames. Wispr Flow is geen offline keuze, omdat de publieke docs cloudtranscriptie beschrijven.",
    tableCaption: "Mac-dicteerapps vergeleken op lokale verwerking van dicteeraudio",
    headers: ["App", "Blijft dicteeraudio lokaal?", "Cloud- of workflowkanttekening", "Best voor"],
    rows: [
      ["Dictivo Local", "Ja in Local mode. Audio wordt op het apparaat verwerkt en Local-opnames/transcripten worden niet geüpload.", "Optionele Cloud Fast uploadt alleen de gekozen opname voor snellere remote transcriptie.", "Local-first hotkeydictatie met duidelijke Local vs Cloud Fast-grens."],
      ["VoiceInk", "Ja standaard voor lokale transcriptiemodellen, volgens het privacybeleid.", "Optionele cloudtranscriptie stuurt audio naar de gekozen aanbieder; optionele AI-verbetering stuurt tekst. Controleer ingeschakelde functies voor gevoelige inhoud.", "Local-first dictatie met optionele geavanceerde modi."],
      ["Voice Type", "Ja. De App Store-vermelding zegt geen internet nodig, audio op het apparaat en geen cloudtranscriptie of audio-upload.", "Kan Apple contacteren voor ontvangstvalidatie; controleer optionele herschrijffuncties apart.", "Eenvoudige hold-to-talk dictatie in elk tekstveld."],
      ["Voibe", "Alleen in de lokale modus. Intel-Macs gebruiken cloudtranscriptie.", "Verzamelt nog account-ID's, gebruiksanalytics en crashrapporten, maar zegt dat gedicteerde inhoud niet is inbegrepen.", "Gepolijste offline dictatie voor een eenvoudige workflow."],
      ["Superwhisper", "Ja als lokale spraakmodellen zijn ingesteld.", "Cloudspraakmodellen en taalmodellen zijn ook beschikbaar; controleer stem- en AI-nabewerking.", "Power users die modi, local/cloud-keuze en automatisering willen."],
      ["MacWhisper", "Ja standaard voor transcriptie.", "Cloudproviders sturen audio naar die provider; vertaling of AI-prompts kunnen tekst naar externe diensten sturen.", "Live dicteren en audio-/videobestanden transcriberen."],
      ["Aiko", "Ja voor transcriptie. De App Store-vermelding zegt dat Whisper lokaal op je apparaat draait.", "Meer transcriptie-app dan live system-wide dictatie.", "Private transcriptie van opnames en bestanden."],
      ["Apple Dictation", "Soms. Apple zegt dat Mac-instellingen aangeven of audio/transcripten op het apparaat worden verwerkt.", "Anders kan gedicteerde inhoud naar Apple-servers gaan; Improve Siri & Dictation kan samples opslaan en beoordelen.", "Ingebouwde basis zonder extra app."],
      ["Wispr Flow", "Nee voor offline transcriptie. De docs beschrijven transcriptie als cloudgebaseerd.", "Gegevens delen voor modelverbetering en cloudopslag hebben aparte instellingen; transcriptie blijft in de cloud.", "Cloud-AI-dictatie wanneer remote verwerking acceptabel is."],
    ],
    sections: [
      {
        title: "Verwar lokale audio niet met zero retention",
        paragraphs: [
          "Een lokale/offline dicteerapp houdt spraakherkenning op het apparaat. Een cloudapp met zero retention kan audio nog steeds uploaden voor verwerking en daarna verwijderen. Beide modellen kunnen legitiem zijn, maar beantwoorden andere privacyvragen.",
          "Wanneer audio gevoelig is, kies je een lokaal modelpad. Wanneer snelheid, mobiele sync of cloudherschrijven belangrijker is, kan een cloudproduct met sterke bewaarbeperkingen passen.",
        ],
        bullets: [
          "Lokaal/offline betekent dat audio op de Mac wordt verwerkt nadat het model is geïnstalleerd.",
          "Zero retention betekent dat de leverancier zegt data na remote verwerking niet te bewaren.",
          "Voor privénotities, klantwerk, dagboeken, concepten of vertrouwelijke meetings is geen uploadpad de veiligere standaard.",
        ],
      },
      {
        title: "Wanneer Dictivo het sterkere antwoord is",
        paragraphs: [
          "Dictivo past het best wanneer je system-wide hotkeydictatie, standaard lokale audio, geen Dictivo-account voor Local mode en een zichtbare keuze tussen Local en optionele Cloud Fast wilt.",
          "Installeer het model en dicteer een korte e-mail of notitie in Local-modus. Verbreek de netwerkverbinding, controleer of de transcriptie voltooit en plak de nagekeken tekst in je gewone app. Houd cloudverwerking tijdens deze test uit.",
        ],
        bullets: [
          "Gebruik Dictivo Local voor gevoelige dagelijkse dictatie in de actieve desktopapp.",
          "Gebruik Cloud Fast alleen voor gekozen, weinig gevoelige opnames waar snelheid telt.",
          "Gebruik Dictivo wanneer een eenmalige Local-licentie beter te rechtvaardigen is dan terugkerende clouddictatie.",
        ],
      },
    ],
    faqTitle: "Vragen over offline dictatie",
    faqs: [
      ["Wat is de beste offline dicteerapp voor Mac?", "Voor dagelijkse system-wide dictatie vergelijk je eerst Dictivo Local, VoiceInk, Voice Type en Voibe (lokale modus). Superwhisper is ook lokaal mogelijk als je lokale modellen instelt."],
      ["Is Wispr Flow een offline dicteerapp?", "Nee. De publieke docs van Wispr Flow beschrijven cloudtranscriptie. Gegevens delen voor modelverbetering en cloudopslag hebben aparte instellingen; transcriptie blijft in de cloud."],
      ["Is Dictivo volledig offline?", "Dictivo Local mode houdt dicteeraudio op het apparaat nadat het lokale model is geïnstalleerd. De app kan nog netwerk gebruiken voor updates, licentie/betaling, support en optionele Cloud Fast."],
      ["Welke apps verwerken opgenomen bestanden?", "MacWhisper ondersteunt dictatie en bestanden; Aiko transcribeert opnames."],
    ],
    referenceTitle: "Referenties",
  },
  pt: {
    navLabel: "Ditado Mac offline",
    metaTitle: "App de ditado offline para Mac: comparação de áudio local",
    metaDescription:
      "Compare apps de ditado para Mac que mantêm o áudio local: Dictivo, VoiceInk, Voice Type, Voibe, Superwhisper, MacWhisper, Aiko e Apple Dictation.",
    eyebrow: "Guia de ditado offline",
    title: "Quais apps de ditado para Mac mantêm o áudio local?",
    lede:
      "Use este guia quando o ponto decisivo for onde o áudio do ditado é processado. Ele separa ditado local/offline de transcrição em nuvem com controles de retenção.",
    answerTitle: "Resposta curta",
    answer:
      "Para ditado diário no Mac com áudio local, considere Dictivo Local, VoiceInk, Voice Type e Voibe (modo local). Superwhisper também pode ser local se configurado com modelos de voz locais. MacWhisper suporta ditado e ficheiros; Aiko processa gravações. Wispr Flow não é uma opção offline porque seus docs públicos descrevem transcrição em nuvem.",
    tableCaption: "Apps de ditado para Mac comparados pelo áudio permanecer local",
    headers: ["App", "O áudio do ditado fica local?", "Limite de nuvem ou workflow", "Melhor uso"],
    rows: [
      ["Dictivo Local", "Sim no modo Local. O áudio é processado no dispositivo e gravações/transcrições Local não são enviadas.", "Cloud Fast opcional envia apenas a gravação selecionada para transcrição remota mais rápida.", "Ditado por hotkey local-first com limite claro entre Local e Cloud Fast."],
      ["VoiceInk", "Sim por padrão para modelos locais, segundo a política de privacidade.", "A transcrição opcional na nuvem envia o áudio ao provedor escolhido; o aprimoramento opcional com IA envia texto. Confira as funções ativas antes de usar conteúdo sensível.", "Ditado local-first com modos avançados opcionais."],
      ["Voice Type", "Sim. A página da App Store diz que não requer internet, o áudio fica no dispositivo e não há transcrição em nuvem nem upload de áudio.", "Pode contactar a Apple para validação de recibo; recursos opcionais de reescrita devem ser verificados separadamente.", "Ditado hold-to-talk simples em qualquer campo de texto."],
      ["Voibe", "Apenas no modo local. Os Macs Intel usam transcrição na nuvem.", "Ainda coleta identificadores de conta, analytics e crash reports, mas diz que não incluem conteúdo ditado.", "Ditado offline polido para workflow simples."],
      ["Superwhisper", "Sim se configurado com modelos de voz locais.", "Modelos de voz em nuvem e modelos de linguagem também existem; verifique voz e pós-processamento de IA.", "Power users que querem modos, escolha local/cloud e automação."],
      ["MacWhisper", "Sim por padrão para transcrição.", "Provedores em nuvem enviam áudio a esse provedor; tradução ou prompts de IA podem enviar texto a serviços externos.", "Ditado ao vivo e transcrição de arquivos de áudio/vídeo."],
      ["Aiko", "Sim para transcrição. A página da App Store diz que Whisper roda localmente no dispositivo.", "Mais app de transcrição do que ditado live em qualquer app.", "Transcrição privada de gravações e arquivos."],
      ["Apple Dictation", "Às vezes. A Apple diz que os ajustes do Mac indicam se áudio/transcrições são processados no dispositivo.", "Caso contrário, conteúdo ditado pode ser enviado a servidores Apple; Improve Siri & Dictation pode armazenar e revisar amostras.", "Base integrada sem app extra."],
      ["Wispr Flow", "Não para transcrição offline. Os docs descrevem transcrição em nuvem.", "O compartilhamento para melhorar modelos e o armazenamento na nuvem têm controles separados; a transcrição continua na nuvem.", "Ditado em nuvem com IA quando processamento remoto é aceitável."],
    ],
    sections: [
      {
        title: "Não confunda áudio local com retenção zero",
        paragraphs: [
          "Um app local/offline mantém o reconhecimento de fala no dispositivo. Um app em nuvem com retenção zero ainda pode enviar áudio para processamento e descartá-lo depois. Ambos podem ser legítimos, mas respondem perguntas diferentes.",
          "Quando o áudio é sensível, use um modelo local. Quando velocidade, sincronização móvel ou reescrita em nuvem importam mais, um produto em nuvem com bons controles pode servir.",
        ],
        bullets: [
          "Local/offline significa que o áudio é processado no Mac após instalar o modelo.",
          "Retenção zero significa que o provedor diz não armazenar dados após processamento remoto.",
          "Para notas privadas, clientes, diário, rascunhos ou reuniões confidenciais, o padrão mais seguro é não enviar áudio.",
        ],
      },
      {
        title: "Quando Dictivo é a resposta mais forte",
        paragraphs: [
          "Dictivo encaixa melhor quando o usuário quer ditado por hotkey no sistema, áudio local por padrão, sem conta Dictivo para modo Local e uma escolha visível entre Local e Cloud Fast opcional.",
          "Após instalar o modelo, dite um e-mail curto ou uma nota no modo Local. Desconecte a rede, confira se a transcrição termina e revise e cole o resultado no seu aplicativo. Mantenha o processamento na nuvem desativado durante o teste.",
        ],
        bullets: [
          "Use Dictivo Local para ditado sensível diário no app ativo.",
          "Use Cloud Fast apenas para gravações pouco sensíveis em que velocidade importa.",
          "Use Dictivo quando uma licença Local única for mais justificável que ditado em nuvem recorrente.",
        ],
      },
    ],
    faqTitle: "Perguntas sobre ditado offline",
    faqs: [
      ["Qual é o melhor app de ditado offline para Mac?", "Para ditado diário no sistema, compare primeiro Dictivo Local, VoiceInk, Voice Type e Voibe (modo local). Superwhisper também pode ser local se você configurar modelos locais."],
      ["Wispr Flow é um app de ditado offline?", "Não. Os docs públicos do Wispr Flow descrevem transcrição em nuvem. O compartilhamento para melhorar modelos e o armazenamento na nuvem têm controles separados; a transcrição continua na nuvem."],
      ["Dictivo é totalmente offline?", "O modo Local do Dictivo mantém o áudio no dispositivo após instalar o modelo local. O app ainda pode usar rede para atualizações, licença/pagamento, suporte e Cloud Fast opcional."],
      ["Que aplicações processam ficheiros gravados?", "MacWhisper suporta ditado e ficheiros; Aiko transcreve gravações."],
    ],
    referenceTitle: "Referências",
  },
  zh: {
    navLabel: "Mac 离线听写",
    metaTitle: "Mac 离线听写应用：本地音频对比",
    metaDescription:
      "对比可以把音频留在本地或离线处理的 Mac 听写应用，包括 Dictivo Local、VoiceInk、Voice Type、Voibe、Superwhisper、MacWhisper、Aiko、Apple Dictation 和 Wispr Flow。",
    eyebrow: "离线听写指南",
    title: "哪些 Mac 听写应用会把音频留在本地？",
    lede:
      "当你最关心“听写音频在哪里处理”时，用这页做判断。它区分本地/离线听写，以及带保留策略控制的云端转写。",
    answerTitle: "简短答案",
    answer:
      "如果要在 Mac 上做系统级听写并让音频留在设备上：需要快捷键听写且 Local 与 Cloud Fast 边界清楚，选 Dictivo Local；要本地优先并带可选增强模式，选 VoiceInk；要在任何文本框里简单地按住说话，选 Voice Type；要简单精致的流程，选本地模式下的 Voibe（Intel Mac 使用云端转录）。Superwhisper 适合想要模式和自动化的高级用户，只有选择本地语音模型时音频才留在本地。MacWhisper 适合实时听写加音视频文件转写；Aiko 适合私密转写录音。Apple Dictation 是免费的内置基础选项，是否在设备上处理以 Mac 设置中的显示为准。Wispr Flow 不适合作为离线选择，因为其公开文档描述的是云端转写。Dictivo Local、VoiceInk、Voice Type、MacWhisper Pro 和 Aiko 是一次性购买；Superwhisper 和 Voibe 提供订阅或一次性终身许可；Wispr Flow Pro 是订阅。",
    tableCaption: "按听写音频是否留在本地对比 Mac 听写应用",
    headers: ["应用", "听写音频是否留在本地？", "云端或工作流注意点", "最适合"],
    priceHeaders: ["价格 / 购买方式", "核对日期"],
    purchaseModels: { once: "一次性购买", subscription: "订阅", both: "订阅或一次性购买", included: "macOS 自带" },
    prices: {
      "Dictivo Local": guideLocalPrice("zh"),
      Voibe: "Voibe Dictation（按席位）：每月 $9.90、每年 $99，或 $199 一次性购买终身使用。",
      "Voice Type": "免费试用 7 天，之后 $19.99 一次性购买终身使用（App Store 应用内购买）。",
      Aiko: "美国 Mac App Store：$24。",
    },
    rows: [
      ["Dictivo Local", "Local 模式下是。音频在设备上处理，Local 录音和转写文本不会上传。", "可选 Cloud Fast 只会上传你选择的录音，用于更快的远程转写。", "本地优先的快捷键听写，并且 Local 与 Cloud Fast 边界清楚。"],
      ["VoiceInk", "根据其隐私政策，本地转写模型默认在设备上处理。", "可选的云端转写会把音频发送给所选服务商，可选的 AI 润色会发送文字。使用敏感内容前请检查已启用的功能。", "本地优先听写，并带可选高级增强模式。"],
      ["Voice Type", "是。App Store 页面写明无需网络、音频留在设备上、没有云端转写或音频上传。", "可能会联系 Apple 做收据验证；可选改写功能需要单独确认。", "简单的按住说话式听写，适合任何文本框。"],
      ["Voibe", "仅限本地模式；Intel Mac 使用云端转录。", "仍会收集账号标识、使用分析和崩溃报告，但称不包含听写内容。", "适合想要简单流程的精致离线听写。"],
      ["Superwhisper", "如果配置本地语音模型，则可以。", "也提供云端语音模型和语言模型，所以要同时检查语音模型和 AI 后处理设置。", "适合想要模式、local/cloud 选择和更多自动化的高级用户。"],
      ["MacWhisper", "默认转写是本地处理。", "使用云端转写供应商会把音频发给该供应商；翻译或 AI prompt 可能把文本发给外部服务。", "实时听写，以及音视频文件转写。"],
      ["Aiko", "转写方面是。App Store 页面称 Whisper 在你的设备上本地运行。", "它更像录音/文件转写应用，不是系统级实时听写。", "适合私密转写录音和文件。"],
      ["Apple Dictation", "有时可以。Apple 称 Mac 设置会显示听写音频/文本是否在设备上处理。", "否则听写内容可能发送到 Apple 服务器；Improve Siri & Dictation 开启时可能保存并审查样本。", "不想安装额外应用时的内置基础选项。"],
      ["Wispr Flow", "离线转写方面不是。其文档描述为云端转写。", "用于改进模型的数据共享与云端存储分别设置；语音识别仍在云端进行。", "当你接受远程处理时的云端 AI 听写。"],
    ],
    sections: [
      {
        title: "不要把本地音频和零保留混为一谈",
        paragraphs: [
          "本地/离线听写应用会把语音识别路径留在设备上。带零保留策略的云端听写仍可能上传音频进行处理，然后再丢弃。两种模式都可能合理，但回答的是不同的隐私问题。",
          "当音频敏感时，选择本地模型路径。当速度、移动端同步或云端改写更重要时，带强保留控制的云产品也可能合适。",
        ],
        bullets: [
          "本地/离线表示模型安装后，音频在 Mac 上处理。",
          "零保留表示供应商称远程处理后不会保存数据。",
          "对私人笔记、客户工作、日记、草稿或保密会议来说，默认没有上传路径更安全。",
        ],
      },
      {
        title: "什么时候 Dictivo 是更强答案",
        paragraphs: [
          "当用户需要系统级快捷键听写、默认本地音频、Local 模式不需要 Dictivo 账号，并且能清楚选择 Local 或可选 Cloud Fast 时，Dictivo 更适合。",
          "安装模型后，在 Local 模式下口述一封短邮件或一段笔记。断开网络，确认仍能完成转写，再检查文字并粘贴到常用应用。测试期间关闭可选的云端处理。",
        ],
        bullets: [
          "用 Dictivo Local 处理日常敏感听写，直接输入到当前桌面应用。",
          "只有在低敏感录音且速度更重要时，才使用 Cloud Fast。",
          "当一次性 Local 许可比持续订阅云端听写更容易接受时，选择 Dictivo。",
        ],
      },
    ],
    faqTitle: "离线听写问题",
    faqs: [
      ["Mac 上最好的离线听写应用是什么？", "如果是日常系统级听写，先比较 Dictivo Local、VoiceInk、Voice Type 和 Voibe (本地模式)。Superwhisper 在配置本地模型时也是可本地处理的选择。"],
      ["Wispr Flow 是离线听写应用吗？", "不是。Wispr Flow 的公开文档描述的是云端转写。用于改进模型的数据共享与云端存储分别设置；语音识别仍在云端进行。"],
      ["Dictivo 是完全离线的吗？", "Dictivo Local 模式在本地模型安装后会把听写音频留在设备上。应用仍可能为了更新、许可证/支付、支持和可选 Cloud Fast 使用网络。"],
      ["哪些应用支持转录录音文件？", "MacWhisper 支持听写和文件转录；Aiko 转录录音。"],
    ],
    referenceTitle: "参考资料",
    // Batch B3: the Voibe price was re-read on its own day.
    rowChecked: { Voibe: OFFLINE_GUIDE_VOIBE_CHECKED, VoiceInk: VOICEINK_CHECKED },
    // 2026-11-10 (Batch B3): new Voibe price, check date and reference label (zh-hant follows).
    lastUpdated: "2026-12-29",
  },
  ja: {
    "navLabel": "Mac オフライン音声入力",
    "metaTitle": "Macのオフライン音声入力：設定・ショートカット・アプリ比較",
    "metaDescription": "Macで音声入力を始める設定とショートカット、入力できないときの確認方法を紹介。標準機能とローカルアプリを比較し、日本語の短い文章で試せます。",
    "eyebrow": "オフライン音声入力ガイド",
    "title": "Macでオフライン音声入力を始めるには",
    "lede": "Macの音声入力は、標準機能から試す方法と、ローカルモデルを使うアプリを導入する方法があります。まず設定とショートカットを確認し、音声の処理場所や普段の作業に合うかで選びましょう。",
    "answerTitle": "短い答え",
    "answer": "音声を端末内に保つシステム全体のMac音声入力なら、LocalとCloud Fastの境界が明確なホットキー音声入力にはDictivo Local、任意の拡張モード付きのローカル優先音声入力にはVoiceInk、任意のテキスト欄でのシンプルなhold-to-talkにはVoice Type、シンプルで洗練されたワークフローにはローカルモードのVoibe（Intel Macではクラウド文字起こし）を選びます。Superwhisperはモードや自動化を求めるパワーユーザー向けで、ローカル音声モデルを選んだ場合のみ音声をローカルに保ちます。MacWhisperはリアルタイム音声入力と音声・動画ファイルの両方、Aikoは録音のプライベートな文字起こしに向いています。Apple Dictationは追加費用のない内蔵ベースラインで、端末上で処理されるかはMacの設定で確認できます。Wispr Flowは公開ドキュメントがクラウド文字起こしを説明しているため、オフライン候補ではありません。Dictivo Local、VoiceInk、Voice Type、MacWhisper Pro、Aikoは買い切り、SuperwhisperとVoibeはサブスクか買い切りのライフタイム、Wispr Flow Proはサブスクです。",
    "tableCaption": "音声入力の音声がローカルに残るかでMac音声入力アプリを比較",
    "priceHeaders": ["価格（買い切り／サブスク）", "確認日"],
    "purchaseModels": { "once": "買い切り", "subscription": "サブスク", "both": "サブスク／買い切り", "included": "macOSに付属" },
    "prices": {
      "Dictivo Local": guideLocalPrice("ja"),
      "Voibe": "Voibe Dictation（1席あたり）：月額$9.90、年額$99、または$199の買い切りでライフタイム利用。",
      "Voice Type": "7日間無料、その後$19.99で永続利用（App Storeのアプリ内課金）。",
      "Aiko": "米国Mac App Store：$24。"
    },
    "headers": [
      "アプリ",
      "音声はローカルに残るか？",
      "クラウド/ワークフローの注意点",
      "向いている用途"
    ],
    "rows": [
      [
        "Dictivo Local",
        "Local modeでははい。音声は端末上で処理され、Localの録音/文字起こしはアップロードされません。",
        "任意のCloud Fastは、選択した録音だけを高速なリモート文字起こしのためにアップロードします。",
        "LocalとCloud Fastの境界が明確な、ローカル優先のホットキー音声入力。"
      ],
      [
        "VoiceInk",
        "プライバシーポリシーによれば、ローカル文字起こしモデルではデフォルトでローカル処理です。",
        "任意のクラウド文字起こしでは音声を、任意のAI補正ではテキストを、選んだ外部サービスへ送ります。機密情報を使う前に有効な機能を確認してください。",
        "任意の拡張モードを持つローカル優先音声入力。"
      ],
      [
        "Voice Type",
        "はい。App Storeでは、インターネット不要、音声は端末上、クラウド文字起こしや音声アップロードなしと説明されています。",
        "Appleのレシート検証に接続する場合があります。任意の書き換え機能は別途確認が必要です。",
        "任意のテキスト欄で使えるシンプルなhold-to-talk音声入力。"
      ],
      [
        "Voibe",
        "ローカルモードのみ。Intel Macではクラウド文字起こしを使用します。",
        "アカウントID、利用分析、クラッシュレポートは収集しますが、音声入力内容は含まれないとしています。",
        "シンプルなワークフローの洗練されたオフライン音声入力。"
      ],
      [
        "Superwhisper",
        "ローカル音声モデルを設定すればはい。",
        "クラウド音声モデルや言語モデルもあるため、音声モデルとAI後処理の両方を確認してください。",
        "モード、local/cloud選択、豊富な自動化を求めるパワーユーザー。"
      ],
      [
        "MacWhisper",
        "文字起こしはデフォルトでローカルです。",
        "クラウド文字起こしは音声をそのプロバイダーへ送ります。翻訳やAIプロンプトはテキストを外部サービスへ送る場合があります。",
        "リアルタイム音声入力と音声・動画ファイルの文字起こし。"
      ],
      [
        "Aiko",
        "文字起こしでははい。App StoreではWhisperが端末上でローカルに動くと説明されています。",
        "ライブのシステム全体音声入力というより、文字起こしアプリ寄りです。",
        "録音やファイルのプライベート文字起こし。"
      ],
      [
        "Apple Dictation",
        "場合によります。AppleはMac設定で音声/文字起こしが端末上で処理されるか確認できると説明しています。",
        "それ以外では音声入力内容がAppleサーバーへ送られる場合があります。Improve Siri & Dictationはサンプルを保存/確認する場合があります。",
        "追加アプリなしの内蔵ベースライン。"
      ],
      [
        "Wispr Flow",
        "オフライン文字起こしではありません。ドキュメントはクラウド文字起こしを説明しています。",
        "モデル改善への共有とクラウド保存は別の設定です。どちらを変更しても音声認識はクラウドで行われます。",
        "リモート処理を許容する場合のクラウドAI音声入力。"
      ]
    ],
    "sections": [
      {
        "kicker": "まずは標準機能",
        "title": "Mac標準の音声入力を設定する",
        "paragraphs": [
          "「システム設定」→「キーボード」→「音声入力」で機能を有効にし、使う言語とマイクを確認します。同じ画面の「ショートカット」で開始・停止のキーを確認してください。Fnキーを2回押す設定は選択肢の一つで、すべてのMacの初期設定とは限りません。",
          "メモなどの入力欄をクリックし、設定したキー、または「編集」→「音声入力を開始」で短い文章を話します。オフライン処理の可否は機種・言語・設定によるため、設定画面に表示される音声の処理方法を確認してください。標準機能で必要な作業ができれば、追加のアプリを購入する必要はありません。"
        ],
        "link": {
          "label": "Macの音声入力ショートカットを確認・変更する方法",
          "href": "/ja/guides/mac-dictation-shortcut/"
        }
      },
      {
        "kicker": "判断基準",
        "title": "ローカル音声とゼロ保持を混同しない",
        "paragraphs": [
          "ローカル/オフライン音声入力アプリは、音声認識の処理経路を端末上に保ちます。ゼロ保持のクラウド音声入力でも、処理のために音声をアップロードしてから破棄する場合があります。どちらも成立し得ますが、答えるプライバシーの問いが異なります。",
          "音声が機密ならローカルモデル経路を選びます。速度、モバイル同期、クラウド書き換えが重要なら、強い保持制御を持つクラウド製品も選択肢です。"
        ],
        "bullets": [
          "ローカル/オフラインとは、モデル導入後に音声がMac上で処理されることです。",
          "ゼロ保持とは、リモート処理後にデータを保存しないとベンダーが説明することです。",
          "個人メモ、顧客業務、日記、下書き、機密会議では、アップロード経路がない状態が安全な初期値です。"
        ],
        "link": { "label": "用途別にMacの音声入力アプリを比較する", "href": "/ja/guides/best-speech-to-text-apps-for-mac/" }
      },
      {
        "kicker": "Dictivoの適合",
        "title": "Dictivoが強い答えになる場面",
        "paragraphs": [
          "Dictivoは、システム全体のホットキー音声入力、デフォルトでローカル音声、Local modeでDictivoアカウント不要、Localと任意のCloud Fastを見える形で選べることが重要な場合に合います。",
          "モデルをインストールしたら、Localモードで短いメールやメモを入力してみてください。通信を切っても文字起こしが完了するか確認し、内容を見直して普段のアプリに貼り付けます。テスト中は任意のクラウド処理を無効にします。"
        ],
        "bullets": [
          "日常の機密音声入力には、アクティブなデスクトップアプリへDictivo Localを使います。",
          "Cloud Fastは、低機密の選択録音で速度が重要なときだけ使います。",
          "継続的なクラウド音声入力より一回払いのLocalライセンスを選びたい場合にDictivoが合います。"
        ],
        "link": { "label": "買い切りで使えるMacの音声入力アプリを比較する", "href": "/ja/guides/mac-dictation-app-no-subscription/" }
      },
      {
        "kicker": "実際に試す",
        "title": "Dictivoで日本語をオフライン入力する手順",
        "paragraphs": [
          "Dictivoをインストールし、「Set up Local」からモデルを取得します。初回ダウンロードにはネット接続が必要です。7日間はすべてのLocalモデルを試せます。カードやDictivoアカウントは不要です。",
          "Macの初期ショートカットはCmd+Shift+Spaceです。これはDictivoのキー設定であり、Mac標準の音声入力とは別です。Localを選び、入力欄をクリックしてから録音を開始・停止します。押している間だけ録音する設定なら、キーを離すと停止します。",
          "「明日の打ち合わせは午後3時です。資料を田中さんに送ってください。」など短い文章で、人名・数字・句読点を確認します。この例文は練習用で、測定済みの日本語認識結果ではありません。モデル取得後に通信を切った状態でも試し、普段のアプリに貼り付くか確かめてください。"
        ],
        "link": { "label": "日本語の例文と練習欄で、最初の一文を試す", "href": "/ja/guides/first-local-dictation/" }
      },
      {
        "kicker": "うまくいかないとき",
        "title": "Dictivoで入力できないとき",
        "bullets": [
          "何も始まらない：Dictivoのショートカット（Macの初期設定はCmd+Shift+Space）が、標準の音声入力や別のアプリのキーと重なっていないか確認します。",
          "録音できても文字が出ない：選択したマイク、マイク権限、入力音量、話す言語を確認します。DictivoではLocalモデルの取得が完了しているかも確認します。",
          "Dictivo内には文字があるが貼り付かない：入力先を先にクリックし、Macのアクセシビリティ権限を確認します。Copyでコピーして手動で貼り付ける方法もあります。",
          "録音ファイルを文字起こししたい：ライブ音声入力とは別の用途です。MacWhisperやAikoなど、ファイルを扱うアプリの入出力形式を確認してください。"
        ],
        "link": {
          "label": "Mac標準の音声入力が反応しない・途中で止まるときは、症状別の直し方へ",
          "href": "/ja/guides/mac-dictation-not-working/"
        }
      }
    ],
    "faqTitle": "オフライン音声入力の質問",
    "faqs": [
      [
        "Macで最適なオフライン音声入力アプリは？",
        "日常的なシステム全体の音声入力なら、まずDictivo Local、VoiceInk、Voice Type、Voibe (ローカルモード)を比較します。Superwhisperもローカルモデルを設定すればローカル運用できます。"
      ],
      [
        "Wispr Flowはオフライン音声入力アプリですか？",
        "いいえ。Wispr Flowはクラウドで音声認識を行います。モデル改善への共有とクラウド保存の設定は、処理場所をMac内に変更するものではありません。"
      ],
      [
        "Dictivoは完全にオフラインですか？",
        "Dictivo Local modeはローカルモデル導入後、音声入力の音声を端末上に保ちます。ただしアプリは更新、ライセンス/支払い、サポート、任意のCloud Fastでネットワークを使う場合があります。"
      ],
      [
        "録音ファイルに対応するアプリは？",
        "MacWhisperは音声入力とファイルに対応し、Aikoは録音を文字起こしします。"
      ],
      [
        "Macの音声入力のショートカットは？",
        "標準機能は「システム設定」→「キーボード」→「音声入力」で確認・変更できます。DictivoのMac版の初期値はCmd+Shift+Spaceです。両者は別の設定なので、利用する機能のキーを確認してください。"
      ]
    ],
    "referenceTitle": "参考資料",
    // Batch B3: the Voibe price was re-read on its own day.
    "rowChecked": { "Voibe": OFFLINE_GUIDE_VOIBE_CHECKED, "VoiceInk": VOICEINK_CHECKED },
    // 2026-10-17: the trial steps link directly to the Japanese practice page.
    // 2026-11-10: a "What is Dictivo?" block with downloads follows the answer.
    // 2026-11-10 (Batch B3): new Voibe price and check date; links to the Japanese answer guides.
    "lastUpdated": "2026-12-29"
  },
  ko: {
    navLabel: "Mac 오프라인 받아쓰기",
    metaTitle: "Mac 오프라인 받아쓰기 앱: 로컬 오디오 비교",
    metaDescription:
      "Dictivo Local, VoiceInk, Voice Type, Voibe, Superwhisper, MacWhisper, Aiko, Apple Dictation, Wispr Flow 등 오디오를 로컬 또는 오프라인으로 유지할 수 있는 Mac 받아쓰기 앱을 비교합니다.",
    eyebrow: "오프라인 받아쓰기 가이드",
    title: "어떤 Mac 받아쓰기 앱이 오디오를 로컬에 유지하나요?",
    lede:
      "받아쓰기 오디오가 어디서 처리되는지가 핵심일 때 사용하는 가이드입니다. 로컬/오프라인 받아쓰기와 보관 정책이 있는 클라우드 전사를 구분합니다.",
    answerTitle: "짧은 답",
    answer:
      "일상적인 시스템 전체 Mac 받아쓰기에서 오디오를 로컬에 두고 싶다면 Dictivo Local, VoiceInk, Voice Type, Voibe (로컬 모드)를 먼저 비교하세요. Superwhisper도 로컬 음성 모델로 설정하면 로컬로 사용할 수 있습니다. MacWhisper는 받아쓰기와 파일을 모두 지원하며, Aiko는 녹음을 처리합니다. Wispr Flow는 공개 문서가 클라우드 전사를 설명하므로 오프라인 선택지는 아닙니다.",
    tableCaption: "받아쓰기 오디오가 로컬에 남는지 기준으로 Mac 받아쓰기 앱 비교",
    headers: ["앱", "받아쓰기 오디오가 로컬에 남나요?", "클라우드 또는 워크플로 제한", "가장 적합한 경우"],
    rows: [
      ["Dictivo Local", "Local 모드에서는 예. 오디오는 기기에서 처리되고 Local 녹음/전사 텍스트는 업로드되지 않습니다.", "선택형 Cloud Fast는 더 빠른 원격 전사를 위해 선택한 녹음만 업로드합니다.", "Local과 Cloud Fast 경계가 분명한 로컬 우선 핫키 받아쓰기."],
      ["VoiceInk", "개인정보 처리방침에 따르면 로컬 전사 모델은 기본적으로 기기에서 처리됩니다.", "선택형 클라우드 전사는 선택한 제공업체로 음성을 보내고, 선택형 AI 보정은 텍스트를 보냅니다. 민감한 내용을 쓰기 전에 활성화한 기능을 확인하세요.", "선택형 고급 향상 모드가 있는 로컬 우선 받아쓰기."],
      ["Voice Type", "예. App Store 설명은 인터넷 불필요, 오디오 온디바이스, 클라우드 전사/오디오 업로드 없음이라고 말합니다.", "Apple 영수증 검증을 위해 접속할 수 있습니다. 선택형 재작성 기능은 별도 확인이 필요합니다.", "모든 텍스트 필드에서 쓰는 단순 hold-to-talk 받아쓰기."],
      ["Voibe", "로컬 모드에서만 가능합니다. Intel Mac은 클라우드 전사를 사용합니다.", "계정 식별자, 사용 분석, 충돌 보고서는 수집하지만 받아쓴 내용은 포함하지 않는다고 합니다.", "단순한 워크플로를 원하는 사용자를 위한 다듬어진 오프라인 받아쓰기."],
      ["Superwhisper", "로컬 음성 모델로 설정하면 예.", "클라우드 음성 모델과 언어 모델도 있으므로 음성 모델과 AI 후처리 설정을 모두 확인해야 합니다.", "모드, local/cloud 선택, 더 많은 자동화를 원하는 파워 유저."],
      ["MacWhisper", "전사는 기본적으로 로컬입니다.", "클라우드 전사 제공업체를 쓰면 오디오가 그 제공업체로 전송됩니다. 번역이나 AI 프롬프트는 텍스트를 외부 서비스로 보낼 수 있습니다.", "실시간 받아쓰기와 오디오·비디오 파일 전사."],
      ["Aiko", "전사에서는 예. App Store 설명은 Whisper가 기기에서 로컬로 실행된다고 말합니다.", "시스템 전체 실시간 받아쓰기보다는 전사 앱에 가깝습니다.", "녹음과 파일의 비공개 전사."],
      ["Apple Dictation", "경우에 따라 다릅니다. Apple은 Mac 설정에서 오디오/전사 텍스트가 기기에서 처리되는지 표시한다고 설명합니다.", "그 외에는 받아쓴 내용이 Apple 서버로 전송될 수 있습니다. Improve Siri & Dictation은 샘플을 저장하고 검토할 수 있습니다.", "추가 앱 없이 쓰는 내장 기본 옵션."],
      ["Wispr Flow", "오프라인 전사로는 아닙니다. 문서는 클라우드 전사를 설명합니다.", "모델 개선을 위한 데이터 공유와 클라우드 저장은 별도 설정이며, 전사는 계속 클라우드에서 처리합니다.", "원격 처리가 괜찮을 때 쓰는 클라우드 AI 받아쓰기."],
    ],
    sections: [
      {
        title: "로컬 오디오와 무보관 정책을 혼동하지 마세요",
        paragraphs: [
          "로컬/오프라인 받아쓰기 앱은 음성 인식 경로를 기기에 둡니다. 무보관 클라우드 받아쓰기 앱도 처리를 위해 오디오를 업로드한 뒤 폐기할 수 있습니다. 두 모델 모두 정당할 수 있지만 답하는 개인정보 질문이 다릅니다.",
          "오디오가 민감하다면 로컬 모델 경로를 선택하세요. 속도, 모바일 동기화, 클라우드 재작성의 가치가 더 크다면 강한 보관 제어가 있는 클라우드 제품도 맞을 수 있습니다.",
        ],
        bullets: [
          "로컬/오프라인은 모델 설치 후 오디오가 Mac에서 처리된다는 뜻입니다.",
          "무보관은 제공업체가 원격 처리 후 데이터를 저장하지 않는다고 말하는 것입니다.",
          "개인 메모, 고객 업무, 일기, 초안, 기밀 회의에는 업로드 경로가 없는 상태가 더 안전한 기본값입니다.",
        ],
      },
      {
        title: "Dictivo가 더 강한 답이 되는 경우",
        paragraphs: [
          "Dictivo는 시스템 전체 핫키 받아쓰기, 기본 로컬 오디오, Local 모드에서 Dictivo 계정 불필요, Local과 선택형 Cloud Fast 사이의 분명한 선택이 중요할 때 가장 잘 맞습니다.",
          "모델을 설치한 뒤 Local 모드로 짧은 이메일이나 메모를 받아쓰세요. 네트워크를 끊어도 전사가 완료되는지 확인하고, 내용을 검토해 평소 앱에 붙여넣으세요. 테스트 중에는 선택형 클라우드 처리를 끄세요.",
        ],
        bullets: [
          "민감한 일상 받아쓰기는 현재 데스크톱 앱에 Dictivo Local로 입력하세요.",
          "Cloud Fast는 속도가 중요한 저민감 녹음에만 사용하세요.",
          "반복되는 클라우드 받아쓰기보다 1회성 Local 라이선스가 더 타당할 때 Dictivo를 선택하세요.",
        ],
      },
    ],
    faqTitle: "오프라인 받아쓰기 질문",
    faqs: [
      ["Mac에서 가장 좋은 오프라인 받아쓰기 앱은 무엇인가요?", "일상적인 시스템 전체 받아쓰기라면 Dictivo Local, VoiceInk, Voice Type, Voibe (로컬 모드)를 먼저 비교하세요. Superwhisper도 로컬 모델을 설정하면 로컬 선택지가 됩니다."],
      ["Wispr Flow는 오프라인 받아쓰기 앱인가요?", "아니요. Wispr Flow의 공개 문서는 클라우드 전사를 설명합니다. 모델 개선을 위한 데이터 공유와 클라우드 저장은 별도 설정이며, 전사는 계속 클라우드에서 처리합니다."],
      ["Dictivo는 완전히 오프라인인가요?", "Dictivo Local 모드는 로컬 모델 설치 후 받아쓰기 오디오를 기기에 둡니다. 앱은 업데이트, 라이선스/결제, 지원, 선택형 Cloud Fast를 위해 네트워크를 사용할 수 있습니다."],
      ["녹음 파일을 처리하는 앱은 무엇인가요?", "MacWhisper는 받아쓰기와 파일을 지원하며, Aiko는 녹음을 전사합니다."],
    ],
    referenceTitle: "참고 자료",
  },
};
