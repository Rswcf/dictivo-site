/**
 * Privacy policy for the Mac App Store edition of Dictivo, at /privacy/mac-app-store/.
 *
 * The App Store app links to this exact URL, so it never moves. App Review opens it, and
 * Guideline 3.1.1(a) forbids links that lead to other ways to buy. The page is therefore bare:
 * renderMasPrivacyPage() in scripts/generate-site.mjs writes its own <head>, no shared header or
 * footer, no script, and no link to any other dictivo.app page. It is noindex, outside the sitemap
 * and llms.txt, and linked only from /support/mac-app-store/ until the App Store edition is released (docs/site-history.md,
 * 2026-11-22). tests/facts/mas-privacy-page.test.mjs pins every sentence.
 *
 * Inline markup in the text: `host` becomes <code>, [label](url) becomes a link, and
 * support@dictivo.app becomes a mailto link. The renderer accepts only the link targets in
 * MAS_PRIVACY_LINKS.
 */

/** Drives the visible "Last updated" stamp. Bump it when the policy text changes. */
export const MAS_PRIVACY_LASTMOD = "2026-12-18";

export const MAS_PRIVACY_PATH = "/privacy/mac-app-store/";

/** The only link targets the page body may carry. */
export const MAS_PRIVACY_LINKS = Object.freeze(["mailto:support@dictivo.app", "https://www.apple.com/legal/privacy/"]);

export const MAS_PRIVACY_PAGE = Object.freeze({
  title: "Privacy Policy for Dictivo from the Mac App Store",
  metaDescription: "How the Mac App Store edition of Dictivo handles your audio, transcripts, purchases and the optional Cloud Fast uploads.",
  intro: "This policy covers the edition of Dictivo that you install from the Mac App Store. It covers no other edition of Dictivo.",
  sections: [
    {
      title: "What stays on your Mac",
      blocks: [
        { p: "With Local, Dictivo transcribes on your Mac. Your audio and your transcripts never leave it." },
        { p: "Cloud Fast is different: it is optional, and it uploads your recordings. See the Cloud Fast section below." },
        { p: "Your history, dictionary terms, snippets, settings and speech models are stored on your Mac, whichever mode you use. You can delete your history in the app." },
        { p: "Dictivo needs no account." },
      ],
    },
    {
      title: "What Dictivo sends over the network",
      blocks: [
        { p: "Dictivo goes online for these things only:" },
        {
          ul: [
            "To download speech models, from `downloads.dictivo.app` or `huggingface.co`. As with every download, the server sees your IP address and the file requested. The request carries no audio, no transcript, and no identifier of you or of your Mac.",
            "For App Store purchases, which macOS and Apple handle.",
            "For Cloud Fast, if you subscribe to it. Then Dictivo contacts `api.dictivo.app`.",
          ],
        },
        { p: "Dictivo sends no usage statistics. It contains no advertising." },
      ],
    },
    {
      title: "Cloud Fast",
      blocks: [
        { p: "Cloud Fast is an optional subscription that transcribes in the cloud. Dictivo asks for your consent before the first upload. Without that consent, nothing is uploaded." },
        { p: "What is sent. Each recording you make while Cloud Fast is selected goes to Dictivo's server, with its length, its language setting, the output style you chose, a session number and the app version. To check your subscription, Dictivo also sends Apple's signed proof of the purchase. Your dictionary, snippets and history are not sent." },
        { p: "Who receives it. Dictivo's server passes the recording to one of these speech-to-text providers and returns the text to your Mac: ElevenLabs, Groq or fal. If one of them fails, the server tries the next, so more than one can receive the same recording. They can process and store data in the United States." },
        { p: "What Dictivo's server keeps. It does not store your recordings or transcripts. It stores a subscription number made from Apple's transaction number, the status and dates of the subscription, your App Store country, and the transcription seconds used. It uses these to provide the subscription, count your minutes and handle refunds. We keep this record for 12 months after the subscription ends, then delete it. Dictivo does not receive your name or email address from Apple. As with every connection, the server sees your IP address; Dictivo uses it to limit abuse. Its technical logs contain a shortened subscription number, the session number, the length of the recording and the provider used. They contain no audio and no text." },
        { p: "What the providers keep. Each provider handles the recording under its own terms. ElevenLabs stores recordings and transcripts by default and states no fixed period. We have turned off the use of our content for training its models. Groq does not keep them by default, but can log them for up to 30 days to fix faults or investigate abuse. For fal, we ask it not to store the request. We cannot verify deletion at a provider." },
        { p: "Your choices. You can switch to Local at any time. You can withdraw your consent in Settings › Privacy; Dictivo then switches to Local and asks again before the next upload. Withdrawing consent does not cancel the subscription. To ask us to delete your subscription record, write to support@dictivo.app and include the order ID from Apple's receipt email." },
      ],
    },
    {
      title: "Purchases",
      blocks: [
        {
          p: "Apple processes the 7-day trial, the purchase of Dictivo Local, the Cloud Fast subscription, and restores. We do not receive your name, your email address or your payment details. Apple reports sales to us as totals. If you chose in macOS to share analytics with app developers, Apple may also give us usage and crash reports that do not identify you. [Apple's privacy policy](https://www.apple.com/legal/privacy/) applies to the data that Apple holds.",
        },
      ],
    },
    {
      title: "Microphone and clipboard",
      blocks: [
        { p: "Dictivo asks for the microphone and for no other permission. It uses the microphone only when you start a recording." },
        { p: "Each transcript is placed on the clipboard, so you can paste it. It stays there until you copy something else. While it is there, other apps on your Mac can read it." },
      ],
    },
    {
      title: "Support",
      blocks: [
        { p: "If you write to support@dictivo.app, we use your message and your email address only to answer you." },
      ],
    },
    {
      title: "Contact and changes",
      blocks: [
        { p: "Send questions or requests about your data to support@dictivo.app. When this policy changes, we change the date at the top of this page." },
      ],
    },
    {
      title: "This page",
      blocks: [{ p: "This page runs no scripts." }],
    },
  ],
});
