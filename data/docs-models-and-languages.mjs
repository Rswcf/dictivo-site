import { LOCAL_OFFER } from "./local-offer.mjs";
import { docsCheckedLabel } from "./docs-shared.mjs";

// Docs page M (Batch B2): the eight local speech models, their sizes, who can use them, how Dictivo
// picks one for the machine, where models come from and live, and the dictation languages.
// Every fact comes from the desktop app at tag v0.3.62 (DOCS_CHECKED_VERSION; read at main 36900c22,
// the commit the tag names) or from a page the site already publishes:
// - catalog order, labels and size labels, the free Tiny model, the 256 MiB download margin (the
//   app prints it as "256 MB"): private_fast.rs MODEL_CATALOG, FREE_LOCAL_MODEL_ID,
//   DOWNLOAD_SPACE_HEADROOM_BYTES, validate_model_transfer_space;
// - trial or license for the other seven: private_fast.rs local_model_license_required_message,
//   license.rs local_paid_models_unlocked (license or active trial);
// - the automatic choice (since 0.3.62): local_plan.rs (BEST_MODEL_ID, TARGET_SECONDS_10S 3.0 for the
//   10 s sample, the ladder best / Small / Base / Tiny, MIN_RAM_FOR_BEST 7 GiB, Apple Silicon skips
//   the probe, a CPU never gets the best model, lower() for Faster, Tiny without trial or license,
//   never below the current model for an existing user); legacy_local_mode (the Quality tier and a
//   hand-picked model stay manual);
// - Settings › Engine: SettingsView.tsx and ModelManager.tsx (Recognition mode, Automatic
//   (recommended), Faster, Advanced with the model list, Check speed again, Import, the credits);
//   displayLanguage.ts localSetup and modelList; the slow prompt: slowDictation.ts (3 of the last 5);
// - the model credit: displayLanguage.ts modelList.modelCredit, modelCredits.ts;
// - download hosts and what a download sends: private_fast.rs download sources (TheWhisper has no
//   upstream_url), displayLanguage.ts Connections rows 1 and 4 (the fallback is written as the host only);
// - folders: SettingsView.tsx storage locations, private_fast.rs private_fast_roots;
// - import: private_fast.rs import_private_fast_model (.bin, checksum, entitlement);
// - languages: packages/shared index.ts SUPPORTED_LANGUAGES, LANGUAGE_LABELS (11) and Auto-detect,
//   the default (settingsStore.ts); interface languages: displayLanguage.ts DISPLAY_LOCALES (10);
//   dictionary hints with a fixed language: displayLanguage.ts settingsSpeechFixedNote,
//   data/release-notes.mjs (0.3.52);
// - no recorded files, no mobile app: the sentences pinned in tests/wording/best-dictation-software.test.mjs.
// 2026-11-24: the Local trial is 7 days instead of 14.
// 2026-12-18: 0.3.62 replaces the three tiers with Automatic and Faster and adds TheWhisper.
export const DOCS_MODELS_LASTMOD = "2026-12-18";

const trialDays = LOCAL_OFFER.trialDays;
const licensed = `${trialDays}-day trial or Local license`;
const notDefault = "No; you can choose it under Advanced";
const best = "TheWhisper Large v3 Turbo Q5";

