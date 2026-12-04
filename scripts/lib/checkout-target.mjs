// Rules for the target of a /checkout/* line in _redirects. Shared by
// set-local-checkout, set-cloud-fast-checkout and their check-* twins.
//
// Two kinds of target are valid:
// - The checkout Worker on app.dictivo.app. The path must equal the route
//   (/checkout/local -> https://app.dictivo.app/checkout/local). The Worker
//   picks the processor.
// - A Lemon Squeezy buy URL (*.lemonsqueezy.com), kept for rollback.
export const CHECKOUT_WORKER_ORIGIN = "https://app.dictivo.app";

export function isLemonSqueezyHost(hostname) {
  return hostname === "lemonsqueezy.com" || hostname.endsWith(".lemonsqueezy.com");
}

// Returns an error message, or null when the target is valid for the route.
export function checkoutTargetError(route, value) {
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return "must be a valid absolute URL.";
  }
  if (parsed.protocol !== "https:") return "must use HTTPS.";
  if (parsed.username || parsed.password) return "must not include credentials.";
  if (parsed.hash) return "must not include a URL fragment.";
  if (parsed.origin === CHECKOUT_WORKER_ORIGIN) {
    if (parsed.pathname !== route || parsed.search) {
      return `on app.dictivo.app must be exactly ${CHECKOUT_WORKER_ORIGIN}${route}.`;
    }
    return null;
  }
  if (isLemonSqueezyHost(parsed.hostname)) return null;
  return "must be the checkout Worker on app.dictivo.app or a lemonsqueezy.com checkout URL.";
}
