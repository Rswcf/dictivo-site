import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { checkoutTargetError } from "./lib/checkout-target.mjs";

const root = resolve(new URL("..", import.meta.url).pathname);
const redirectsPath = resolve(root, "_redirects");
const route = "/checkout/local";
const pendingTarget = "/#checkout-local-pending";

const rawTarget = process.argv[2]?.trim();
if (!rawTarget) {
  fail("Usage: node scripts/set-local-checkout.mjs <https-checkout-url|--pending>");
}

const target = rawTarget === "--pending" ? pendingTarget : rawTarget;
if (target !== pendingTarget) {
  validateCheckoutUrl(target);
}

const redirects = readFileSync(redirectsPath, "utf8");
const lines = redirects.split(/\r?\n/);
let replaced = false;

const nextLines = lines.map((line) => {
  if (!line.trim().startsWith(`${route} `)) return line;
  replaced = true;
  return `${route} ${target} 302`;
});

if (!replaced) {
  fail(`Missing ${route} redirect in _redirects.`);
}

writeFileSync(redirectsPath, nextLines.join("\n"));
console.log(`Updated ${route} -> ${target}`);

function validateCheckoutUrl(value) {
  const error = checkoutTargetError(route, value);
  if (error) fail(`Checkout URL ${error}`);
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
