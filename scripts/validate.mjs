import { readFileSync, existsSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const base = (process.env.BASE_PATH || "/").replace(/\/?$/, "/");
const files = readdirSync("dist", { recursive: true }).filter((f) =>
  f.endsWith(".html"),
);
assert.equal(files.length, 13);
for (const name of files) {
  const html = readFileSync("dist/" + name, "utf8");
  for (const [, path] of html.matchAll(
    /(?:href="|src="|url\(["']?|srcset=")(\/[^"')\s#]+)/g,
  )) {
    assert(path.startsWith(base), name + " base " + path);
    assert(
      existsSync("dist/" + path.slice(base.length)),
      name + " missing " + path,
    );
  }
}
console.log("Verified local paths on", files.length, "pages at", base);
