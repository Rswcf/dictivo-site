import { FIRST_DICTATION_LOCALES } from "./first-dictation-locales.mjs";

// 2026-11-24: the Local trial is 7 days instead of 14.
export const FIRST_DICTATION_LASTMOD = "2026-12-18";
export function firstDictationLastmod(code) {
  return FIRST_DICTATION_COPY[code]?.lastUpdated || FIRST_DICTATION_LASTMOD;
}
export const FIRST_DICTATION_COPY = {
  ...FIRST_DICTATION_LOCALES,
  en: {
    navLabel: "First dictation",
    metaTitle: "Your First Local Dictation: Setup, Practice & Fixes | Dictivo",
    metaDescription: "Set up Dictivo Local, try a short email or AI prompt in a private practice field, and fix microphone, hotkey or paste problems on Mac and Windows.",
    eyebrow: "Start with one sentence",
    title: "Your first local dictation.",
    lede: "Install Dictivo, finish Local setup, then use the practice field below to turn one spoken sentence into text. Keep this page open while you try.",
    jump: "Already installed? Start practicing",
    link: "Try your first sentence →",
    setupTitle: "Get ready in Dictivo",
    steps: [
      ["Install and open", "On Mac, open the DMG, drag Dictivo into Applications, then launch it from Applications. On Windows x64, run the installer from dictivo.app. The Windows installer is not yet code-signed; verify the download source before deciding whether to proceed."],
      ["Choose Set up Local", "This starts the 7-day full Local trial. Dictivo then downloads and checks the model for your computer, with one progress bar. The first model download needs internet; no Dictivo account or card is needed."],
      ["Allow the microphone and check your shortcut", "Complete calibration and test the shortcut shown in Dictivo. Its default is Cmd+Shift+Space on Mac and Ctrl+Shift+Space on Windows. Check whether you selected press-to-toggle or hold-to-talk."],
      ["Return to this page", "Keep Dictivo running and choose Local in the app. Click the empty practice field below before you start. On Mac, allow Accessibility access if Dictivo asks for it to paste into other apps."],
    ],
    practiceTitle: "Say it. Read it. Adjust it.",
    practiceIntro: "Read either example aloud or use your own short sentence. Press your Dictivo shortcut to start; press again to stop, or release if using hold-to-talk. Wait for the result before editing.",
    samples: [
      ["Email", "Hi Alex, could we move our review to Thursday at three? Please send the updated notes before the call."],
      ["AI prompt", "Help me plan a small website for a local bookshop. Include opening hours, upcoming events, and a clear contact link."],
    ],
    sampleLabel: "Something to say",
    fieldLabel: "Your practice text",
    placeholder: "Click here, then start Dictivo with your shortcut…",
    privateNote: "This page does not record audio or send or save your practice text. Dictivo handles dictation; choose Local to process the audio on your device. Clearing or leaving this page removes this practice field's contents from the page.",
    clear: "Clear practice text", cleared: "Practice field cleared.",
    successTitle: "Check the result before using it",
    success: "Look at names, dates, numbers and punctuation. Make any corrections, then repeat in the app you actually write in. A successful practice sentence is a useful first check; it does not establish accuracy for every voice, language or task.",
    troubleTitle: "If something gets in the way",
    fixes: [
      ["The shortcut does nothing", "Check the shortcut in Dictivo Settings and confirm the app is running. Test a different shortcut if another app uses the same combination. You can also start a test recording from Dictivo's main window."],
      ["Recording starts, but there are no words", "Check microphone permission and the selected system input device. Speak after recording starts, then stop after a complete short sentence. Try again with a quieter input."],
      ["Text appears in Dictivo but not here", "Click this practice field before recording. On Mac, check Dictivo's Accessibility permission. Use Copy in Dictivo and paste manually with Cmd+V or Ctrl+V if automatic paste is unavailable."],
      ["The model download or transcription fails", "Use Settings → Local Engine to check the model download. Retry on a stable connection or try a smaller model. Model setup requires internet; downloaded Local models perform transcription on the device."],
      ["You bought on the website before installing", "Use Enter your license key during setup, or open Account & Billing in Dictivo. Copy the key from your purchase receipt. An existing purchase does not require another payment."],
    ],
    nextTitle: "Try the workflow you would pay for",
    next: "Use Local for one real email, note or AI prompt during the trial. Check whether the result saves editing time on your own hardware. A Local purchase is {{price.local.inline}} once, includes 12 months of updates and supports up to 3 personal devices; future update renewal is optional.",
    pricing: "See purchase terms", models: "Choose a Mac model", offline: "Compare offline Mac options",
  },
  ja: {
    "navLabel": "はじめての音声入力",
    "metaTitle": "Dictivoの使い方：Mac音声入力の設定・練習・トラブル解決",
    "metaDescription": "Dictivo Localの初期設定から、日本語のメールやAIへの指示の音声入力まで。練習欄で試し、マイク・ショートカット・貼り付けの問題を確認できます。",
    "eyebrow": "まずは一文から",
    "title": "はじめてのローカル音声入力。",
    "lede": "DictivoをインストールしてLocalの設定を終えたら、このページの練習欄に一文を入力してみましょう。設定中もこのページを開いておけます。 このガイドはDictivoの操作手順です。Mac標準の音声入力とは設定やショートカットが異なります。",
    "jump": "設定済みの方は練習欄へ",
    "link": "最初の一文を試す →",
    "setupTitle": "Dictivoで準備する",
    "steps": [
      [
        "インストールして起動",
        "MacではDMGを開き、Dictivoをアプリケーションフォルダに移して起動します。Windows x64ではdictivo.appから取得したインストーラーを実行します。Windows版はまだコード署名されていないため、入手元を確認したうえで実行を判断してください。"
      ],
      [
        "「Set up Local」を選ぶ",
        "すべてのLocalモデルを使える7日間の体験が始まります。続いてDictivoがこのコンピュータに合うモデルをダウンロードし、速度を確認します。初回のモデル取得にはネット接続が必要です。Dictivoアカウントやカードは不要です。"
      ],
      [
        "マイクを許可してショートカットを確認",
        "調整が終わったら、Dictivoに表示されるショートカットをテストします。初期値はMacがCmd+Shift+Space、WindowsがCtrl+Shift+Spaceです。押すたびに開始・停止する設定か、押している間だけ録音する設定かも確認します。"
      ],
      [
        "このページに戻る",
        "Dictivoを起動したまま、アプリでLocalを選びます。録音前に下の空欄をクリックしてください。Macで他のアプリへの貼り付けにアクセシビリティの許可を求められた場合は、設定を確認します。"
      ]
    ],
    "practiceTitle": "話して、読んで、直してみる。",
    "practiceIntro": "例文を一つ選ぶか、自分の短い文章を話してください。Dictivoのショートカットで開始し、もう一度押して停止します。押している間だけ録音する設定なら、キーを離すと停止します。結果が出てから編集してください。",
    "samples": [
      [
        "メール",
        "田中さん、次回の打ち合わせを木曜日の午後3時に変更できますか。更新した資料を会議の前に送ってください。"
      ],
      [
        "AIへの指示",
        "近所の本屋さんのウェブサイトを作りたいです。営業時間、今後のイベント、問い合わせ先がわかる構成を考えてください。"
      ]
    ],
    "sampleLabel": "読み上げる例文",
    "fieldLabel": "音声入力の練習欄",
    "placeholder": "ここをクリックして、Dictivoのショートカットで開始…",
    "privateNote": "このページは録音を行わず、練習欄の文章を送信・保存しません。音声入力はDictivoが行います。音声を端末内で処理するにはLocalを選んでください。クリアするかページを離れると、この欄の文章はページから消えます。",
    "clear": "練習欄をクリア",
    "cleared": "練習欄をクリアしました。",
    "successTitle": "使う前に結果を確認",
    "success": "人名、日時、数字、句読点を確認して必要な箇所を直し、普段使うアプリでも試してください。この一文が入力できても、すべての声・言語・用途での精度が確認できたわけではありません。例文は練習用であり、測定済みの認識結果ではありません。",
    "troubleTitle": "うまくいかないとき",
    "fixes": [
      [
        "Mac標準の音声入力との違いは？",
        "DictivoのMac版は初期値Cmd+Shift+Spaceで開始します。Mac標準の音声入力のキーは、macOSの「システム設定」→「キーボード」→「音声入力」で確認できます。両方を使う場合はキーの重複を避け、どちらが録音しているか確認してください。"
      ],
      [
        "ショートカットに反応しない",
        "Dictivoが起動しているか、設定のショートカットが正しいか確認します。他のアプリと重複していれば別のキーを試してください。Dictivoのメイン画面から録音を開始して確認することもできます。"
      ],
      [
        "録音できても文字が出ない",
        "マイクの許可とOS側の入力デバイスを確認します。録音開始後に短い一文を話し、話し終えてから停止してください。入力の雑音を減らして再度試します。"
      ],
      [
        "Dictivoには文字が出るが、ここに貼り付かない",
        "録音前にこの練習欄をクリックします。MacではDictivoのアクセシビリティ権限も確認してください。自動で貼り付かない場合はDictivoでCopyを選び、Cmd+VまたはCtrl+Vで手動で貼り付けられます。"
      ],
      [
        "モデル取得や文字起こしが失敗する",
        "Settings → Local Engineでモデルの状態を確認します。安定した接続で再取得するか、小さいモデルを試してください。モデルの取得にはネット接続が必要ですが、取得済みのLocalモデルは端末内で文字起こしを行います。"
      ],
      [
        "インストール前にウェブサイトで購入した",
        "初期設定の「Enter your license key」、またはアプリのAccount & Billingから、購入メールにあるキーを入力します。購入済みなら再度支払う必要はありません。"
      ]
    ],
    "nextTitle": "普段の作業で価値を確かめる",
    "next": "体験期間中に、メール、メモ、AIへの指示を一つLocalで入力し、自分の端末で編集の手間が減るか確かめてください。Localは買い切り{{price.local.inline}}で、12か月の更新と個人用端末3台までの利用を含みます。その後の更新延長は任意です。",
    "pricing": "購入条件を見る",
    "models": "Macのモデル選び",
    "offline": "オフライン音声入力を比較",
    "lastUpdated": "2026-12-18"
  },
};
