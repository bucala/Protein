import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

// Tests the live catalog logic used by App.tsx (Node strips the TypeScript types).
import { filterProducts, fresh, photos } from "../artifacts/protein-db/src/catalog.ts";

const app = new URL("../artifacts/protein-db/", import.meta.url);
const read = path => readFileSync(new URL(path, app), "utf8");
const products = JSON.parse(read("src/products.json"));

const ids = (filters = {}, sort = "") =>
  filterProducts(products, { ...fresh(), ...filters }, sort).map(p => p.id);
const search = value => ids({ search: value });

test("both catalog pages load the React application", () => {
  for (const page of ["index.html", "protein-db.html"]) {
    assert.match(read(page), /src="[^"]*src\/main\.tsx"/);
  }
});

test("default filters show the full catalog", () => {
  assert.deepEqual(ids(), Array.from({ length: 25 }, (_, i) => i + 1));
});

test("search ignores accents, case, whitespace and token order", () => {
  assert.deepEqual(search("  JAHODA  vilgain  "), [1, 2, 4]);
  assert.deepEqual(search("VILGAIN jahôda"), [1, 2, 4]);
  assert.deepEqual(search("   \t "), ids());
  assert.deepEqual(search("promin CFM"), [9]);
  assert.deepEqual(search("voxberg women’s"), [7]);
  assert.deepEqual(search("neexistujuci-produkt-xyz"), []);
});

test("search finds localized types, flavors, weight and lactose status", () => {
  assert.ok(search("cokolada").includes(3));
  assert.deepEqual(search("rastlinny protein"), [8]);
  assert.deepEqual(search("gymbeam izolat 1kg"), [15]);
  assert.deepEqual(search("koliba bez prichute"), [18]);
  assert.deepEqual(search("vilgain bez laktozy"), [3, 4]);
  assert.equal(search("srvatkovy").length, 24);
});

test("search combines with filters", () => {
  assert.deepEqual(ids({ type: "WPI", search: "gymbeam" }), [15, 16]);
  assert.deepEqual(ids({ type: "WPI", flavor: "Čokoláda" }), [2, 13, 15, 20]);
  assert.ok(ids({ flavor: "Orech" }).includes(14), "peanut butter should match the nut filter");
  assert.ok(ids({ origin: "SK" }).length > 0);
  assert.ok(ids({ lactose: "no" }).every(id => products.find(p => p.id === id).lactoseFree));
  assert.deepEqual(ids({ whey: "no" }), ids({ whey: "all" }).filter(id => !products.find(p => p.id === id).wheyBased));
});

test("sorting orders by price, rating, protein and name", () => {
  const field = (sort, key) => filterProducts(products, fresh(), sort).map(p => p[key]);
  const asc = (a, b) => a - b;
  assert.deepEqual(field("pa", "price"), field("pa", "price").toSorted(asc));
  assert.deepEqual(field("pd", "price"), field("pa", "price").toReversed());
  assert.deepEqual(field("r", "rating"), field("r", "rating").toSorted((a, b) => b - a));
  assert.deepEqual(field("pr", "protein"), field("pr", "protein").toSorted((a, b) => b - a));
  assert.deepEqual(field("n", "name"), field("n", "name").toSorted((a, b) => a.localeCompare(b)));
});

test("products have unique IDs and https shop links", () => {
  assert.equal(products.length, 25);
  assert.equal(new Set(products.map(p => p.id)).size, 25);
  for (const product of products) {
    assert.ok(product.name && product.shops.length);
    for (const shop of product.shops) {
      assert.equal(new URL(shop.url).protocol, "https:");
    }
  }
});

test("every configured photo is a local, nonempty JPEG, PNG or WebP", () => {
  const files = readdirSync(new URL("public/assets/products/", app));
  assert.equal(Object.keys(photos).length, 23);
  for (const image of Object.values(photos)) {
    assert.ok(files.includes(image), `missing image: ${image}`);
    const bytes = readFileSync(new URL(`public/assets/products/${image}`, app));
    assert.ok(bytes.length > 1000, `empty or tiny image: ${image}`);
    const valid = image.endsWith(".jpg") ? bytes[0] === 255 && bytes[1] === 216 :
      image.endsWith(".png") ? bytes.subarray(1, 4).toString() === "PNG" :
      bytes.subarray(0, 4).toString() === "RIFF" && bytes.subarray(8, 12).toString() === "WEBP";
    assert.ok(valid, `invalid image format: ${image}`);
  }
});

test("photo provenance matches the configured photos and documents missing ones", () => {
  const sources = JSON.parse(read("public/assets/products/sources.json"));
  assert.equal(sources.length, 25);
  assert.equal(new Set(sources.map(source => source.id)).size, 25);
  for (const source of sources) {
    if (source.file) {
      assert.equal(`assets/products/${photos[source.id]}`, source.file);
      assert.match(source.page, /^https:\/\//);
      assert.match(source.url, /^https:\/\//);
    } else {
      assert.equal(photos[source.id], undefined);
      assert.ok(source.reason);
    }
  }
});
