import { expect, test } from "vitest";
import { importedCatalog, matchProductSlug, sanitizeImportedText } from "@/lib/catalog-import";

test("strips legacy shop branding but not Noor Ratna", () => {
  const text = sanitizeImportedText("Shree Dev Ratna™ and Ratna Gems say buy Ruby. Noor Ratna by Parina Agravval guides you.");
  expect(text).not.toMatch(/Shree Dev Ratna|Ratna Gems/i);
  expect(text).toContain("Noor Ratna by Parina Agravval");
});

test("maps WooCommerce titles to Navratna slugs", () => {
  expect(matchProductSlug("Natural Yellow Sapphire (Pukhraj) Stone", ["Precious Gemstones"])).toBe("yellow-sapphire-pukhraj");
  expect(matchProductSlug("African Blue Sapphire Neelam", [])).toBe("blue-sapphire-neelam");
});

test("sparkle catalog has priced Navratna listings", () => {
  const items = importedCatalog().filter((p) => p.navratnaSlug === "ruby-manik" && p.priceInr);
  expect(items.length).toBeGreaterThan(0);
  expect(items[0]!.priceInr).toBeGreaterThan(0);
});

test("catalogue images resolve to mirrored or Hostinger media", () => {
  const ruby = importedCatalog().find((p) => p.navratnaSlug === "ruby-manik" && p.image);
  expect(ruby?.image).toMatch(/^(\/catalog\/|https:\/\/powderblue-stinkbug-631898\.hostingersite\.com\/)/);
});

test("catalog prices include Noor Ratna markup", () => {
  const row = importedCatalog().find((p) => p.legacyPriceInr != null && p.priceInr != null);
  expect(row).toBeDefined();
  expect(row!.priceInr! - row!.legacyPriceInr!).toBeGreaterThanOrEqual(3000);
});