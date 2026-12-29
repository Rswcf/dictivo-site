import { LOCAL_OFFER } from "./local-offer.mjs";
import { guideLocalPrice } from "./local-offer-copy.mjs";

// /de/guides/mac-dictation-app-no-subscription/ (2026-12-29): the German "ohne Abo" guide, paired by
// hreflang with the English and Japanese no-subscription guides and rendered by
// renderAnswerGuidePage() with code "de". Written in German for this page, with the Japanese twin as
// the content model. Facts about other apps were read on DE_NO_SUBSCRIPTION_GUIDE_CHECKED on the
// vendors' own pages (Verweise). A gap in those pages reads "Keine Angabe". Prices stay in the
// vendor's notation; Dictivo's come from price tokens. A German price token ends in "inkl. MwSt.",
// so it never ends a sentence. No app was tested by hand.
export const DE_NO_SUBSCRIPTION_GUIDE_LASTMOD = "2026-12-29";
export const DE_NO_SUBSCRIPTION_GUIDE_CHECKED = "2026-12-29";

const read = `(geprüft ${DE_NO_SUBSCRIPTION_GUIDE_CHECKED})`;

export const DE_NO_SUBSCRIPTION_GUIDE_REFERENCES = [
  ["Dictivo: Preise und Lizenzbedingungen", "https://dictivo.app/de/#pricing"],
  ["Dictivo: Weg der Audiodaten", "https://dictivo.app/de/privacy/where-dictation-audio-goes/"],
  [`Apple Support: Diktierfunktion auf dem Mac, macOS 14 (Englisch) ${read}`, "https://support.apple.com/en-us/guide/mac-help/mh40584/14.0/mac/14.0"],
  [`Handy auf GitHub: README und Lizenz ${read}`, "https://github.com/cjpais/Handy"],
  [`Handy: Downloads ${read}`, "https://handy.computer/download"],
  [`JesType: Plattformen, Preise und Lizenz ${read}`, "https://jestype.com/"],
  [`JesType-Dokumentation: Updates und Lizenzprüfung ${read}`, "https://jestype.com/docs/"],
  [`MacWhisper: Funktionen und Preise ${read}`, "https://macwhisper.com/"],
  [`MacWhisper: Lizenz und Geräte ${read}`, "https://docs.macwhisper.com/article/39-licensing"],
  [`Spokenly: Preise ${read}`, "https://spokenly.app/pricing"],
  [`Superwhisper: Tarife ${read}`, "https://superwhisper.com/docs/billing/plans"],
  [`Superwhisper: Plattformen und lokale Modelle ${read}`, "https://superwhisper.com/"],
  [`Voibe: Preise und Plattformen ${read}`, "https://www.getvoibe.com/pricing/"],
  [`Voice Type: App-Store-Eintrag und Preis ${read}`, "https://apps.apple.com/us/app/voice-type-offline-dictation/id6736525125?mt=12"],
  [`VoiceInk: Preise und Systemanforderungen ${read}`, "https://tryvoiceink.com/pricing"],
  [`VoiceInk: Datenschutzrichtlinie ${read}`, "https://tryvoiceink.com/privacy"],
  [`Voicetypr: Plattformen, Preise und lokale Verarbeitung ${read}`, "https://voicetypr.com/"],
  [`Wispr Flow: Preise ${read}`, "https://wisprflow.ai/pricing"],
  [`Wispr Flow: What is Flow ${read}`, "https://docs.wisprflow.ai/articles/2772472373-what-is-flow"],
  ["Dictivo Homebrew-Tap", "https://github.com/deepviewsdev/homebrew-tap"],
];

