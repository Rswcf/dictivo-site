// 2026-12-18: one dated line for desktop 0.3.62 (no tiers; the app measures the model on a 10 s sample),
// the tier table titled as history, and the GPU answer and Re-run setup note brought up to date.
// The measured results are unchanged.
export const BENCHMARK_METHOD_GUIDE_LASTMOD = "2026-12-18";

export const BENCHMARK_METHOD_GUIDE_REFERENCES = [
  ["Dictivo Mac model guide", "https://dictivo.app/mac-model-guide/"],
  ["Dictivo offline dictation guide", "https://dictivo.app/guides/offline-dictation-on-mac/"],
  ["Dictivo audio path", "https://dictivo.app/privacy/where-dictation-audio-goes/"],
  ["Dictivo local dictation network test", "https://dictivo.app/privacy/local-dictation-network-test/"],
  ["Dictivo privacy proof", "https://dictivo.app/privacy-proof/"],
];

export const BENCHMARK_METHOD_GUIDE_COPY = {
  navLabel: "Mac dictation benchmark method",
  metaTitle: "Mac Dictation Benchmarks: Apple Silicon Whisper Results",
  metaDescription:
    "Listen to a 25-second human speech sample and inspect Dictivo's local-engine outputs, measured Mac runtimes, test conditions and reproduction files.",
  eyebrow: "Benchmark method",
  title: "How Dictivo benchmarks local dictation on Mac",
  lede:
    "Listen to the input, read the output, and reproduce the published local-engine runs. Dictivo also uses a short calibration to help choose models for your Mac. Since Dictivo 0.3.62 (December 2026), the app has no Fast, Medium and Quality tiers: it times the downloaded model on a 10-second sample and steps down to a smaller model if the text takes longer than 3 seconds; the calibration steps and tier table below describe versions up to 0.3.61.",
  answerTitle: "Short answer",
  answer:
    "On an Apple M4 Pro, Large v3 Turbo Q5 transcribed a 25.3-second human-read English sample in a median 2.067 s, including process startup and model loading, with 0 of 69 normalized word errors on this sample. The published runs use one Apple M4 Pro with 48 GB memory. A 25-second human-read English example includes the input, model outputs and run records. Separate five-second calibration results explain model selection. These are engine measurements, not full-app latency or a comparison with other dictation apps.",
  summaryTitle: "What the benchmark measures",
  summaryRows: [
    ["Input", "A bundled 5-second speech clip used for local calibration."],
    ["Metric", "Real-time factor, or RTF. Lower is faster; below 1.0 means transcription finishes faster than the audio duration."],
    ["Hardware signal", "CPU brand, system memory, and GPU names are used as the hardware fingerprint for cached results."],
    ["Output", "Runnable Fast, Medium, and Quality local tiers, including model id, predicted or measured RTF, download state, and budget fit."],
  ],
  stepsTitle: "Calibration steps",
  steps: [
    "Inspect the Mac hardware profile and create a fingerprint from CPU, memory, and GPU signals.",
    "Run the installed local model against Dictivo's bundled 5-second benchmark clip.",
    "Store the measured real-time factor against the current hardware fingerprint.",
    "Invalidate cached results if the hardware fingerprint changes.",
    "Map the measured profile to Fast, Medium, and Quality local tiers.",
    "Show Cloud Fast as a fallback when local performance or model download size is a poor fit.",
  ],
  tierTitle: "Local model tier logic up to Dictivo 0.3.61",
  tierCaption: "How Dictivo maps hardware capacity to local dictation models",
  tierHeaders: ["Hardware capacity", "Fast tier", "Medium tier", "Quality tier", "Practical meaning"],
  tierRows: [
    ["High local capacity", "Small", "Large v3 Turbo Q5", "Large v3", "Use larger local models when responsiveness and memory headroom are both acceptable."],
    ["Strong CPU profile", "Base", "Small", "Large v3 Turbo Q5", "Keep everyday dictation responsive while still offering a higher-quality local option."],
    ["Constrained CPU profile", "Tiny", "Base", "Small", "Prefer small local models and use Cloud Fast when speed matters more than local-only processing."],
  ],
  modelTitle: "Model size and prediction ratios",
  modelCaption: "Local model catalog used by Dictivo's benchmark planner",
  modelHeaders: ["Model id", "Display name", "Approximate size", "Prediction ratio", "Role"],
  modelRows: [
    ["tiny", "Tiny", "75 MB", "0.2x", "Starter model for constrained hardware."],
    ["base", "Base", "142 MB", "0.4x", "Quick feasibility checks and lightweight dictation."],
    ["small", "Small", "469 MB", "0.7x", "Default local model for resource-aware testing."],
    ["medium-q5_0", "Medium Q5", "540 MB", "1.1x", "CPU-friendly higher-accuracy local option."],
    ["large-v3-turbo-q5_0", "Large v3 Turbo Q5", "600 MB", "1.5x", "High-end balance of local speed and quality."],
    ["large-v3-turbo", "Large v3 Turbo", "1.6 GB", "2.0x", "Fast high-quality transcription on stronger hardware."],
    ["large-v3", "Large v3", "3.1 GB", "2.5x", "Highest-quality local transcription tier."],
  ],
  measured: {
    title: "Measured Whisper speed on Apple Silicon: Metal vs CPU",
    paragraphs: [
      "These are measured numbers, not predictions. Machine: Apple M4 Pro, 14-core CPU, 48 GB unified memory, macOS 26.3.1. Engine: the local Whisper engine bundled with Dictivo, using the 0.3.33 calibration update where Metal is benchmarked and active by default on Apple Silicon. The CPU column shows the same machine with GPU disabled, which is also how Dictivo versions before 0.3.33 ran.",
      "Method: each cell is the median of 3 full runs after 1 warm-up, timed as complete wall-clock per dictation (process start, model load, and transcription of the bundled 5-second clip with default decode settings). These timings cover the calibration process; they do not include UI insertion or proofreading. Process startup and model loading add fixed costs, so multiplying a short-clip RTF by a longer recording duration is not a reliable latency measurement. Real-time factor (RTF) = processing time divided by audio duration; lower is faster.",
    ],
    caption: "Apple M4 Pro (14-core, 48 GB), measured 2026-06-11, median of 3 runs",
    headers: ["Model", "Tier on this Mac", "Metal RTF", "CPU-only RTF", "Metal speedup"],
    rows: [
      ["Tiny", "Free tier", "0.11", "0.11", "1.0x"],
      ["Small", "Fast", "0.11", "0.21", "1.9x"],
      ["Large v3 Turbo Q5", "Medium", "0.21", "0.61", "2.9x"],
      ["Large v3", "Quality", "0.41", "0.81", "2.0x"],
    ],
    bullets: [
      "Tiny shows no GPU gain because process start and model load dominate its runtime.",
      "On this 5-second clip, Large v3 measured RTF 0.41 on Metal and 0.81 with the GPU disabled. These calibration results do not establish full-app responsiveness.",
      "One machine is published so far. Results vary with thermal state and background load; numbers for other Macs are added only after they are measured with this exact method.",
    ],
    submitNote:
      "Have a different Mac? Email support@dictivo.app. Measured machines are added to this table with their macOS version and date, once they are measured with this exact method.",
  },
  sections: [
    {
      title: "Real-time factor is more useful than a generic benchmark score",
      paragraphs: [
        "A generic CPU score does not tell a dictation user whether a sentence will appear quickly enough after pressing the hotkey. RTF is direct: if a 10-second recording takes 5 seconds to transcribe, the RTF is 0.5. If it takes 20 seconds, the RTF is 2.0.",
        "This is why Dictivo treats RTF as the operational metric for Local mode. It connects model choice to the actual dictation experience instead of to an abstract hardware ranking.",
      ],
      bullets: [
        "Lower RTF is better for interactive dictation.",
        "Larger models can improve accuracy but increase download size, memory pressure, and processing time.",
        "The best local model is the largest model that still feels responsive on the user's Mac.",
      ],
    },
    {
      title: "What this method proves, and what it does not prove",
      paragraphs: [
        "The calibration helps estimate which Local model tiers may fit a Mac. Model predictions are not measurements of every model or recording; the published tables identify the runs that were actually measured. Results do not establish a best Mac for every app, audio input or language.",
        "Dictivo publishes hardware-specific numbers only for machines that were actually measured with the documented method. The table above covers an Apple M4 Pro; other Macs are added as they are measured, never predicted.",
      ],
      bullets: [
        "Valid claim: Dictivo can calibrate local model fit on a specific Mac.",
        "Valid claim: Dictivo separates Local mode from optional Cloud Fast.",
        "Not claimed here: numbers for Mac models that have not been measured with this method yet.",
      ],
    },
    {
      title: "How to use this when comparing dictation apps",
      paragraphs: [
        "When a dictation app says it runs locally, ask how it decides which local model is usable on the current machine. A transparent benchmark method is stronger than a generic model list because it connects privacy, speed, and model size.",
        "Test a short message and a longer paragraph on your own Mac. Record the model, engine, audio duration, time until text is ready, and any corrections. Use the offline dictation guide to check the local and cloud options separately.",
      ],
      bullets: [
        "Use the offline dictation guide for local-vs-cloud product comparisons.",
        "Use this benchmark method page for Dictivo's local model fit logic.",
        "Use the Mac model guide for a user-facing recommendation by Mac family and memory.",
      ],
    },
  ],
  faqTitle: "Benchmark questions",
  faqs: [
    [
      "What is a good RTF for local dictation?",
      "For interactive dictation, lower RTF is better. An RTF below 1.0 means transcription completes faster than the audio duration, but Dictivo may still recommend a smaller model when responsiveness matters more than maximum accuracy.",
    ],
    [
      "Does Dictivo publish M-series benchmark tables?",
      "Yes, for measured machines only. The first table on this page covers an Apple M4 Pro (14-core, 48 GB) with Metal and CPU-only numbers per model. Other Macs are added once they are measured with the same method, not predicted.",
    ],
    [
      "How fast is Whisper Large v3 on an Apple M4 Pro?",
      "On the published 5-second calibration clip, Large v3 measured RTF 0.41 and Large v3 Turbo Q5 measured RTF 0.21 with Metal. These results include process startup and model loading; a one-minute recording was not measured in this table.",
    ],
    [
      "Does Dictivo use the GPU on Apple Silicon?",
      "Yes. From the 0.3.33 engine update to 0.3.61, calibration benchmarked both CPU and Metal and picked the faster path; on Apple Silicon, Metal was typically 2-3x faster end-to-end. Since 0.3.62, Dictivo uses Metal on Apple Silicon without a CPU comparison, and it falls back to the CPU automatically if the GPU path fails.",
    ],
    [
      "Why benchmark on the Mac instead of assuming a model?",
      "Mac family, memory, background load, and local model size can change the real dictation experience. A local calibration result is more useful than assuming the same model is right for every Mac.",
    ],
    [
      "Does the benchmark audio leave the Mac?",
      "No. Dictivo's local benchmark path runs against a bundled calibration clip on the device. Optional Cloud Fast is a separate mode for selected recordings.",
    ],
  ],
  referencesTitle: "Related evidence",
};
