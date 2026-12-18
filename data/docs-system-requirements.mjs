import { DOCS_CHECKED_VERSION } from "./docs-shared.mjs";

// Docs page S (Batch B2): what Dictivo needs on a Mac and on Windows x64. Every fact comes from the
// desktop app at tag v0.3.62 (DOCS_CHECKED_VERSION; read at main 36900c22), from the installed 0.3.57 app, or from a page
// the site already publishes:
// - recording limits (since 0.3.59): recordingLimits.ts RECORDING_LIMITS and deliversTranscript,
//   displayLanguage.ts recordingLimit (banners; History or the window after an automatic stop);
// - minimum macOS and the universal binary: read on 2026-11-10 from the installed 0.3.57 app
//   (`defaults read /Applications/Dictivo.app/Contents/Info.plist LSMinimumSystemVersion` → 10.13;
//   `lipo -archs …/MacOS/dictivo` → x86_64 arm64). The source pins no minimum; the built app does.
//   The page says what the app declares, not which versions anyone ran it on;
// - minimum macOS for Local dictation: read on 2026-11-12 from the engine in the 0.3.57 release
//   (`Contents/Resources/private-fast/bin/whisper-cli`). `nm -u` shows imports of
//   std::bad_function_call on both slices; the macOS SDK's libc++ `__configuration/availability.h`
//   marks them introduced in macOS 15.4 (LLVM 19). The arm64 slice also needs
//   MTLResidencySetDescriptor (macOS 15.0). That engine started and transcribed on macOS 15.8.2
//   (GitHub macos-15 runner, desktop PR "build the macOS engine for macOS 13.3"). That it does not
//   start below 15.4 is inferred from the imports; nobody ran it there. Releases 0.3.35 to 0.3.57
//   carry the same imports. From 0.3.58 the engine is built for macOS 13.3 (vtool minos 13.3 on
//   both slices; desktop scripts/prepare-private-fast-engine.mjs MACOS_ENGINE_DEPLOYMENT_TARGET).
//   Below 13.3 it imports Accelerate's cblas_sgemm that macOS has from 13.3;
// - Start at login: autostart.rs (SMAppService, "Start at login needs macOS 13 or later", the
//   Applications-folder rule; Windows Startup apps);
// - Developer ID signed and notarized Mac build; x64-only Windows build, EXE and MSI, not
//   Authenticode-signed: the release workflow at the tag, site README "Download hosting",
//   data/windows-installer-help.mjs; per-user EXE: tauri.conf.json bundle.windows.nsis.installMode;
// - Windows 10 and 11: data/windows-installer-help.mjs (en environment), the site's statement;
// - no ARM build: data/one-time-license-guide.mjs, plan Decision 3 (nothing promised about emulation);
// - engines: private_fast.rs default_backend_for_platform, gpu_probe_backend_for_platform (Metal on
//   Apple Silicon, CPU on Intel Macs, Vulkan when Windows reports a GPU); local_plan.rs probe (on
//   Intel Macs and Windows, setup times Base on CPU and GPU and keeps the GPU if it is faster);
// - Visual C++ files and the CPU fallback on Windows: data/release-notes.mjs (0.3.54);
// - the automatic model choice (since 0.3.62): local_plan.rs largest_for_ram (MIN_RAM_FOR_BEST 7 GiB,
//   written as "8 GB" because an 8 GB machine reports a little less; unknown memory counts as
//   little), candidate (Apple Silicon starts at the best model), first_candidate (a CPU never gets
//   the best model), TARGET_SECONDS_10S, lower() for Faster; the background download: displayLanguage.ts
//   Connections row 1;
// - model sizes and the 256 MiB download margin (printed by the app as "256 MB"): private_fast.rs;
// - microphone choice and fallback: displayLanguage.ts microphone; permission levels:
//   displayLanguage.ts permissions; temporary recordings: displayLanguage.ts storage rows;
// - Intel Macs and larger models: data/mac-model-advisor.mjs notes.intel.
// No price on this page.
export const DOCS_SYSTEM_REQUIREMENTS_LASTMOD = "2026-12-18";

