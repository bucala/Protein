import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

// Keep the original behavior checks alongside the migrated catalog checks.
import "../.migration-backup/tests/catalog.test.mjs";

const app = new URL("../artifacts/protein-db/", import.meta.url);
const read = path => readFileSync(new URL(path, app), "utf8");
const products = JSON.parse(read("src/products.json"));

test("both catalog pages load the React application", () => {
  for (const page of ["index.html", "protein-db.html"]) {
    assert.match(read(page), /src="[^"]*src\/main\.tsx"/);
  }
});

test("migrated products have unique IDs and shop links", () => {
  assert.equal(products.length, 25);
  assert.equal(new Set(products.map(p => p.id)).size, 25);
  for (const product of products) {
    assert.ok(product.name && product.shops.length);
    for (const shop of product.shops) {
      assert.equal(new URL(shop.url).protocol, "https:");
    }
  }
});

test("migrated catalog retains 23 local product images", () => {
  const photos = readdirSync(new URL("public/assets/products/", app));
  const illustrated = products.filter(p =>
    ["jpg", "png", "webp"].some(ext => photos.includes(`${p.id}.${ext}`))
  );
  assert.equal(illustrated.length, 23);
});
