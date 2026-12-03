import imported from "./imported-catalog.json";
import sparkleRaw from "../../data/sparkle/catalog.json";
import type { ImportedCatalogItem } from "./catalog-import";

export type ShopProduct = {
  id: string;
  title: string;
  image: string;
  images?: string[];
  url: string;
  carats: number | null;
  priceOriginal: number | null;
  price: number | null;
  discount: number | null;
  description?: string | null | undefined;
  shortDescription?: string | null | undefined;
  inStock?: boolean | undefined;
  mukhi?: number | null;
};

export type ShopCategory = {
  slug: string;
  name: string;
  planet: string;
  hindi: string;
  color: string;
  gemColor: string;
  products: ShopProduct[];
  navratnaSlug?: string | undefined;
};

function toProduct(row: ImportedCatalogItem): ShopProduct {
  const discount =
    row.priceOriginalInr && row.priceInr && row.priceOriginalInr > row.priceInr
      ? Math.round((1 - row.priceInr / row.priceOriginalInr) * 100)
      : row.discountPercent ?? null;
  const photos = [...new Set([row.image, ...(row.images ?? [])].filter(Boolean))] as string[];
  return {
    id: row.id,
    title: row.title,
    image: photos[0] ?? "",
    images: photos,
    url: `/product/${row.id}`,
    carats: row.carats ?? null,
    priceOriginal: row.priceOriginalInr ?? null,
    price: row.priceInr ?? null,
    discount,
    description: row.description,
    shortDescription: row.shortDescription,
    inStock: row.inStock,
    mukhi: row.id.match(/(\d+)-mukhi/i) ? Number(row.id.match(/(\d+)-mukhi/i)![1]) : null,
  };
}

const catalog = Object.fromEntries(
  imported.categories.map((meta) => {
    const raw = sparkleRaw[meta.slug as keyof typeof sparkleRaw];
    const products = imported.catalog
      .filter((p) => p.categorySlug === meta.slug)
      .map(toProduct);
    const cat: ShopCategory = {
      slug: meta.slug,
      name: meta.name,
      planet: meta.planet,
      hindi: meta.hindi ?? raw?.hindi ?? "",
      color: meta.color ?? raw?.color ?? "#3D2E1A",
      gemColor: meta.gemColor ?? raw?.gemColor ?? "#C9A227",
      products,
      navratnaSlug: meta.navratnaSlug,
    };
    return [meta.slug, cat];
  }),
) as Record<string, ShopCategory>;

export const shopCategories: ShopCategory[] = Object.values(catalog).sort((a, b) =>
  a.name.localeCompare(b.name),
);

export function getShopCategory(slug: string): ShopCategory | undefined {
  return catalog[slug];
}

export function getShopProduct(id: string): { product: ShopProduct; category: ShopCategory } | undefined {
  for (const category of shopCategories) {
    const product = category.products.find((p) => p.id === id);
    if (product) return { product, category };
  }
  return undefined;
}

export function formatShopPrice(n: number | null | undefined): string {
  if (n == null || n <= 0) return "On request";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}