const MAC_MINIMUM = "10.13";
const MAC_LOCAL_MINIMUM = "13.3";
// The first release whose engine is built for MAC_LOCAL_MINIMUM.
const MAC_LOCAL_SINCE = "0.3.58";
const LOGIN_MINIMUM = "13";

export function docsSystemRequirementsCopy({ windows }) {
  const windowsBuild = windows
    ? "Dictivo for Windows is an x64 installer, as an EXE or an MSI file. There is no ARM build."
    : "Dictivo for Windows is an x64 installer, as an EXE or an MSI file. There is no ARM build. Windows downloads are temporarily unavailable.";
  const memoryCell = "Dictivo sets no minimum. Below 8 GB, the largest model Dictivo picks by itself is Small.";
  const diskCell = "The app plus each model you keep: ~75 MB to ~3.1 GB. A download needs 256 MB free on top.";
  const networkCell = "For the first model download, updates and license activation. Local dictation needs none.";
  return {
    ready: true,
    slug: "system-requirements",
    route: "docs/system-requirements",
    idPrefix: "docs-system-requirements",
    mainId: "docs-system-requirements",
    navLabel: "System requirements",
    metaTitle: "Dictivo System Requirements: Mac and Windows x64",
    metaDescription: "What Dictivo needs on a Mac (Apple Silicon or Intel) and on Windows x64: processor, memory and disk for each local model, microphone and network.",
    llmsQuestion: "What are Dictivo's system requirements on Mac and Windows?",
    summary: "What Dictivo needs on a Mac and on Windows x64, and how it picks a model for your hardware.",
    lastmod: DOCS_SYSTEM_REQUIREMENTS_LASTMOD,
    title: "Dictivo system requirements for Mac and Windows",
    lede: "Reference facts about what the Dictivo desktop app needs on a Mac and on a Windows x64 PC: processor, operating system, memory, disk space, microphone and network.",
    answer: `Dictivo for Mac is one universal app for Apple Silicon and Intel Macs. From Dictivo ${MAC_LOCAL_SINCE}, Local dictation needs macOS ${MAC_LOCAL_MINIMUM} or later. Dictivo for Windows is an x64 installer for Windows 10 and 11. You need a microphone and disk space for the app plus one model, from about 75 MB to about 3.1 GB. Local dictation needs no network. The first model download, updates and license activation do.`,
    answerLinks: [
      ["Which Mac suits the larger models", "/mac-model-guide/"],
      ["The eight local models", "/docs/models-and-languages/"],
    ],
    about: ["Dictivo system requirements", "Apple Silicon Intel dictation", "Windows x64 dictation", "RAM for local speech models"],
    quickReference: {
      title: "Requirements at a glance",
      caption: `What Dictivo ${DOCS_CHECKED_VERSION} needs on each platform`,
      headers: ["Requirement", "Mac", "Windows"],
      rows: [
        ["Processor", "Apple Silicon or Intel. One universal app runs on both.", "x64. There is no ARM build."],
        [
          "Operating system",
          `Local dictation needs macOS ${MAC_LOCAL_MINIMUM} or later. On older macOS, the local engine does not start. The app declares macOS ${MAC_MINIMUM} or later. Start at login needs macOS ${LOGIN_MINIMUM} or later.`,
          "Windows 10 and 11, as the Windows installation guide states.",
        ],
        ["Memory for the default models", memoryCell, memoryCell],
        ["Disk space", diskCell, diskCell],
        [
          "Microphone",
          "Any input device macOS lists. Dictivo needs Microphone permission.",
          "Any input device Windows lists. Microphone access must be on in Windows privacy settings.",
        ],
        ["Network", networkCell, networkCell],
        [
          "Start at login",
          `macOS ${LOGIN_MINIMUM} or later, with Dictivo in the Applications folder.`,
          "Available. Windows can switch it off under Startup apps.",
        ],
      ],
    },
    wide: false,
    showTrial: false,
    trialSource: undefined,
    sections: [
      {
        title: "Mac",
        paragraphs: [
          "Dictivo for Mac is one universal app for Apple Silicon and Intel Macs. The same download runs on both.",
          `From Dictivo ${MAC_LOCAL_SINCE}, Local dictation needs macOS ${MAC_LOCAL_MINIMUM} or later. On older macOS, its local engine does not start. Versions 0.3.35 to 0.3.57 needed macOS 15.4 for it: update Dictivo if Local does not start on macOS ${MAC_LOCAL_MINIMUM} to 15.3.`,
          `The app declares macOS ${MAC_MINIMUM} or later. This is the minimum written into the app, not the minimum for Local dictation. Start at login needs macOS ${LOGIN_MINIMUM} or later, and Dictivo must run from the Applications folder for it.`,
          "On Apple Silicon, the local engine uses the GPU through Metal. On Intel Macs, it uses the CPU engine.",
          "The Mac model guide notes that older Intel MacBooks are usable, but not the best fit for the larger local models.",
          "The Mac app is signed with an Apple Developer ID and notarized by Apple.",
        ],
        links: [["Which Mac suits Dictivo's local models", "/mac-model-guide/"]],
      },
      {
        title: "Windows",
        paragraphs: [
          windowsBuild,
          "The EXE installs Dictivo for the current user only. The Windows installation guide covers Windows 10 and 11.",
          "The local engine uses the GPU through Vulkan when Windows reports a GPU, and the CPU otherwise. During setup, Dictivo times both and keeps the faster.",
          "Since version 0.3.54, Dictivo ships the Visual C++ files its local engine needs, so you do not install them yourself. If the GPU engine cannot start, Dictivo switches to the CPU engine by itself.",
          `The Windows installer of Dictivo ${DOCS_CHECKED_VERSION} is not Authenticode-signed. SmartScreen or Microsoft Edge may warn before it runs.`,
        ],
        links: [["If Windows warns about or blocks the installer", "/guides/windows-installer-blocked/"]],
      },
      {
        title: "Memory and processor: how Dictivo decides",
        paragraphs: [
          "Dictivo sets no minimum for memory or processor. Since version 0.3.62, it measures your computer and picks the model itself.",
          "It keeps the largest model that turns 10 seconds of speech into text within 3 seconds on your computer. It tries TheWhisper Large v3 Turbo Q5 first, then Small, Base and Tiny. The table shows where it starts.",
        ],
        table: {
          caption: "The largest model Dictivo picks by itself, by machine",
          headers: ["Your machine", "Largest automatic model"],
          rows: [
            ["Apple Silicon Mac with 8 GB of memory or more", "TheWhisper Large v3 Turbo Q5"],
            ["Windows PC with 8 GB of memory or more whose GPU engine is faster than its CPU engine", "TheWhisper Large v3 Turbo Q5"],
            ["Intel Mac, Windows PC on the CPU, or any machine with less than 8 GB of memory", "Small"],
          ],
        },
        notes: [
          "On Intel Macs and Windows PCs, Dictivo first times the Base model to decide which model to download. On an Apple Silicon Mac, it starts with TheWhisper Large v3 Turbo Q5. In every case it measures the downloaded model and steps one model down if it is too slow. If Dictivo cannot read the memory size, it treats the machine as one with less than 8 GB.",
          "Settings › Engine also offers Faster, which uses the next smaller model. Without the trial or a Local license, Dictivo uses Tiny.",
          "You can still choose any model yourself, under Advanced in Settings › Engine.",
        ],
        links: [
          ["All eight models and their sizes", "/docs/models-and-languages/"],
          ["Which Mac suits Dictivo's local models", "/mac-model-guide/"],
        ],
      },
      {
        title: "Disk space",
        paragraphs: [
          "Plan for the app plus each model you keep. The models range from about 75 MB for Tiny to about 3.1 GB for Large v3.",
          "Before a model download or import, Dictivo checks the free space. It needs the size of the model plus 256 MB.",
          "Your local history also lives on your disk. During Local transcription, Dictivo writes each recording to a temporary file and deletes it when the transcript is ready.",
        ],
        links: [["Model sizes and where models live", "/docs/models-and-languages/"]],
      },
      {
        title: "Microphone and permissions",
        paragraphs: [
          "Dictivo records from the microphone you choose in Settings › Engine. If that microphone is not connected, Dictivo uses the system default and tells you.",
          "On a Mac, Dictivo needs Microphone permission. Accessibility is recommended, and Automation for Auto paste is optional.",
          "On Windows, microphone access is a Windows privacy setting. Dictivo needs no Accessibility permission there.",
        ],
        links: [["The macOS permissions Dictivo asks for", "/docs/macos-permissions/"]],
      },
      {
        title: "Network",
        paragraphs: [
          "Local dictation needs no network once a model is on your computer. The first model download, update checks, license activation and the optional Cloud Fast mode use the network. In Local mode, Dictivo can also download a better model for your computer in the background. On a computer that never goes online, you can import a model from a file.",
        ],
        links: [
          ["What Dictivo does offline", "/docs/offline/"],
          ["Every connection Dictivo makes", "/docs/connections/"],
        ],
      },
      {
        title: "How long one recording can be",
        paragraphs: [
          "Since version 0.3.59, a Local recording stops by itself after 20 minutes and a Cloud Fast recording after 12 minutes. The Cloud Fast limit keeps each upload under the size the service accepts.",
          "At 5 minutes, Dictivo shows that it is still recording. One minute before the limit, it shows when the recording stops. With sounds on, both come with a sound.",
          "After an automatic stop, the transcript goes to History, or stays in the Dictivo window when History is off. Dictivo does not paste or copy it. A recording you stop yourself is pasted as usual.",
        ],
        links: [["Dictivo changelog", "/changelog/"]],
      },
    ],
    faqs: [
      [
        "Does Dictivo run on Intel Macs?",
        `Yes. Dictivo for Mac is one universal app for Apple Silicon and Intel Macs. On Intel Macs, the local engine uses the CPU. From Dictivo ${MAC_LOCAL_SINCE}, Local dictation needs macOS ${MAC_LOCAL_MINIMUM} or later on every Mac. The Mac model guide helps you pick a model for your Mac.`,
      ],
      [
        "Which macOS version do I need?",
        `For Local dictation from Dictivo ${MAC_LOCAL_SINCE}, macOS ${MAC_LOCAL_MINIMUM} or later. On older macOS, the local engine does not start. The app declares macOS ${MAC_MINIMUM} or later. Start at login needs macOS ${LOGIN_MINIMUM} or later, with Dictivo in the Applications folder.`,
      ],
      [
        "Does Dictivo run on Windows on ARM?",
        "There is no ARM build. Dictivo for Windows is an x64 installer.",
      ],
      [
        "How much RAM do I need for the larger models?",
        "Dictivo sets no minimum. It picks TheWhisper Large v3 Turbo Q5 by itself only with 8 GB of memory or more, on an Apple Silicon Mac or on a Windows PC with a faster GPU engine, and only if the model is fast enough on that computer. Otherwise the largest model it picks is Small. You can choose any model yourself, including Large v3 at about 3.1 GB.",
      ],
      [
        "Do I need a GPU?",
        "No. The local engine also runs on the CPU. On Apple Silicon, it uses the GPU through Metal. On Windows, setup times the CPU and the GPU through Vulkan and keeps the faster. Intel Macs use the CPU. On the CPU, the largest model Dictivo picks by itself is Small.",
      ],
    ],
    references: [
      ["Dictivo Mac model guide", "https://dictivo.app/mac-model-guide/"],
      ["If Windows blocks the Dictivo installer", "https://dictivo.app/guides/windows-installer-blocked/"],
      ["Dictivo changelog", "https://dictivo.app/changelog/"],
    ],
  };
}
