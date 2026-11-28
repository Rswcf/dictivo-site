// Dated vendor price-check log entries rendered on the five pricing and buying guides.
// Every figure, date and URL below comes from the verified check logs already published on this
// site (price-watch 2026-10-09/10 and competitor-facts / price-spotcheck 2026-11-10).
// No Dictivo price appears here (Dictivo prices come only from data/local-offer.mjs tokens).

const ROW_HEADERS = Object.freeze(["Vendor & plan", "Checked on", "Quoted on vendor page", "Page read"]);

export const VENDOR_PRICE_LOGS = Object.freeze({
  dragonPricing: Object.freeze({
    title: "Vendor price-check log",
    caption: "Nuance, Microsoft and App Store pages read for this guide, with the quoted status and check date.",
    headers: ROW_HEADERS,
    rows: Object.freeze([
      ["Dragon Professional v16", "2026-10-09", "No public price or checkout on 8 country sites (en-us/gb/au, de, fr, es, it, nl); Contact us only", "dragon.nuance.com/en-us/dragon-professional", "https://dragon.nuance.com/en-us/dragon-professional"],
      ["Dragon Professional (archived US store)", "2026-10-09", "Last archived US store price: $699 one-time payment (captured 11 February 2025); 24 February 2025 capture shows store on hold", "web.archive.org (11 February 2025)", "https://web.archive.org/web/20250211121042/https://shop.nuance.com/store/nuanceus/en_US/Content/pbPage.dragon-professional"],
      ["Dragon Professional Anywhere", "2026-10-09", "Cloud-hosted subscription; no public price listed", "dragon.nuance.com/en-us/dragon-professional-anywhere", "https://dragon.nuance.com/en-us/dragon-professional-anywhere"],
      ["Dragon Medical One (US Marketplace)", "2026-10-09", "DMO $123/user/month ($1,476/year); DMO + PMM $99/month ($1,188/year); PMM $20/month ($240/year), 1-year subscription; eligibility check required", "marketplace.microsoft.com (PlansAndPrice)", "https://marketplace.microsoft.com/en-us/product/nuance_gskaff.dragon_medical_one_per_user?tab=PlansAndPrice"],
      ["Dragon Anywhere Mobile", "2026-10-09", "App Store v1.96 notes: sales and renewals ended 1 July 2026", "apps.apple.com/us/app/dragon-anywhere", "https://apps.apple.com/us/app/dragon-anywhere/id1024652126"],
      ["Dragon Home 15 / v15", "2026-10-09", "Product advisory notice: English and German v15 editions not sold after 27 February 2023", "nuance.custhelp.com (a_id 29838)", "https://nuance.custhelp.com/app/answers/detail/a_id/29838"],
      ["Dragon Professional for Mac 6", "2026-10-09", "End-of-life notice: discontinued 22 October 2018; perpetual license, no updates", "nuance.custhelp.com (a_id 27843)", "https://nuance.custhelp.com/app/answers/detail/a_id/27843"],
    ]),
  }),

  wisprFlowPricing: Object.freeze({
    title: "Vendor price-check log",
    caption: "Wispr Flow pricing, help center and terms pages read for this guide, with the quoted figures and check date.",
    headers: ROW_HEADERS,
    rows: Object.freeze([
      ["Wispr Flow Free", "2026-10-09", "$0; 2,000 words/week on desktop, 1,000 words/week on mobile; no credit card required", "wisprflow.ai/pricing", "https://wisprflow.ai/pricing"],
      ["Wispr Flow Pro", "2026-10-09", "$15/user/month monthly, or $144/user/year ($12/month equivalent, 20% annual saving)", "docs.wisprflow.ai (Flow plans)", "https://docs.wisprflow.ai/articles/9559327591-flow-plans-and-what-s-included"],
      ["Wispr Flow Growth", "2026-10-09", "Dictation only $23/month ($216/year); with Notetaker $33/month ($312/year); admin card billing", "wisprflow.ai/pricing", "https://wisprflow.ai/pricing"],
      ["Wispr Flow Student", "2026-10-09", "Help center: $7.50/month or $72/year (selected accounts $0/year); student page: 3 months free, then $6/month (50% off)", "wisprflow.ai/students", "https://wisprflow.ai/students"],
      ["Wispr Flow tax & refunds", "2026-10-09", "Help center: no VAT/GST added at checkout; Terms of Service (updated 19 August 2026): charges tax when required, refunds only if required by law", "wisprflow.ai/terms-of-service", "https://wisprflow.ai/terms-of-service"],
      ["Wispr Flow processing", "2026-10-09", "Data Controls page: \"Transcription always occurs on the cloud.\"", "wisprflow.ai/data-controls", "https://wisprflow.ai/data-controls"],
    ]),
  }),

  noSubscription: Object.freeze({
    title: "Vendor price-check log",
    caption: "Vendor pricing pages read for this guide, with the quoted figure, license wording and check date.",
    headers: ROW_HEADERS,
    rows: Object.freeze([
      ["Handy", "2026-11-10", "Free, MIT License; no paid tier", "handy.computer", "https://handy.computer/"],
      ["JesType", "2026-11-10", "Personal €14.95 (1 device), Pro €34.95 (3), Team €49.95 (6) one-time; all updates included (vendor statement)", "jestype.com", "https://jestype.com/"],
      ["MacWhisper", "2026-11-10", "Free €0; Pro €64 once per license, all updates included (vendor statement); personal license soft limit of 3 devices", "macwhisper.com", "https://macwhisper.com/"],
      ["Spokenly", "2026-11-10", "Free $0 forever; Local+ $29 once; Pro $15/month month-to-month or $144/year ($12/month billed yearly)", "spokenly.app/pricing", "https://spokenly.app/pricing"],
      ["Superwhisper", "2026-11-10", "Free local Whisper tier; Pro $8.49/month, $84.99/year, or $249.99 once (Lifetime)", "superwhisper.com/docs/billing/plans", "https://superwhisper.com/docs/billing/plans"],
      ["Voibe", "2026-11-10", "Voibe Dictation $9.90/seat/month, $99/seat/year, or $199/seat once for lifetime access (future updates of plan included)", "getvoibe.com/pricing", "https://www.getvoibe.com/pricing/"],
      ["Voice Type", "2026-09-29", "Free download on Mac App Store, 7 days free, $19.99 one-time in-app purchase for lifetime access", "apps.apple.com (Voice Type)", "https://apps.apple.com/us/app/voice-type-offline-dictation/id6736525125?mt=12"],
      ["VoiceInk", "2026-11-10", "Solo $25 (1 Mac), Personal $39 (2 Macs), Extended $49 (3 Macs) one-time; all updates included (vendor statement); Apple Silicon, macOS 14.4+", "tryvoiceink.com/pricing", "https://tryvoiceink.com/pricing"],
      ["Voicetypr", "2026-11-10", "$39 (1 device), $69 (2), $99 (4), $199 (10) one-time in USD; all updates included (vendor statement)", "voicetypr.com/help/billing", "https://voicetypr.com/help/billing"],
      ["Wispr Flow", "2026-11-10", "Subscription only; Pro $15/user/month monthly or $12/user/month billed annually", "wisprflow.ai/pricing", "https://wisprflow.ai/pricing"],
    ]),
  }),

  oneTimeLicense: Object.freeze({
    title: "Vendor price-check log",
    caption: "Vendor pricing and license pages read for this guide, with the quoted figure, device terms and check date.",
    headers: ROW_HEADERS,
    rows: Object.freeze([
      ["Handy", "2026-11-10", "Free, MIT License; macOS, Windows x64/ARM and Linux downloads", "handy.computer/download", "https://handy.computer/download"],
      ["JesType", "2026-11-10", "€14.95 (1 device), €34.95 (3), €49.95 (6) one-time; one key works across Mac and Windows; all updates included (vendor statement); 30-day offline check", "jestype.com/docs", "https://jestype.com/docs/"],
      ["Koegaki", "2026-11-10", "$30 one-time after 30-day trial; Mac, Windows and Linux; up to 10 own computers; free updates for life; daily license check", "koegaki.com", "https://koegaki.com/"],
      ["Lazytype", "2026-11-10", "Personal €25 once, Pro €5/month (VAT included where applicable); lists Windows and macOS; device limit and update term not stated", "lazytype.com", "https://lazytype.com/"],
      ["Speakpad", "2026-11-10", "$19 one-time; one platform per license, up to 2 computers of that platform; free updates for version 1", "speakpad.app", "https://speakpad.app/"],
      ["Spokenly", "2026-11-10", "Free $0 forever; Local+ $29 once across devices signed into one Spokenly account; Pro $15/month or $144/year", "spokenly.app/pricing", "https://spokenly.app/pricing"],
      ["Superwhisper", "2026-11-10", "Lifetime $249.99 once (or $8.49/month, $84.99/year); covers Mac, Windows, iPhone and Android; no device limit for computers", "superwhisper.com/docs/billing/plans", "https://superwhisper.com/docs/billing/plans"],
      ["Voicetypr", "2026-11-10", "$39 (1), $69 (2), $99 (4), $199 (10) one-time in USD; all updates included (vendor statement); cross-platform key sharing not stated", "voicetypr.com/help/billing", "https://voicetypr.com/help/billing"],
      ["Voxtira", "2026-11-10", "Single $29 (1 device), Multi $39 (3 devices) one-time in USD; 12 months of free updates; cross-platform sharing not stated", "voxtira.com/pricing", "https://voxtira.com/pricing"],
    ]),
  }),

  bestDictationSoftware: Object.freeze({
    title: "Vendor price-check log",
    caption: "Vendor pricing pages read for this guide, with the quoted figure and the date each row was checked.",
    headers: ROW_HEADERS,
    rows: Object.freeze([
      ["Wispr Flow", "2026-10-10", "Free $0 (2,000 words/week desktop, 1,000 mobile); Pro $15/user/month or $12/user/month billed annually", "wisprflow.ai/pricing", "https://wisprflow.ai/pricing"],
      ["Superwhisper", "2026-10-10", "Free local Whisper tier; Pro $8.49/month, $84.99/year, or $249.99 lifetime across Mac, Windows, iPhone and Android", "superwhisper.com/docs/billing/plans", "https://superwhisper.com/docs/billing/plans"],
      ["MacWhisper", "2026-10-10", "Free €0 forever; Pro €64 one-time with all updates included (vendor statement) (macOS)", "macwhisper.com", "https://www.macwhisper.com/"],
      ["VoiceInk", "2026-10-10", "Solo $25 (1 Mac), Personal $39 (2), Extended $49 (3) one-time with all updates included (vendor statement) (Apple Silicon, macOS 14.4+)", "tryvoiceink.com/pricing", "https://tryvoiceink.com/pricing"],
      ["Spokenly", "2026-11-10", "Free local models $0 forever; Local+ $29 once; Pro $15/month or $144/year ($12/month billed yearly)", "spokenly.app/pricing", "https://spokenly.app/pricing"],
      ["Voibe", "2026-11-10", "Voibe Dictation $9.90/seat/month, $99/seat/year, or $199/seat once for lifetime access (Mac & Windows)", "getvoibe.com/pricing", "https://www.getvoibe.com/pricing/"],
      ["Handy", "2026-10-10", "Free, MIT License; offline Whisper and Parakeet on macOS, Windows and Linux", "handy.computer", "https://handy.computer/"],
      ["Dragon Professional v16", "2026-10-10", "No public price on Nuance product page (Contact us only); last archived US store price $699 one-time (11 February 2025)", "dragon.nuance.com/en-us/dragon-professional", "https://dragon.nuance.com/en-us/dragon-professional"],
    ]),
  }),
});