export function docsModelsCopy({ windows }) {
  return {
    ready: true,
    slug: "models-and-languages",
    route: "docs/models-and-languages",
    idPrefix: "docs-models",
    mainId: "docs-models",
    navLabel: "Models and languages",
    metaTitle: "Dictivo Local Models and Languages: Sizes and Defaults",
    metaDescription: "The eight local speech models in Dictivo, their sizes, which one is free, how Dictivo measures your computer to pick one, and the 11 dictation languages.",
    llmsQuestion: "Which local speech models and languages does Dictivo offer?",
    summary: "The eight local speech models, their download sizes, which one is free, and the 11 dictation languages.",
    lastmod: DOCS_MODELS_LASTMOD,
    title: "Dictivo local models and languages",
    lede: "Reference facts about the eight local speech models in the Dictivo desktop app: their sizes, who can use them, how Dictivo picks one for your machine, and the languages you can dictate in.",
    answer: `Dictivo offers eight local speech models, from Tiny at about 75 MB to Large v3 at about 3.1 GB. Tiny is free forever. The other seven need the ${trialDays}-day trial or a Dictivo Local license. Since version 0.3.62, Dictivo measures your computer and picks the model itself. Its first choice is ${best}. You can dictate in 11 languages, or let Dictivo detect the language.`,
    answerLinks: [
      ["What your computer needs", "/docs/system-requirements/"],
      ["Which Mac suits the larger models", "/mac-model-guide/"],
    ],
    about: ["Dictivo local models", "speech model sizes", "dictation languages", "offline speech model"],
    quickReference: undefined,
    wide: false,
    showTrial: false,
    trialSource: undefined,
    sections: [
      {
        title: "The eight models",
        paragraphs: [
          "Each model is one file that runs on your computer. A larger model needs more disk space and more time for each recording.",
        ],
        table: {
          caption: "The local models in Dictivo, in the order the app lists them",
          headers: ["Model", "Download size", "Who can use it", "Dictivo picks it by itself"],
          rows: [
            ["Tiny", "~75 MB", "Free forever", "Without the trial or a license, or when Base is too slow"],
            ["Base", "~142 MB", licensed, "When Small is too slow"],
            ["Small", "~469 MB", licensed, `When ${best} is too slow or not possible on this computer`],
            ["Medium Q5", "~540 MB", licensed, notDefault],
            [best, "~547 MB", licensed, "First choice, when this computer can use it"],
            ["Large v3 Turbo Q5", "~600 MB", licensed, notDefault],
            ["Large v3 Turbo", "~1.6 GB", licensed, notDefault],
            ["Large v3", "~3.1 GB", licensed, notDefault],
          ],
        },
        notes: [
          `${best} is TheWhisper Large V3 Turbo by TheStage AI, licensed under CC BY 4.0. Dictivo converted and quantized it, and credits it in the app under Advanced.`,
          "Up to version 0.3.61, Dictivo offered Fast, Medium and Quality tiers instead, and Large v3 Turbo Q5 was the Medium model on Apple Silicon Macs with 16 GB of memory or more.",
        ],
      },
      {
        title: "How Dictivo picks a model",
        paragraphs: [
          "Since version 0.3.62, Dictivo picks the model by measuring your computer. Settings › Engine › Recognition mode has two options: Automatic (recommended) and Faster.",
          `Automatic tries the models in this order: ${best}, Small, Base, Tiny. Dictivo downloads a model, times it on a 10-second speech sample, and keeps it if the text is ready within 3 seconds. If not, it steps one model down.`,
          `On an Apple Silicon Mac with 8 GB of memory or more, Dictivo starts with ${best}. On Intel Macs and Windows PCs, it first times Base on the CPU and, where it can use one, on the GPU, to decide which model to download. On the CPU, the largest model it picks is Small. With less than 8 GB of memory, it is Small too.`,
          `Faster uses the next smaller model: Small instead of ${best}, Base instead of Small, Tiny instead of Base. When Automatic already uses Tiny, Faster is not available.`,
          "Without the trial or a Local license, Dictivo uses Tiny. The app says that this is a license limit, not a limit of your computer.",
          "If your dictations are slow, Dictivo offers to switch to Faster. To measure again, for example after a hardware change, click Check speed again under Advanced in Settings › Engine.",
          "When you update from an earlier version, Dictivo keeps your model while it downloads and measures its new choice in the background. Then it switches and shows \"Local recognition was updated.\" The background switch never moves you to a smaller model. If you chose a model yourself, or used the Quality tier, Dictivo keeps your choice.",
        ],
        figure: {
          src: "/assets/screenshots-2026-11/dictivo-engine-local.webp",
          width: 1440,
          height: 952,
          alt: "Dictivo 0.3.60 Settings > Engine on macOS showing Local mode, Metal GPU active, hardware recommendation (Large v3 Turbo Q5 on 14 cores / 48 GB RAM), and Fast, Medium and Quality tiers",
          caption: "The earlier layout: Dictivo 0.3.60 Settings › Engine on macOS (Apple Silicon, 14 cores, 48 GB RAM) with the Fast, Medium and Quality tiers that version 0.3.62 replaced.",
        },
        links: [["Memory, processor and GPU in detail", "/docs/system-requirements/"]],
      },
      {
        title: "Where models come from and where they live",
        paragraphs: [
          `Dictivo downloads each model from downloads.dictivo.app. If that download fails, it tries huggingface.co, except for ${best}, which has no second source. A model download asks only for the model file. It sends no license key and no device id.`,
          "In Local mode, Dictivo can also download a better model for this computer in the background. You can keep dictating during the download.",
          "Before a download, Dictivo checks the free disk space. It needs the size of the model plus 256 MB.",
          "Dictivo keeps the models in this folder:",
        ],
        bullets: [
          { html: "Mac: <code>~/Library/Application Support/Dictivo/private-fast/models</code>" },
          { html: "Windows: <code>%LOCALAPPDATA%\\Dictivo\\private-fast\\models</code>" },
        ],
        notes: [
          "Dictivo also reads models from an older folder, .dictivo/private-fast in your home folder, if an earlier version created it.",
          "On a computer that never goes online, import the model from a file instead. The next section says how.",
        ],
        links: [["Every connection Dictivo makes", "/docs/connections/"]],
      },
      {
        title: "Languages",
        paragraphs: [
          "You can dictate in 11 languages. Settings › Engine › Speech language lists them with these labels:",
        ],
        bullets: ["English", "Deutsch", "Français", "Español", "Italiano", "Nederlands", "Português", "中文", "日本語", "한국어", "Tiếng Việt"],
        notes: [
          "The default is Auto-detect: Dictivo detects the language you speak. Choose a fixed language if Dictivo keeps guessing wrong, for example with short sentences or when you mix languages.",
          "With a fixed language, Dictivo also gives the words in your Dictionary to the local model as hints, so it catches names and terms.",
          "The app's own text comes in 10 interface languages: the same list without Tiếng Việt.",
        ],
      },
      {
        title: "Switching and deleting models",
        paragraphs: [
          "To use a model of your own choice, open Settings › Engine and expand Advanced. It lists all eight models. There you can download, select or delete a model, or import one from a file.",
          "When you select or import a model there, Dictivo stops choosing for you and names the model you chose. Click Use Automatic to let Dictivo choose again. To import a model:",
        ],
        steps: [
          "Open Settings › Engine and expand Advanced.",
          "Choose the model in the list next to Import.",
          "Enter the path to the model's .bin file.",
          "Click Import.",
        ],
        notes: [
          "Dictivo checks the file's checksum and accepts only the official file for that model. Every model except Tiny needs the trial or a Local license, for a download and for an import.",
          "Delete removes the model file from this computer. You can download or import it again later.",
        ],
      },
      {
        title: "What the models do not do",
        paragraphs: [
          "Dictivo is for live dictation and does not import recorded files.",
          "Dictivo has no mobile app.",
          "The local models work only in Local mode. Cloud Fast, the optional cloud mode, sends a recording to cloud transcription providers instead.",
        ],
        links: [["Where your dictation audio goes", "/privacy/where-dictation-audio-goes/"]],
      },
    ],
    faqs: [
      [
        "Which model is free?",
        `Tiny, about 75 MB. It stays free forever. The other seven models work during the ${trialDays}-day trial and, after it, with a Dictivo Local license.`,
      ],
      [
        "Which model should I download first?",
        `None by hand. During setup, Dictivo downloads and measures the model for your computer. With the trial or a Local license, its first choice is ${best}; it steps down to Small, Base or Tiny if that model is too slow or not possible. Without the trial or a license, it uses Tiny.`,
      ],
      [
        "How much disk space do the models need?",
        "From about 75 MB for Tiny to about 3.1 GB for Large v3, for each model you keep. A download also needs 256 MB of free space on top of the model's size. Delete a model you no longer use to free its space.",
      ],
      [
        "Which languages can I dictate in?",
        "English, German, French, Spanish, Italian, Dutch, Portuguese, Chinese, Japanese, Korean and Vietnamese, or Auto-detect. The app's interface comes in the same languages except Vietnamese.",
      ],
      [
        "Can I use a model file I already have?",
        "Yes, if it is the official file for one of the eight models. Open Settings › Engine, expand Advanced, choose the model, enter the path to its .bin file and click Import. Dictivo checks the checksum and rejects any other file. Every model except Tiny needs the trial or a Local license.",
      ],
    ],
    references: [
      ["Dictivo Mac model guide", "https://dictivo.app/mac-model-guide/"],
      ["Dictivo pricing and license terms", "https://dictivo.app/pricing/"],
      ["Your first local dictation with Dictivo", "https://dictivo.app/guides/first-local-dictation/"],
      [docsCheckedLabel("TheWhisper Large V3 Turbo by TheStage AI"), "https://huggingface.co/TheStageAI/thewhisper-large-v3-turbo"],
      [docsCheckedLabel("Creative Commons Attribution 4.0 (CC BY 4.0)"), "https://creativecommons.org/licenses/by/4.0/"],
    ],
  };
}
