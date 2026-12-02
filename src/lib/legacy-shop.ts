import data from "./imported-catalog.json";
import type { ImportedCatalogItem, ImportedCategory } from "./catalog-import";
import { formatINR } from "./gems";

export const CATALOG_PRICE_MARKUP_INR =
  typeof data.priceMarkupInr === "number" ? data.priceMarkupInr : 3000;

export function publicPriceInr(base: number | null | undefined): number | undefined {
  if (base == null || base <= 0) return undefined;
  return base;
}

export function formatCatalogPrice(n: number | null | undefined) {
  if (n == null || n <= 0) return "On request";
  return formatINR(n);
}

export function legacyCategories(): readonly ImportedCategory[] {
  return data.categories ?? [];
}

export function legacyCatalog(): readonly ImportedCatalogItem[] {
  return data.catalog ?? [];
}

export function legacyProductIds(): string[] {
  return legacyCatalog().map((p) => p.id);
}

export function getLegacyProduct(id: string) {
  const product = legacyCatalog().find((p) => p.id === id);
  if (!product) return undefined;
  const category = legacyCategories().find((c) => c.slug === product.categorySlug);
  return { product, category };
}

export function legacyProductsForNavratna(navratnaSlug: string) {
  return legacyCatalog().filter((p) => p.navratnaSlug === navratnaSlug);
}

export function legacyRudrakshaProducts() {
  return legacyCatalog().filter((p) => p.categorySlug === "rudraksha");
}

export function productGalleryImages(product: ImportedCatalogItem): string[] {
  const urls = [product.image, ...(product.images ?? [])].filter(Boolean) as string[];
  return [...new Set(urls)];
}