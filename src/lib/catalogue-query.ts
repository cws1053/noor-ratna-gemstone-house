import { queryOptions } from "@tanstack/react-query";
import { getCatalogue } from "@/lib/shop.functions";

export const catalogueOptions = queryOptions({
  queryKey: ["catalogue"],
  queryFn: () => getCatalogue(),
});

export type CatalogueSettings = { slug: string; price_paise: number | null; enabled: boolean | null }[];

export function priceForSlug(settings: CatalogueSettings | undefined, slug: string): number | null {
  const row = settings?.find((s) => s.slug === slug);
  if (!row?.price_paise) return null;
  return row.price_paise / 100;
}

export function formatServicePrice(inr: number | null | undefined) {
  if (inr == null || inr <= 0) return "Price on enquiry";
  return `₹${inr.toLocaleString("en-IN")}`;
}

export function minPriceForSlugs(settings: CatalogueSettings | undefined, slugs: string[]) {
  const values = slugs.map((slug) => priceForSlug(settings, slug)).filter((n): n is number => n != null && n > 0);
  return values.length ? Math.min(...values) : null;
}