// Outcome and trial details sit together above the first download buttons.
// 2026-11-24: the Local trial is 7 days instead of 14.
export const HOME_CONVERSION_LASTMOD = "2026-11-24";
export const HOME_CONVERSION_LOCALE_LASTMOD = { ja: "2026-11-10", zh: "2026-09-18", "zh-hant": "2026-09-18", ko: "2026-09-18", pt: "2026-09-18" };
// The last body edit shared by the homepages: on 2026-12-29 the Mac download card gained the Mac
// App Store button (every language but zh). Before that, on 2026-11-24 the pricing body and the Local tier say
// the trial is 7 days instead of 14. On 2026-11-12 the explanatory notes left (film
// caption, first-sentence link, privacy and download introductions, column ledes, five bullets,
// the availability footnote and download card text). Before that, on 2026-11-10, the compare hub
// link in the header and under the pricing tiers; the pricing introduction and checkout note in all
// eleven languages (2026-10-09: purchase wording, subscription price comparison, license key,
// refund) and the contextual offline-guide link (2026-09-29, d78a233).
// Track shared body edits independently of the hero copy and desktop releases.
export const HOME_SHARED_CONTENT_LASTMOD = "2026-12-29";
export const HOME_CONVERSION_COPY = {
  en: {
    title: "Speak your next draft.", emphasis: "Keep your audio local.",
    lede: "Press your shortcut, speak, and paste into the app you're using. On-device dictation for emails, notes, and AI prompts. Dictivo Local is a one-time purchase for Mac and Windows, with no subscription.",
    trial: "Try all local models free for 7 days. No card. No Dictivo account.",
    changelog: "What's new",
    sendLink: { label: "On your phone? Email this link to yourself", subject: "Dictivo for Mac and Windows", body: "Open this link on your Mac or Windows PC:" },
  },
  de: {
    title: "Sprechen Sie Ihren nächsten Entwurf.", emphasis: "Ihr Audio bleibt lokal.",
    lede: "Tastenkürzel drücken, sprechen und den Text in die aktuelle App einfügen. Diktieren Sie E-Mails, Notizen und KI-Prompts direkt auf Ihrem Gerät.",
    trial: "Alle lokalen Modelle 7 Tage kostenlos testen. Ohne Kreditkarte oder Dictivo-Konto.",
    changelog: "Neuigkeiten",
    sendLink: { label: "Am Handy? Senden Sie sich den Link per E-Mail", subject: "Dictivo für Mac und Windows", body: "Öffnen Sie diesen Link auf Ihrem Mac oder Windows-PC:" },
  },
  fr: {
    title: "Dictez votre prochain brouillon.", emphasis: "Gardez l'audio en local.",
    lede: "Appuyez sur le raccourci, parlez et collez le texte dans votre application. Dictez e-mails, notes et prompts IA directement sur votre appareil.",
    trial: "Essayez tous les modèles locaux gratuitement pendant 7 jours. Sans carte bancaire ni compte Dictivo.",
    changelog: "Nouveautés",
    sendLink: { label: "Sur votre téléphone ? Envoyez-vous le lien par e-mail", subject: "Dictivo pour Mac et Windows", body: "Ouvrez ce lien sur votre Mac ou PC Windows :" },
  },
  es: {
    title: "Dicta tu próximo borrador.", emphasis: "Mantén el audio en tu equipo.",
    lede: "Pulsa el atajo, habla y pega el texto en la aplicación que estés usando. Dicta correos, notas y prompts de IA en tu dispositivo.",
    trial: "Prueba todos los modelos locales gratis durante 7 días. Sin tarjeta ni cuenta de Dictivo.",
    changelog: "Novedades",
    sendLink: { label: "¿Estás en el móvil? Envíate el enlace por correo", subject: "Dictivo para Mac y Windows", body: "Abre este enlace en tu Mac o PC con Windows:" },
  },
  it: {
    title: "Detta la tua prossima bozza.", emphasis: "L'audio resta sul dispositivo.",
    lede: "Premi la scorciatoia, parla e incolla il testo nell'app che stai usando. Detta email, note e prompt IA sul tuo dispositivo.",
    trial: "Prova tutti i modelli locali gratis per 7 giorni. Senza carta né account Dictivo.",
    changelog: "Novità",
    sendLink: { label: "Sei sul telefono? Inviati il link via email", subject: "Dictivo per Mac e Windows", body: "Apri questo link sul tuo Mac o PC Windows:" },
  },
  nl: {
    title: "Spreek je volgende concept in.", emphasis: "Houd je audio lokaal.",
    lede: "Druk op je sneltoets, spreek en plak de tekst in de app die je gebruikt. Dicteer e-mails, notities en AI-prompts op je eigen apparaat.",
    trial: "Probeer alle lokale modellen 7 dagen gratis. Zonder betaalkaart of Dictivo-account.",
    changelog: "Wat is er nieuw",
    sendLink: { label: "Op je telefoon? Mail jezelf de link", subject: "Dictivo voor Mac en Windows", body: "Open deze link op je Mac of Windows-pc:" },
  },
  pt: {
    title: "Dite o seu próximo rascunho.", emphasis: "Mantenha o áudio local.",
    lede: "Pressione o atalho, fale e cole o texto no aplicativo que está usando. Use digitação por voz para escrever e-mails, notas e prompts de IA no seu dispositivo.",
    trial: "Experimente todos os modelos locais grátis por 7 dias. Sem cartão nem conta Dictivo.",
    changelog: "Novidades",
    sendLink: { label: "No celular? Envie o link para o seu e-mail", subject: "Dictivo para Mac e Windows", body: "Abra este link no seu Mac ou PC com Windows:" },
  },
  zh: {
    title: "把下一段草稿说出来。", emphasis: "音频留在本机。",
    lede: "按下快捷键，说出内容，再粘贴到正在使用的应用。用本地语音输入起草邮件、笔记和 AI 提示词。",
    trial: "全部本地模型免费试用 7 天，无需银行卡或 Dictivo 账号。",
    changelog: "更新记录",
    sendLink: { label: "在手机上？把链接发到自己的邮箱", subject: "Dictivo：Mac 和 Windows 版", body: "请在 Mac 或 Windows 电脑上打开这个链接：" },
  },
  ja: {
    title: "次の下書きは、声で。", emphasis: "音声はデバイス内に。",
    lede: "Mac・Windows x64で使える買い切りの音声入力アプリ。ショートカットを押して話し、メール、メモ、AIへの指示を入力できます。Localモードは、モデルのダウンロード後にオフラインで使えます。",
    trial: "すべてのローカルモデルを7日間無料体験。カード登録・Dictivoアカウント不要。",
    changelog: "更新履歴",
    sendLink: { label: "スマートフォンでご覧の方へ：リンクを自分宛てにメールで送る", subject: "Dictivo（Mac・Windows 対応）", body: "MacまたはWindowsパソコンでこのリンクを開いてください：" },
  },
  ko: {
    title: "다음 초안은 말로 쓰세요.", emphasis: "음성은 기기에 남깁니다.",
    lede: "단축키를 누르고 말한 뒤, 사용 중인 앱에 붙여넣으세요. 기기에서 음성을 텍스트로 변환해 이메일, 메모, AI 프롬프트를 작성하세요.",
    trial: "모든 로컬 모델을 7일 무료 체험하세요. 카드나 Dictivo 계정이 필요 없습니다.",
    changelog: "업데이트 내역",
    sendLink: { label: "휴대폰으로 보고 계신가요? 링크를 내 이메일로 보내기", subject: "Dictivo (Mac 및 Windows용)", body: "Mac 또는 Windows PC에서 이 링크를 여세요:" },
  },
};
