import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const dist = new URL("../../dist/", import.meta.url).pathname;
const files = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? files(path) : [path];
});

test("every doc-figure screenshot exists in dist and carries width, height, alt and figcaption", () => {
  let count = 0;
  for (const file of files(dist).filter((path) => path.endsWith(".html"))) {
    const html = readFileSync(file, "utf8");
    for (const [figure] of html.matchAll(/<figure class="doc-figure">[\s\S]*?<\/figure>/g)) {
      count += 1;
      const src = figure.match(/<img[^>]*\ssrc="([^"]+)"/)?.[1];
      assert.ok(src && src.startsWith("/assets/"), `${file}: missing /assets/ src in doc-figure`);
      assert.ok(existsSync(`${dist}${src.slice(1)}`), `${file}: missing asset ${src} in dist/`);
      assert.match(figure, /\swidth="\d+"/, `${file}: missing width on ${src}`);
      assert.match(figure, /\sheight="\d+"/, `${file}: missing height on ${src}`);
      assert.match(figure, /\salt="[^"]{10,}"/, `${file}: missing descriptive alt on ${src}`);
      assert.match(figure, /<figcaption>[^<]{10,}<\/figcaption>/, `${file}: missing figcaption on ${src}`);
    }
  }
  assert.ok(count >= 3, `expected at least 3 doc-figure screenshots, found ${count}`);
});
