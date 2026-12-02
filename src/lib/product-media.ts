import manifest from "./catalog-media.json";
import { aiLook } from "./ai-looks";

export type ProductMediaRow = {
  styledImage?: string;
  ringSample?: string;
  pendantSample?: string;
  stoneSample?: string;
};

const rows = manifest.products as Record<string, ProductMediaRow>;

export function getProductMedia(productId: string): ProductMediaRow | undefined {
  return rows[productId];
}

/** Navratna slug → public sample paths (ring & pendant illustrations). */
const byNavratna = (manifest as { byNavratna?: Record<string, { ringSample?: string; pendantSample?: string }> })
  .byNavratna;

export function settingSamplesForNavratna(navratnaSlug: string | undefined) {
  if (!navratnaSlug || !byNavratna?.[navratnaSlug]) return {};
  const { ringSample, pendantSample } = byNavratna[navratnaSlug];
  return { ringSample, pendantSample };
}

/** Listing photo is the real catalogue shot for that exact stone. */
export function styledProductImage(productId: string, fallback?: string, _stoneSlug?: string) {
  return fallback || getProductMedia(productId)?.styledImage;
}

export function productGalleryUrls(
  productId: string,
  originals: string[],
  navratnaSlug?: string,
): { urls: string[]; labels: string[] } {
  const urls: string[] = [];
  const labels: string[] = [];
  const seen = new Set<string>();
  for (const src of originals) {
    if (!src || seen.has(src)) continue;
    seen.add(src);
    urls.push(src);
    labels.push(urls.length === 1 ? "This stone" : `Photo ${urls.length}`);
  }
  const look = aiLook(navratnaSlug);
  if (look) {
    const rudraksha = navratnaSlug === "rudraksha";
    urls.push(look.ringFemale, look.ringMale, look.pendantFemale, look.pendantMale);
    labels.push(
      ...(rudraksha
        ? ["Bracelet · woman", "Bracelet · man", "Pendant · woman", "Pendant · man"]
        : ["Ring · woman", "Ring · man", "Pendant · woman", "Pendant · man"]),
    );
  }
  if (!urls.length) {
    const media = getProductMedia(productId);
    if (media?.styledImage) {
      urls.push(media.styledImage);
      labels.push("This stone");
    }
  }
  return { urls, labels };
}

export function galleryIndexForSetting(
  setting: "loose" | "ring" | "pendant",
  labels: string[],
): number {
  if (setting === "ring") {
    const i = labels.findIndex((label) => label.startsWith("Ring") || label.startsWith("Bracelet"));
    return i >= 0 ? i : 0;
  }
  if (setting === "pendant") {
    const i = labels.findIndex((label) => label.startsWith("Pendant"));
    return i >= 0 ? i : 0;
  }
  return 0;
}