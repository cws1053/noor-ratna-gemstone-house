#!/usr/bin/env node
/**
 * Import product catalogue from github.com/cws1053/shree-sparkle-engine
 * → src/lib/imported-catalog.json
 *
 * Usage: node scripts/import-sparkle-catalog.mjs [path-to-shree-sparkle-engine]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const vendoredCatalog = path.join(root, "data", "sparkle", "catalog.json");
const vendoredInfo = path.join(root, "data", "sparkle", "category-info.ts");
const cloneRoot = path.resolve(root, "..", "shree-sparkle-engine");
const sparkleRoot = process.argv[2] ?? cloneRoot;

const catalogPath = fs.existsSync(vendoredCatalog)
  ? vendoredCatalog
  : path.join(sparkleRoot, "src", "data", "catalog.json");
const categoryInfoPath = fs.existsSync(vendoredInfo)
  ? vendoredInfo
  : path.join(sparkleRoot, "src", "lib", "category-info.ts");

if (!fs.existsSync(catalogPath)) {
  console.error(`Catalog not found: ${catalogPath}`);
  console.error("Run npm run sync:sparkle or clone shree-sparkle-engine beside this repo.");
  process.exit(1);
}

/** Product photos still live on Hostinger media; shreedevratna.com/wp-content often 404s. */
export const CATALOG_MEDIA_ORIGIN = "https://powderblue-stinkbug-631898.hostingersite.com";
const HOSTINGER = /https?:\/\/(?:powderblue-stinkbug-631898\.hostingersite\.com|shreedevratna\.com)/gi;

function normalizeMediaUrl(url) {
  if (!url || typeof url !== "string") return url;
  return url.replace(HOSTINGER, CATALOG_MEDIA_ORIGIN);
}

/** Noor Ratna list price = legacy shreedevratna price + this amount (INR). */
const PRICE_MARKUP_INR = 3000;
const RUDRAKSHA_MARKUP_INR = 1000;

function markupInr(categorySlug) {
  return categorySlug === "rudraksha" ? RUDRAKSHA_MARKUP_INR : PRICE_MARKUP_INR;
}

const raw = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
const categoryInfoText = fs.existsSync(categoryInfoPath)
  ? fs.readFileSync(categoryInfoPath, "utf8")
  : "";

function categoryIntro(slug) {
  const block = categoryInfoText.match(
    new RegExp(`"${slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}":\\s*\\{([\\s\\S]*?)\\n  \\},`),
  );
  if (!block) return undefined;
  const oneLine = block[1].match(/intro:\s*"([^"]+)"/)?.[1];
  if (oneLine) return oneLine;
  const multi = block[1].match(/intro:\s*\n\s*"([^"]+)"/)?.[1];
  return multi;
}

function decodeHtml(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\s+/g, " ")
    .trim();
}

