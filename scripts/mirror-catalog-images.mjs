#!/usr/bin/env node
/**
 * Download catalogue product images into public/catalog/ and point imported-catalog.json at them.
 * Run after: npm run import:sparkle
 *
 * Usage: node scripts/mirror-catalog-images.mjs [--force]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const CATALOG_MEDIA_ORIGIN = "https://powderblue-stinkbug-631898.hostingersite.com";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalogFile = path.join(root, "src", "lib", "imported-catalog.json");
const outRoot = path.join(root, "public", "catalog");
const force = process.argv.includes("--force");

if (!fs.existsSync(catalogFile)) {
  console.error("Missing imported-catalog.json — run npm run import:sparkle first.");
  process.exit(1);
}

const catalog = JSON.parse(fs.readFileSync(catalogFile, "utf8"));

function remotePath(url) {
  if (!url) return undefined;
  try {
    const u = new URL(url);
    const idx = u.pathname.indexOf("/wp-content/uploads/");
    if (idx === -1) return undefined;
    return u.pathname.slice(idx + "/wp-content/uploads/".length);
  } catch {
    return undefined;
  }
}

function fixUrl(url) {
  if (!url) return url;
  if (url.startsWith("/catalog/")) return url;
  const rel = remotePath(url);
  if (!rel) return url;
  if (url.includes("shreedevratna.com")) {
    return `${CATALOG_MEDIA_ORIGIN}/wp-content/uploads/${rel}`;
  }
  return url;
}

const urls = new Set();
for (const item of catalog.catalog) {
  if (item.image) urls.add(fixUrl(item.image));
  for (const u of item.images ?? []) urls.add(fixUrl(u));
}

let downloaded = 0;
let skipped = 0;
let failed = 0;

const urlToLocal = new Map();

for (const url of urls) {
  const rel = remotePath(url);
  if (!rel) continue;
  const dest = path.join(outRoot, rel);
  const localUrl = `/catalog/${rel.replace(/\\/g, "/")}`;
  urlToLocal.set(url, localUrl);
  if (fs.existsSync(dest) && !force) {
    skipped++;
    continue;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  try {
    const res = await fetch(url, { headers: { "user-agent": "NoorRatna-catalog-mirror/1.0" } });
    if (!res.ok) throw new Error(`${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(dest, buf);
    downloaded++;
    if (downloaded % 25 === 0) console.log(`… ${downloaded} images`);
  } catch (e) {
    failed++;
    console.warn(`FAIL ${rel}: ${e.message}`);
  }
}

function mapUrl(url) {
  if (!url) return url;
  const fixed = fixUrl(url);
  return urlToLocal.get(fixed) ?? url;
}

for (const item of catalog.catalog) {
  item.image = mapUrl(item.image);
  item.images = item.images?.map(mapUrl);
}
for (const product of catalog.products) {
  for (const row of product.listings ?? []) {
    if (row.image) row.image = mapUrl(row.image);
  }
}

catalog.mediaMirroredAt = new Date().toISOString();
fs.writeFileSync(catalogFile, `${JSON.stringify(catalog, null, 2)}\n`, "utf8");

console.log(
  `Mirrored catalogue images → public/catalog (${downloaded} downloaded, ${skipped} already present, ${failed} failed).`,
);