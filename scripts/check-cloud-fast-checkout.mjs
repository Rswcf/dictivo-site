import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { checkoutTargetError } from "./lib/checkout-target.mjs";

const root = resolve(new URL("..", import.meta.url).pathname);
const publicRoot = resolve(root, "dist");
const redirects = readFileSync(resolve(publicRoot, "_redirects"), "utf8");
const page = readFileSync(resolve(publicRoot, "index.html"), "utf8");

const route = "/checkout/cloud-fast";
const pendingTarget = "/#cloud-fast";
const expectedUrl = process.env.EXPECT_CLOUD_FAST_CHECKOUT_URL?.trim();

if (!page.includes('href="/checkout/cloud-fast" data-cloud-fast-checkout')) {
  fail("Homepage Cloud Fast CTA must point to /checkout/cloud-fast.");
}

const redirectLine = redirects
  .split(/\r?\n/)
  .map((line) => line.trim())
  .find((line) => line.startsWith(`${route} `));

if (!redirectLine) {
  fail("Missing /checkout/cloud-fast redirect in _redirects.");
}

const [, target, status] = redirectLine.split(/\s+/);
if (status !== "302") {
  fail(`/checkout/cloud-fast must be a 302 redirect, got ${status || "no status"}.`);
}

if (expectedUrl) {
  validateCheckoutUrl(expectedUrl, "EXPECT_CLOUD_FAST_CHECKOUT_URL");
  if (target !== expectedUrl) {
    fail(`Expected /checkout/cloud-fast to redirect to ${expectedUrl}, got ${target}.`);
  }
  console.log(`Cloud Fast checkout route points to ${target}`);
} else {
  if (target === pendingTarget) {
    console.log(`Cloud Fast checkout route is pending: ${route} -> ${target}`);
  } else {
    validateCheckoutUrl(target, "/checkout/cloud-fast target");
    console.log(`Cloud Fast checkout route points to ${target}`);
  }
}

function validateCheckoutUrl(value, label) {
  const error = checkoutTargetError(route, value);
  if (error) fail(`${label} ${error}`);
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