function sanitize(text) {
  return decodeHtml(text)
    .replace(/Shree\s*Dev\s*Ratna™?/gi, "")
    .replace(/SHREE\s*DEV\s*RATNA/gi, "")
    .replace(/Shreedevratna/gi, "")
    .replace(/Ratna\s*Gems™?/gi, "")
    .replace(/Ratna\s*Gem(s)?/gi, "")
    .replace(/help\.shreedevratna@gmail\.com/gi, "hello@noorratna.com")
    .replace(/support@shreedevratna\.com/gi, "hello@noorratna.com")
    .replace(/admin@ratnagems\.com/gi, "hello@noorratna.com")
    .replace(/\+91\s*70679\s*39337/g, "+91 99678 35669")
    .replace(/\+91\s*96645\s*93780/g, "+91 99678 35669")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function navratnaSlug(categorySlug) {
  if (categorySlug === "rudraksha") return undefined;
  return categorySlug.replace(/-stone$/, "");
}

/** @type {import('../src/lib/catalog-import.js').ImportedCatalogItem[]} */
const catalog = [];

for (const cat of Object.values(raw)) {
  const intro = categoryIntro(cat.slug);
  for (const p of cat.products) {
    catalog.push({
      id: p.id,
      categorySlug: cat.slug,
      navratnaSlug: navratnaSlug(cat.slug),
      categoryName: cat.name,
      planet: cat.planet,
      title: sanitize(p.title),
      carats: p.carats ?? undefined,
      priceInr: typeof p.price === "number" && p.price > 0 ? p.price + markupInr(cat.slug) : undefined,
      priceOriginalInr:
        typeof p.priceOriginal === "number" && p.priceOriginal > 0
          ? p.priceOriginal + markupInr(cat.slug)
          : undefined,
      legacyPriceInr: p.price ?? undefined,
      discountPercent: p.discount ?? undefined,
      shortDescription: p.shortDescription ? sanitize(p.shortDescription) : undefined,
      description: p.description ? sanitize(p.description) : undefined,
      inStock: p.inStock,
      image: normalizeMediaUrl(p.image),
      images: p.images?.map(normalizeMediaUrl),
      url: p.url,
      categoryIntro: intro ? sanitize(intro) : undefined,
    });
  }
}

/** @type {Map<string, import('../src/lib/catalog-import.js').ImportedProduct>} */
const navratnaBySlug = new Map();

for (const item of catalog) {
  if (!item.navratnaSlug) continue;
  let roll = navratnaBySlug.get(item.navratnaSlug);
  if (!roll) {
    roll = {
      slug: item.navratnaSlug,
      sourceTitle: item.categoryName,
      shortDescription: item.categoryIntro ?? item.shortDescription,
      description: item.categoryIntro ?? item.description ?? "",
      categories: ["Navratna", item.planet].filter(Boolean),
      priceFromInr: item.priceInr,
      listings: [],
    };
    navratnaBySlug.set(item.navratnaSlug, roll);
  }
  if (item.categoryIntro && item.categoryIntro.length > roll.description.length) {
    roll.description = item.categoryIntro;
    roll.shortDescription = item.categoryIntro;
  }
  if (item.description && item.description.length > roll.description.length) {
    roll.description = item.description;
  }
  if (item.shortDescription && !roll.shortDescription) roll.shortDescription = item.shortDescription;
  if (item.priceInr !== undefined) {
    roll.priceFromInr =
      roll.priceFromInr === undefined ? item.priceInr : Math.min(roll.priceFromInr, item.priceInr);
  }
  roll.listings.push({
    id: item.id,
    title: item.title,
    carats: item.carats,
    priceInr: item.priceInr,
    priceOriginalInr: item.priceOriginalInr,
    discountPercent: item.discountPercent,
    inStock: item.inStock,
    image: item.image,
    url: item.url,
  });
}

const out = {
  version: 3,
  source: "shreedevratna.com via github.com/cws1053/shree-sparkle-engine",
  catalogPath: path.relative(root, catalogPath).replace(/\\/g, "/"),
  importedAt: new Date().toISOString(),
  priceMarkupInr: { gemstones: PRICE_MARKUP_INR, rudraksha: RUDRAKSHA_MARKUP_INR },
  categories: Object.values(raw).map((c) => ({
    slug: c.slug,
    navratnaSlug: navratnaSlug(c.slug),
    name: c.name,
    planet: c.planet,
    hindi: c.hindi,
    color: c.color,
    gemColor: c.gemColor,
    productCount: c.products.length,
    intro: categoryIntro(c.slug) ? sanitize(categoryIntro(c.slug)) : undefined,
    priceFromInr: Math.min(
      ...c.products.map((p) => p.price).filter((n) => typeof n === "number" && n > 0).map((n) => n + markupInr(c.slug)),
    ),
  })),
  products: [...navratnaBySlug.values()].sort((a, b) => a.slug.localeCompare(b.slug)),
  catalog: catalog.sort((a, b) => a.title.localeCompare(b.title)),
  pages: [],
};

const dest = path.join(root, "src", "lib", "imported-catalog.json");
const isMain =
  process.argv[1] &&
  path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1]);

if (isMain) {
  fs.writeFileSync(dest, `${JSON.stringify(out, null, 2)}\n`, "utf8");
  console.log(
    `Imported ${out.catalog.length} products (${out.products.length} Navratna groups) from shree-sparkle-engine → ${dest}`,
  );
}