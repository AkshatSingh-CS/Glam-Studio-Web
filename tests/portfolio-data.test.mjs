import assert from "node:assert/strict";
import { statSync } from "node:fs";
import test from "node:test";
import { categories, work } from "../src/work.ts";

const publicDir = new URL("../public/", import.meta.url);
function assertAsset(path) {
  const file = statSync(new URL(path, publicDir), { throwIfNoEntry: false });
  assert.ok(file?.isFile() && file.size > 0, `Missing or empty public/${path}`);
}

test("gallery entries have unique IDs, valid categories and nonempty alt text", () => {
  assert.equal(categories[0], "All work");
  assert.equal(new Set(categories).size, categories.length);
  const ids = new Set();
  for (const [id, category, alt] of work) {
    assert.ok(Number.isInteger(id) && id > 0, `Invalid photo ID: ${id}`);
    assert.ok(!ids.has(id), `Duplicate photo ID: ${id}`);
    ids.add(id);
    assert.ok(
      Number.isInteger(category) && category > 0 && category < categories.length,
      `Invalid category for photo ${id}: ${category}`,
    );
    assert.ok(typeof alt === "string" && alt.trim(), `Missing alt text: ${id}`);
  }
});

test("every visible filter has at least one photo", () => {
  for (let category = 1; category < categories.length; category++) {
    assert.ok(
      work.some((entry) => entry[1] === category),
      `Empty category: ${categories[category]}`,
    );
  }
});

test("the three hero positions contain bridal portraits", () => {
  const bridal = categories.indexOf("Bridal");
  assert.ok(bridal > 0);
  for (const index of [0, 3, 6]) {
    assert.equal(work[index]?.[1], bridal, `Hero entry ${index} must be bridal`);
  }
});

test("every gallery and about photo has both responsive variants", () => {
  // Photo 2 is referenced directly by the About section in src/main.tsx.
  const ids = new Set([2, ...work.map(([id]) => id)]);
  for (const id of ids) {
    for (const width of [480, 1080]) {
      assertAsset(`photos/${id}-${width}.webp`);
    }
  }
});

test("the favicon, social-preview image and downloadable résumé exist", () => {
  for (const path of ["mark.svg", "share.jpg", "Sushmita_Chaudhary_Professional_Resume.pdf"]) {
    assertAsset(path);
  }
});
