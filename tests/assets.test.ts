import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

test("all local asset imports resolve", () => {
  for (const file of readdirSync("src", { recursive: true }) as string[]) {
    if (!/\.(tsx?|css)$/.test(file)) continue;
    const content = readFileSync(join("src", file), "utf8");
    for (const match of content.matchAll(/['"]@\/assets\/([^'"]+)['"]/g)) {
      assert.ok(existsSync(join("src", "assets", match[1])), `${file}: missing ${match[1]}`);
    }
  }
});

test("all four walkthroughs have a WebM video and image poster", () => {
  for (const slug of ["solariq", "lablink", "555-management-system", "store"]) {
    const video = readFileSync(`public/walkthroughs/${slug}.webm`);
    const poster = readFileSync(`public/walkthroughs/${slug}.webp`);
    assert.equal(video.subarray(0, 4).toString("hex"), "1a45dfa3");
    assert.equal(poster.subarray(8, 12).toString(), "WEBP");
  }
});

test("CV is a valid PDF asset", () => {
  assert.equal(readFileSync("public/Maida-Kosser.pdf").subarray(0, 5).toString(), "%PDF-");
});