const formatDate = (iso) =>
  new Intl.DateTimeFormat("de-DE", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

const DICTIVO = "Dictivo (Produkt dieser Website)";
const NOT_STATED = "Keine Angabe";
const ALL_UPDATES = "Alle Updates enthalten (Anbieter: „lifetime“)";
const SUBSCRIPTION_ONLY = "Nur Abo";

// [App, Mac-Voraussetzung, Bezahlung, Einmalpreis, Enthaltene Updates, Transkribiert auf dem Mac?].
// The generator adds the "Geprüft am" cell. The ItemList description is Bezahlung (index 2). The
// Spokenly and VoiceInk price cells start with the vendor name, because some of their prices equal
// Dictivo figures and the price-output test looks for the vendor name before them.
function factRows(windows) {
  return [
    [
      "Apple Diktierfunktion",
      "In macOS enthalten. Verarbeitung auf dem Gerät nur mit Apple Silicon und unterstützter Sprache.",
      "In macOS enthalten",
      "Keiner (in macOS enthalten)",
      "Entfällt (Teil von macOS)",
      "Mit Apple Silicon bei unterstützten Sprachen. Auf Intel-Macs geht die Sprache an Apple.",
    ],
    [
      "Handy",
      "Versionen für Apple Silicon und Intel. macOS-Mindestversion: keine Angabe.",
      "Kostenlos (Open Source)",
      "Keiner (kostenlos, MIT-Lizenz)",
      "Entfällt (kostenlos)",
      "Ja. Das Projekt beschreibt keine Cloud-Transkription.",
    ],
    [
      "JesType",
      "Nur Apple Silicon, ab macOS 13.4",
      "Einmalkauf",
      "Personal €14.95 (1 Gerät), Pro €34.95 (3 Geräte), Team €49.95 (6 Geräte)",
      ALL_UPDATES,
      "Ja, nach dem Modell-Download. Eine bezahlte Lizenz muss mindestens alle 30 Tage online geprüft werden.",
    ],
    [
      "MacWhisper",
      NOT_STATED,
      "Gratisversion + Pro als Einmalkauf",
      "Pro einmalig €64",
      ALL_UPDATES,
      "Ja, mit lokalen Modellen. Externe Modelle sind optional.",
    ],
    [
      "Spokenly",
      NOT_STATED,
      "Gratisversion + Local+ als Einmalkauf (Pro ist ein Abo)",
      "Spokenly: Local+ einmalig $39. Pro kostet $15 pro Monat oder $144 pro Jahr ($12 pro Monat bei Jahreszahlung).",
      NOT_STATED,
      "Ja in der Gratisversion mit lokalen Modellen. Eigene API-Schlüssel oder Pro senden Audio an einen Cloud-Anbieter.",
    ],
    [
      "Superwhisper",
      "Keine Angabe. Laut Anbieter laufen lokale Modelle nur auf Apple Silicon gut.",
      "Abo oder Lifetime als Einmalkauf",
      "Lifetime einmalig $249.99. Pro kostet $8.49 pro Monat oder $84.99 pro Jahr.",
      "Keine Angabe. Laut Anbieter läuft ein Lifetime-Schlüssel nie ab.",
      "Die Gratisversion nutzt lokale Modelle. Pro ergänzt Cloud-Modelle; der Standard ist nicht angegeben.",
    ],
    [
      "Voibe",
      NOT_STATED,
      "Abo oder Lifetime als Einmalkauf",
      "Einmalig $199 pro Arbeitsplatz für lebenslangen Zugang. Sonst $9.90 pro Monat oder $99 pro Jahr.",
      "Alle künftigen Updates des Lifetime-Tarifs (Angabe des Anbieters)",
      "Nur im On-Device-Modus. Intel-Macs nutzen Cloud-Transkription.",
    ],
    [
      "Voice Type",
      "Ab macOS 13.4",
      "Einmalkauf (In-App-Kauf im App Store)",
      "7 Tage kostenlos, danach einmalig $19.99",
      NOT_STATED,
      "Ja. Laut App-Store-Eintrag bleibt das Audio auf dem Gerät.",
    ],
    [
      "VoiceInk",
      "Ab macOS 15. Auf Intel-Macs empfiehlt der Anbieter Cloud-Transkription.",
      "Einmalkauf",
      "VoiceInk: Solo $25 (1 Mac), Personal $39 (2 Macs), Extended $49 (3 Macs)",
      ALL_UPDATES,
      "Ja. Optionale Cloud-Transkription sendet Audio an den gewählten Anbieter, optionale KI-Nachbearbeitung sendet Text.",
    ],
    [
      "Voicetypr",
      "Ab macOS 14. Apple Silicon empfohlen, Intel nur eingeschränkt unterstützt.",
      "Einmalkauf",
      "$39 (1 Gerät), $69 (2), $99 (4), $199 (10)",
      ALL_UPDATES,
      "Ja. Cloud-Transkription ist optional.",
    ],
    [
      "Wispr Flow",
      NOT_STATED,
      SUBSCRIPTION_ONLY,
      "Keiner. Pro kostet $15 pro Monat oder $12 pro Monat bei Jahreszahlung.",
      "Entfällt (Abo)",
      "Nein. Die Transkription braucht eine Internetverbindung.",
    ],
    [
      DICTIVO,
      windows
        ? "Apple Silicon und Intel. Lokales Diktat ab macOS 13.3. Dieselbe Lizenz gilt auch für Windows x64."
        : "Apple Silicon und Intel. Lokales Diktat ab macOS 13.3. Windows-Downloads sind vorübergehend nicht verfügbar.",
      "Einmalkauf (Dictivo Local)",
      guideLocalPrice("de"),
      `${LOCAL_OFFER.includedUpdateMonths} Monate enthalten, danach optionale Verlängerung. Die gekaufte Version läuft weiter.`,
      "Ja im Local-Modus. Das optionale Monats-Add-on Cloud Fast lädt nur die damit gesendeten Aufnahmen hoch.",
    ],
  ];
}

export function deNoSubscriptionGuideCopy({ windows, checked = DE_NO_SUBSCRIPTION_GUIDE_CHECKED, lastmod = DE_NO_SUBSCRIPTION_GUIDE_LASTMOD } = {}) {
  const checkedOn = formatDate(checked);
  const rows = factRows(windows);
  const free = rows.filter(([, , pay]) => pay !== SUBSCRIPTION_ONLY).length;
  const { personalDevices, includedUpdateMonths, trialDays } = LOCAL_OFFER;
  return {
    navLabel: "Mac-Diktat ohne Abo",
    metaTitle: "Mac-Diktat-App ohne Abo: Apps zum Einmalkauf im Vergleich",
    metaDescription:
      "Mac-Diktat-Apps ohne Abo im Vergleich: Einmalpreis, enthaltene Updates und ob die App auf dem Mac transkribiert. Mit Prüfdatum für jede Zeile.",
    title: "Welche Mac-Diktat-Apps gibt es ohne Abo?",
    about: ["Mac Diktat-App ohne Abo", "Diktat-App Einmalkauf Mac", "Spracherkennung Mac ohne Abo", "Diktiersoftware Mac Einmalzahlung"],
    lede: `Dictivo schreibt diese Seite, und Dictivo ist das Produkt dieser Website. Die Tabelle zeigt ${rows.length} Diktat-Optionen für den Mac: wie Sie bezahlen, was der Einmalpreis kostet, welche Updates er enthält und wo aus Sprache Text wird.`,
    lastUpdated: lastmod,
    answerTitle: "Kurzantwort",
    answer: `Mac-Diktat-Apps zum Einmalkauf, die standardmäßig auf dem Mac transkribieren, sind zum Beispiel JesType (ab €14.95), Voice Type ($19.99), VoiceInk (ab $25), Voicetypr (ab $39), MacWhisper Pro (€64) und Dictivo Local, das Produkt dieser Website, mit ${includedUpdateMonths} Monaten Updates. Kostenlos sind Handy und die Apple Diktierfunktion. Von den ${rows.length} Optionen in der Tabelle brauchen ${free} kein Abo; nur Wispr Flow gibt es ausschließlich im Abo (Stand: ${checkedOn}).`,
    intentTitle: "Häufige Suchanfragen und kurze Antworten",
    intentCaption: "Häufige Suchanfragen nach einer Mac-Diktat-App ohne Abo und was Sie jeweils prüfen sollten",
    intentHeaders: ["Suchanfrage", "Kurze Antwort", "Was Sie prüfen sollten"],
    intentRows: [
      [
        "mac diktat app ohne abo",
        `${free} der ${rows.length} Optionen in der Tabelle brauchen kein Abo. Wispr Flow gibt es nur im Abo.`,
        "Ob der Einmalpreis künftige Updates enthält.",
      ],
      [
        "diktat app mac einmalkauf",
        "JesType, VoiceInk, Voicetypr, Voice Type und Dictivo Local sind Einmalkäufe. MacWhisper, Spokenly, Superwhisper und Voibe bieten einen Einmalkauf neben anderen Tarifen.",
        "Welchen Tarif der Einmalpreis kauft und für wie viele Macs er gilt.",
      ],
      [
        "diktat app mac offline einmalkauf",
        "JesType, MacWhisper, VoiceInk, Voicetypr, Voice Type und Dictivo Local transkribieren standardmäßig auf dem Mac.",
        "Ob Cloud-Funktionen optional sind und ob sich die App auf Intel-Macs anders verhält.",
      ],
      [
        "diktiersoftware mac lifetime lizenz",
        "Superwhisper und Voibe verkaufen eine Lifetime-Lizenz neben ihren Abos.",
        "Lifetime heißt nicht immer, dass alle künftigen Updates enthalten sind. Lesen Sie die Update-Bedingungen.",
      ],
      [
        "kostenlose diktat app mac",
        "Die Apple Diktierfunktion ist in macOS enthalten. Handy ist kostenlos und Open Source. MacWhisper, Spokenly und Superwhisper haben Gratisversionen.",
        "Die Grenzen der Gratisversion und den Ort der Verarbeitung.",
      ],
      [
        "ist Dictivo ein abo",
        `Nein. Dictivo Local ist ein Einmalkauf mit ${includedUpdateMonths} Monaten Updates. Die Verlängerung ist optional.`,
        "Cloud Fast ist ein separates Monats-Add-on. Für Dictivo Local brauchen Sie es nicht.",
      ],
    ],
    factTitle: "Mac-Diktat-Apps ohne Abo im Vergleich",
    factCaption: "Mac-Diktat-Apps nach Bezahlung, Einmalpreis, enthaltenen Updates und Ort der Verarbeitung, mit Prüfdatum",
    factHeaders: ["App", "Mac-Voraussetzung", "Bezahlung", "Einmalpreis", "Enthaltene Updates", "Transkribiert standardmäßig auf dem Mac?", "Geprüft am"],
    factRows: rows,
    rowChecked: Object.fromEntries(rows.map(([name]) => [name, checked])),
    itemListName: "Mac-Diktat-Apps ohne Abo",
    methodTitle: "So wurde diese Seite geprüft",
    method: [
      "Die Angaben zu anderen Apps stammen von den Seiten und aus der Dokumentation der Anbieter. Das Lesedatum steht in der Spalte „Geprüft am“, die Seiten stehen unter Verweise. Wir haben die englischen Seiten gelesen und die Apps für diese Seite nicht installiert.",
      "Preise stehen so da, wie der Anbieter sie zeigt, in seiner Währung. Was eine Anbieterseite nicht nennt, heißt hier „Keine Angabe“.",
      "Die Angaben zu Dictivo stammen von den eigenen Seiten und aus dem Quellcode der App. Diese Seite misst weder Geschwindigkeit noch Fehlerraten und vergibt keine Punkte.",
    ],
    methodSignature: `Dictivo-Team, ${checkedOn}.`,
    sections: [
      {
        title: "Ohne Abo heißt nicht: Updates für immer",
        paragraphs: [
          "Mit einem Einmalpreis kaufen Sie die App. Nicht immer kaufen Sie damit jede künftige Version. Lesen Sie vor dem Kauf, was der Anbieter zu Updates schreibt.",
          "JesType, MacWhisper, VoiceInk und Voicetypr schreiben, dass der Einmalpreis alle Updates enthält; ihr Wort dafür ist „lifetime“. Voibe schreibt, dass der Lifetime-Tarif alle künftigen Updates dieses Tarifs enthält. Superwhisper schreibt, dass Lifetime-Schlüssel nie ablaufen, nennt aber keine Update-Bedingungen. Spokenly und Voice Type nennen auf den gelesenen Seiten keine.",
          `Dictivo Local enthält ${includedUpdateMonths} Monate Updates. Danach ist die Verlängerung optional. Ohne Verlängerung läuft die gekaufte Version weiter.`,
        ],
      },
      {
        title: "Nur für den Mac oder auch für Windows?",
        paragraphs: [
          "Die Apple Diktierfunktion, MacWhisper und VoiceInk sind Mac-Programme. MacWhisper und VoiceInk nennen auch Versionen für iPhone oder iPad.",
          `Handy, JesType, Spokenly, Superwhisper, Voibe, Voicetypr und Wispr Flow gibt es auch für Windows. ${windows ? "Dictivo läuft auf dem Mac und auf Windows x64." : "Dictivo läuft auf dem Mac; Windows-Downloads sind vorübergehend nicht verfügbar."}`,
          "Für Voice Type haben wir nur den Mac-Eintrag im App Store gelesen.",
        ],
        link: {
          label: "Eine Lizenz für Mac und Windows: Diktat-Apps im Vergleich (Englisch)",
          href: "/guides/dictation-app-mac-windows-one-time-license/",
        },
      },
      {
        title: "Apple Silicon oder Intel",
        paragraphs: [
          "Prüfen Sie vor dem Kauf den Chip Ihres Macs. Manche Apps laufen nicht auf Intel-Macs, andere arbeiten dort anders.",
        ],
        bullets: [
          "JesType läuft nur auf Macs mit Apple Silicon.",
          "VoiceInk empfiehlt auf Intel-Macs die Cloud-Transkription.",
          "Voicetypr empfiehlt Apple Silicon und unterstützt Intel-Macs nur eingeschränkt.",
          "Superwhisper schreibt, dass lokale Modelle nur auf Apple Silicon gut laufen.",
          "Voibe nutzt auf Intel-Macs die Cloud-Transkription.",
          "Die Apple Diktierfunktion sendet Sprache auf Intel-Macs an Apple.",
          "Handy bietet getrennte Versionen für Apple Silicon und Intel.",
          "Dictivo läuft auf Macs mit Apple Silicon und Intel. Lokales Diktat braucht macOS 13.3 oder neuer.",
        ],
        link: { label: "Welche Mac-Diktat-Apps Audio lokal halten", href: "/de/guides/offline-dictation-on-mac/" },
      },
      {
        title: "Wo Dictivo passt",
        paragraphs: [
          `Dictivo Local ist ein Einmalkauf. Die gekaufte Version gehört dauerhaft Ihnen. ${includedUpdateMonths} Monate Updates sind enthalten, die Verlängerung danach ist optional.`,
          "Im Local-Modus transkribiert Dictivo nach dem Modell-Download auf Ihrem Mac. Tastenkürzel drücken, sprechen, und Dictivo fügt den Text in die aktive App ein.",
          `Das Tiny-Modell ist dauerhaft kostenlos. Alle lokalen Modelle können Sie ${trialDays} Tage testen, ohne Zahlungskarte und ohne Dictivo-Konto. Monatlich kostet nur das optionale Add-on Cloud Fast.`,
        ],
        link: { label: "Preise und Testbedingungen von Dictivo ansehen", href: "/de/#pricing" },
      },
      {
        title: "Vor dem Kauf testen",
        paragraphs: [
          "Testen Sie die App vor dem Kauf auf Ihrem Mac und mit Ihren eigenen Worten. Der Test umfasst alle lokalen Modelle.",
        ],
        steps: [
          "Laden Sie Dictivo über die Download-Schaltfläche auf dieser Seite.",
          { html: "Oder installieren Sie es mit Homebrew: <code>brew install --cask deepviewsdev/tap/dictivo</code>. Sie erhalten dieselbe signierte und notarisierte App." },
          "Öffnen Sie Dictivo, wählen Sie „Set up Local“ und laden Sie das empfohlene Modell.",
          "Erlauben Sie den Mikrofonzugriff und, wenn Dictivo danach fragt, die Bedienungshilfen.",
          "Klicken Sie in ein Textfeld und drücken Sie Cmd+Shift+Space. Sprechen Sie und drücken Sie das Tastenkürzel erneut. Dictivo fügt den Text ein.",
          "Wiederholen Sie das mit einer Notiz oder E-Mail, die Sie jede Woche schreiben, und prüfen Sie den Korrekturaufwand.",
        ],
        link: { label: "Erstes Diktat: Einrichtung und Übungssatz", href: "/de/guides/first-local-dictation/" },
      },
      {
        title: "Wann lohnt sich ein Einmalkauf?",
        paragraphs: [
          "Ein Abo kostet jeden Monat Geld. Wispr Flow Pro kostet $12 bis $15 pro Monat. Einen Einmalkauf bezahlen Sie einmal, und die gekaufte Version läuft weiter.",
          "Der Einmalkauf passt, wenn Sie an den meisten Tagen diktieren und die App länger als ein Jahr nutzen wollen. Prüfen Sie auch die Update-Bedingungen: Sie bestimmen, was Sie nach dem ersten Jahr bekommen.",
          "Wenn Sie nur gelegentlich diktieren, beginnen Sie mit der Apple Diktierfunktion oder einer kostenlosen App.",
        ],
        link: { label: "Einmalpreis und Verlängerung von Dictivo ansehen", href: "/de/#pricing" },
      },
    ],
    faqTitle: "Fragen zu Mac-Diktat ohne Abo",
    faqs: [
      [
        "Welche Mac-Diktat-Apps gibt es ohne Abo?",
        "In dieser Tabelle: die Apple Diktierfunktion (in macOS enthalten), Handy (kostenlos), JesType, MacWhisper Pro, Spokenly Local+, Superwhisper Lifetime, Voibe Lifetime, Voice Type, VoiceInk, Voicetypr und Dictivo Local. Spokenly, Superwhisper und Voibe verkaufen auch Abos. Wispr Flow gibt es nur im Abo.",
      ],
      [
        "Ist Dictivo ein Abo?",
        `Nein. Dictivo Local ist ein Einmalkauf, und die gekaufte Version gehört dauerhaft Ihnen. ${includedUpdateMonths} Monate Updates sind enthalten, die Verlängerung ist optional. Cloud Fast ist ein separates, optionales Monats-Add-on.`,
      ],
      [
        `Was passiert nach den ${includedUpdateMonths} Monaten Updates bei Dictivo?`,
        "Ihre Version läuft weiter. Sie können die Updates für {{price.renewal.inline}} pro Jahr verlängern oder Ihre Version ohne Verlängerung weiter nutzen.",
      ],
      [
        "Hat Superwhisper einen Einmalpreis?",
        "Ja. Superwhisper verkauft den Tarif Lifetime für einmalig $249.99. Pro kostet $8.49 pro Monat oder $84.99 pro Jahr. Die Tarifseite nennt keine Update-Bedingungen für Lifetime.",
      ],
      [
        "Ist MacWhisper ein Einmalkauf?",
        "Ja. MacWhisper Pro kostet einmalig €64 und enthält laut Anbieter alle Updates. Es gibt auch eine Gratisversion. Die persönliche Lizenz hat eine weiche Grenze von 3 Geräten.",
      ],
      [
        "Welche Mac-Diktat-Apps sind kostenlos?",
        "Die Apple Diktierfunktion ist in macOS enthalten. Handy ist kostenlos und Open Source (MIT-Lizenz). MacWhisper, Spokenly und Superwhisper haben Gratisversionen. Das Tiny-Modell von Dictivo ist dauerhaft kostenlos.",
      ],
      [
        "Funktionieren Diktat-Apps zum Einmalkauf offline?",
        "Viele ja, aber prüfen Sie die Voreinstellung. JesType, MacWhisper, VoiceInk, Voicetypr, Voice Type und Dictivo Local transkribieren standardmäßig auf dem Mac. Voibe tut das nur im On-Device-Modus, und Superwhisper Pro ergänzt Cloud-Modelle. Wispr Flow braucht eine Internetverbindung.",
      ],
      [
        "Kann ich eine Dictivo-Lizenz auf mehreren Macs nutzen?",
        windows
          ? `Ja. Eine Lizenz für Dictivo Local gilt für bis zu ${personalDevices} persönliche Geräte. Das können Macs oder PCs mit Windows x64 sein, zum selben Preis.`
          : `Ja. Eine Lizenz für Dictivo Local gilt für bis zu ${personalDevices} persönliche Macs. Windows-Downloads sind vorübergehend nicht verfügbar.`,
      ],
    ],
    relatedTitle: "Weitere Seiten von Dictivo",
    relatedHeaders: ["Seite", "Wofür", "URL"],
    relatedRows: [
      ["Offline-Diktat für Mac", "Vergleichen, welche Mac-Diktat-Apps Audio lokal halten.", "https://dictivo.app/de/guides/offline-dictation-on-mac/"],
      ["Erstes Diktat", "Dictivo einrichten und einen deutschen Beispielsatz diktieren.", "https://dictivo.app/de/guides/first-local-dictation/"],
      ["Superwhisper-Alternative", "Dictivo und Superwhisper nach Zweck und Preis vergleichen.", "https://dictivo.app/de/compare/superwhisper-alternative/"],
      ["MacWhisper-Alternative", "Dictivo und MacWhisper für Diktat und Aufnahmen vergleichen.", "https://dictivo.app/de/compare/macwhisper-alternative/"],
      ["VoiceInk-Alternative", "Dictivo mit VoiceInk vergleichen, ebenfalls ein Einmalkauf.", "https://dictivo.app/de/compare/voiceink-alternative/"],
      ["Preise", "Einmalpreis, enthaltene Updates und Verlängerung.", "https://dictivo.app/de/#pricing"],
      ["Erstattung (Englisch)", "Die Erstattungsbedingungen von Dictivo.", "https://dictivo.app/refund/"],
      ["Eine Lizenz für Mac und Windows (Englisch)", "Apps vergleichen, bei denen ein Kauf für beide Systeme gilt.", "https://dictivo.app/guides/dictation-app-mac-windows-one-time-license/"],
      ["Englische Fassung", "Diese Seite auf Englisch.", "https://dictivo.app/guides/mac-dictation-app-no-subscription/"],
    ],
    referencesTitle: "Verweise",
  };
}
