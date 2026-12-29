// The Mac App Store edition, public since 2026-12-14. apps.apple.com sends each visitor to the
// store of their own country. The app is sold in every App Store region except mainland China, so
// the Simplified Chinese homepage shows no button; the Traditional Chinese one does.
export const MAC_APP_STORE_URL = "https://apps.apple.com/app/dictivo-offline-dictation/id6837973186?mt=12";
export const MAC_APP_STORE_LABEL = "Mac App Store";
const NO_STORE_LOCALES = new Set(["zh"]);

export function hasMacAppStoreButton(code) {
  return !NO_STORE_LOCALES.has(code);
}
