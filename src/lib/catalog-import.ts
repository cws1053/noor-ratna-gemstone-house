import catalog from "./imported-catalog.json";

/** Strip legacy shop branding; keep Noor Ratna naming intact. */
export function sanitizeImportedText(text: string) {
  return text
    .replace(/Shree\s*Dev\s*Ratna™?/gi, "")
    .replace(/SHREE\s*DEV\s*RATNA/gi, "")
    .replace(/Shreedevratna/gi, "")
    .replace(/Ratna\s*Gems™?/gi, "")
    .replace(/Ratna\s*Gem(s)?/gi, "")
    .replace(/Shop\s+from\s+Ratna\s+Gems/gi, "Enquire with Noor Ratna")
    .replace(/help\.shreedevratna@gmail\.com/gi, "hello@noorratna.com")
    .replace(/support@shreedevratna\.com/gi, "hello@noorratna.com")
    .replace(/admin@ratnagems\.com/gi, "hello@noorratna.com")
    .replace(/\+91\s*70679\s*39337/g, "+91 99678 35669")
    .replace(/\+91\s*96645\s*93780/g, "+91 99678 35669")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export type ImportedListing = {
  id?: string;
  title: string;
  carats?: number;
  priceInr?: number;
  legacyPriceInr?: number;
  priceOriginalInr?: number;
  discountPercent?: number;
  inStock?: boolean;
  image?: string;
  url?: string;
  wpSlug?: string;
  regularPriceInr?: number;
  salePriceInr?: number;
  sku?: string;
  link?: string;
};

export type ImportedProduct = {
  slug: string;
  sourceTitle: string;
  shortDescription?: string;
  description: string;
  benefits?: string[];
  categories?: string[];
  priceFromInr?: number;
  listings?: ImportedListing[];
};

export type ImportedCatalogItem = {
  id: string;
  categorySlug: string;
  navratnaSlug?: string;
  categoryName: string;
  planet?: string;
  title: string;
  carats?: number;
  priceInr?: number;
  legacyPriceInr?: number;
  priceOriginalInr?: number;
  discountPercent?: number;
  shortDescription?: string;
  description?: string;
  inStock?: boolean;
  image?: string;
  images?: string[];
  url?: string;
  categoryIntro?: string;
};

export type ImportedCategory = {
  slug: string;
  navratnaSlug?: string;
  name: string;
  planet: string;
  hindi?: string;
  productCount: number;
  intro?: string;
  priceFromInr?: number;
};

export function importedProduct(slug: string): ImportedProduct | undefined {
  return catalog.products.find((p) => p.slug === slug);
}

export function importedCatalog(): readonly ImportedCatalogItem[] {
  return catalog.catalog ?? [];
}

export function importedCategories(): readonly ImportedCategory[] {
  return catalog.categories ?? [];
}

/** @deprecated Sparkle import has no static pages — kept for route compatibility. */
export function importedPage(_key: string): { body: string } | undefined {
  return undefined;
}

export const SLUG_KEYWORDS: { slug: string; patterns: RegExp[] }[] = [
  { slug: "ruby-manik", patterns: [/\bruby\b/i, /\bmanik\b/i, /माणिक/] },
  { slug: "pearl-moti", patterns: [/\bpearl\b/i, /\bmoti\b/i, /मोती/] },
  { slug: "red-coral-moonga", patterns: [/coral/i, /\bmoonga\b/i, /मूंगा/] },
  { slug: "emerald-panna", patterns: [/emerald/i, /\bpanna\b/i, /पन्ना/] },
  { slug: "yellow-sapphire-pukhraj", patterns: [/yellow\s+sapphire/i, /\bpukhraj\b/i, /पुखराज/] },
  { slug: "diamond-heera", patterns: [/\bdiamond\b/i, /\bheera\b/i, /हीरा/] },
  { slug: "blue-sapphire-neelam", patterns: [/blue\s+sapphire/i, /\bneelam\b/i, /नीलम/] },
  { slug: "hessonite-gomed", patterns: [/hessonite/i, /\bgomed\b/i, /गोमेद/] },
  { slug: "cats-eye-lahsuniya", patterns: [/cat['’]?s?\s*eye/i, /lehsuniya/i, /\blahsuniya\b/i, /लहसुनिया/] },
];

export function matchProductSlug(title: string, categories: string[] = []) {
  const haystack = `${title} ${categories.join(" ")}`;
  for (const entry of SLUG_KEYWORDS) {
    if (entry.patterns.some((p) => p.test(haystack))) return entry.slug;
  }
  return undefined;
}