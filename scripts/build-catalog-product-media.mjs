#!/usr/bin/env node
/**
 * 1) Extract ring & pendant panels from Navratna *-views.jpg → public/catalog/samples/
 * 2) Frame each catalogue stone photo on a silk-style hero background → public/catalog/styled/
 * 3) Write src/lib/catalog-media.json
 *
 * npm run catalog:product-media
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalogFile = path.join(root, "src", "lib", "imported-catalog.json");
const assetsDir = path.join(root, "src", "assets");
const styledDir = path.join(root, "public", "catalog", "styled");
const sampleDir = path.join(root, "public", "catalog", "samples");
const manifestFile = path.join(root, "src", "lib", "catalog-media.json");

const VIEW_FILE = {
  "ruby-manik": "ruby-views.jpg",
  "pearl-moti": "pearl-views.jpg",
  "red-coral-moonga": "coral-views.jpg",
  "emerald-panna": "emerald-views.jpg",
  "yellow-sapphire-pukhraj": "yellow-sapphire-views.jpg",
  "diamond-heera": "diamond-views.jpg",
  "blue-sapphire-neelam": "blue-sapphire-views.jpg",
  "hessonite-gomed": "hessonite-views.jpg",
  "cats-eye-lahsuniya": "cats-eye-views.jpg",
};

function assetPath(rel) {
  return path.join(assetsDir, rel);
}

function publicUrl(rel) {
  return `/catalog/${rel.replace(/\\/g, "/")}`;
}

function diskPathFromUrl(url) {
  if (!url?.startsWith("/catalog/")) return null;
  return path.join(root, "public", url.replace(/^\//, ""));
}

let silkCache;

/** Real silk from the ruby hero, fabric only — shared photoshoot set for every product. */
async function silkBackdrop(size) {
  if (silkCache?.size === size) return silkCache.buf;
  const silkPath = assetPath("ruby.jpg");
  const meta = await sharp(silkPath).metadata();
  const w = meta.width ?? 1024;
  const h = meta.height ?? 1024;
  const band = Math.max(80, Math.floor(h * 0.16));
  const buf = await sharp(silkPath)
    .extract({ left: Math.floor(w * 0.08), top: 0, width: Math.floor(w * 0.84), height: band })
    .resize(size, size, { fit: "cover" })
    .modulate({ brightness: 1.06, saturation: 0.72 })
    .blur(0.6)
    .jpeg({ quality: 92 })
    .toBuffer();
  silkCache = { size, buf };
  return buf;
}

function isStudioBackground(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max === 0 ? 0 : (max - min) / max;
  const lum = (r + g + b) / 3;
  return lum > 168 && sat < 0.22;
}

async function sourceIsDarkStudio(sourcePath) {
  const { data, info } = await sharp(sourcePath)
    .rotate()
    .resize(48, 48, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  let dark = 0;
  let n = 0;
  const sample = (x, y) => {
    const o = (y * width + x) * channels;
    const lum = (data[o] + data[o + 1] + data[o + 2]) / 3;
    n++;
    if (lum < 30) dark++;
  };
  for (let x = 0; x < width; x++) {
    sample(x, 0);
    sample(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    sample(0, y);
    sample(width - 1, y);
  }
  return n > 0 && dark / n > 0.62;
}

/** Cut the stone out of the white/grey catalogue sheet so the whole gem can be reshot large. */
async function isolateSubject(sourcePath) {
  const { data, info } = await sharp(sourcePath).rotate().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const px = Buffer.from(data);
  const bg = new Uint8Array(width * height);
  const queue = [];
  const mark = (x, y) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const i = y * width + x;
    if (bg[i]) return;
    const o = i * channels;
    if (!isStudioBackground(px[o], px[o + 1], px[o + 2])) return;
    bg[i] = 1;
    queue.push(i);
  };
  for (let x = 0; x < width; x++) {
    mark(x, 0);
    mark(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    mark(0, y);
    mark(width - 1, y);
  }
  for (let q = 0; q < queue.length; q++) {
    const i = queue[q];
    const x = i % width;
    const y = (i / width) | 0;
    mark(x + 1, y);
    mark(x - 1, y);
    mark(x, y + 1);
    mark(x, y - 1);
  }
  for (let i = 0; i < width * height; i++) {
    const o = i * channels;
    if (bg[i]) px[o + 3] = 0;
  }
  const keep = largestOpaqueComponent(px, width, height, channels);
  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  let found = false;
  for (let i = 0; i < width * height; i++) {
    const o = i * channels;
    if (!keep[i]) {
      px[o + 3] = 0;
      continue;
    }
    if (px[o + 3] < 16) continue;
    found = true;
    const x = i % width;
    const y = (i / width) | 0;
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  if (!found || maxX - minX < 8 || maxY - minY < 8) {
    return sharp(sourcePath).rotate().png().toBuffer();
  }
  const rowPaper = (y) => {
    let paper = 0;
    let n = 0;
    for (let x = minX; x <= maxX; x++) {
      const o = (y * width + x) * channels;
      if (px[o + 3] < 16) continue;
      n++;
      if (isStudioBackground(px[o], px[o + 1], px[o + 2])) paper++;
    }
    return n > 0 && paper / n > 0.4;
  };
  let shaved = 0;
  while (maxY > minY && shaved < 10 && rowPaper(maxY)) {
    maxY--;
    shaved++;
  }
  const pad = 2;
  minX = Math.max(0, minX - pad);
  minY = Math.max(0, minY - pad);
  maxX = Math.min(width - 1, maxX + pad);
  maxY = Math.min(height - 1, maxY + pad);
  return sharp(px, { raw: { width, height, channels } })
    .extract({ left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 })
    .png()
    .toBuffer();
}

function largestOpaqueComponent(px, width, height, channels) {
  const seen = new Uint8Array(width * height);
  const keep = new Uint8Array(width * height);
  let best = [];
  const stack = [];
  for (let start = 0; start < width * height; start++) {
    if (seen[start] || px[start * channels + 3] < 16) continue;
    stack.length = 0;
    stack.push(start);
    seen[start] = 1;
    const comp = [];
    while (stack.length) {
      const i = stack.pop();
      comp.push(i);
      const x = i % width;
      const y = (i / width) | 0;
      const next = [i + 1, i - 1, i + width, i - width];
      if (x === 0) next[1] = -1;
      if (x === width - 1) next[0] = -1;
      if (y === 0) next[3] = -1;
      if (y === height - 1) next[2] = -1;
      for (const n of next) {
        if (n < 0 || n >= width * height || seen[n]) continue;
        if (px[n * channels + 3] < 16) continue;
        seen[n] = 1;
        stack.push(n);
      }
    }
    if (comp.length > best.length) best = comp;
  }
  for (const i of best) keep[i] = 1;
  return keep;
}

/** One front photoshoot: full isolated stone, large, on silk. */
async function styleProductOnSilk(sourcePath, outPath) {
  const size = 1400;
  if (await sourceIsDarkStudio(sourcePath)) {
    await sharp(sourcePath)
      .rotate()
      .resize(size, size, { fit: "cover", position: "centre" })
      .jpeg({ quality: 90, mozjpeg: true })
      .toFile(outPath);
    return;
  }
  const isolated = await isolateSubject(sourcePath);
  const maxStone = Math.floor(size * 0.72);
  const stone = await sharp(isolated)
    .resize({ width: maxStone, height: maxStone, fit: "inside", withoutEnlargement: false })
    .sharpen({ sigma: 0.35 })
    .png()
    .toBuffer();
  const meta = await sharp(stone).metadata();
  const w = meta.width ?? maxStone;
  const h = meta.height ?? maxStone;
  const left = Math.floor((size - w) / 2);
  const top = Math.floor((size - h) / 2) - Math.floor(size * 0.03);

  const shadowW = Math.max(80, Math.floor(w * 0.72));
  const shadowH = Math.max(28, Math.floor(h * 0.16));
  const shadowSvg = Buffer.from(
    `<svg width="${shadowW}" height="${shadowH}" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50%" cy="50%" rx="46%" ry="38%" fill="rgba(62,42,24,0.28)"/></svg>`,
  );
  const shadow = await sharp(shadowSvg).blur(10).png().toBuffer();
  const shadowMeta = await sharp(shadow).metadata();
  const shadowLeft = Math.floor((size - (shadowMeta.width ?? shadowW)) / 2);
  const shadowTop = top + h - Math.floor((shadowMeta.height ?? shadowH) * 0.45);

  const backdrop = sharp(await silkBackdrop(size));
  await backdrop
    .composite([
      { input: shadow, left: shadowLeft, top: shadowTop },
      { input: stone, left, top },
    ])
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(outPath);
}

async function extractPanels(viewsPath, ringOut, pendantOut) {
  const meta = await sharp(viewsPath).metadata();
  const w = meta.width ?? 1536;
  const h = meta.height ?? 512;
  const panel = Math.floor(w / 3);
  await sharp(viewsPath)
    .extract({ left: panel, top: 0, width: panel, height: h })
    .jpeg({ quality: 90 })
    .toFile(ringOut);
  await sharp(viewsPath)
    .extract({ left: panel * 2, top: 0, width: w - panel * 2, height: h })
    .jpeg({ quality: 90 })
    .toFile(pendantOut);
}

async function main() {
  if (!fs.existsSync(catalogFile)) {
    console.error("Run npm run import:sparkle first.");
    process.exit(1);
  }
  fs.mkdirSync(styledDir, { recursive: true });
  fs.mkdirSync(sampleDir, { recursive: true });

  const catalog = JSON.parse(fs.readFileSync(catalogFile, "utf8"));
  const byNavratna = {};
  const products = {};

  for (const [slug, viewName] of Object.entries(VIEW_FILE)) {
    const viewsPath = assetPath(viewName);
    if (!fs.existsSync(viewsPath)) {
      console.warn(`Skip samples — missing ${viewName}`);
      continue;
    }
    const ringRel = `samples/${slug}-ring.jpg`;
    const pendantRel = `samples/${slug}-pendant.jpg`;
    await extractPanels(viewsPath, path.join(root, "public", "catalog", ringRel), path.join(root, "public", "catalog", pendantRel));
    byNavratna[slug] = {
      ringSample: publicUrl(ringRel),
      pendantSample: publicUrl(pendantRel),
    };
  }

  let styled = 0;
  let skipped = 0;
  for (const item of catalog.catalog ?? []) {
    const row = { ...(products[item.id] ?? {}) };
    const nav = item.navratnaSlug;
    if (nav && byNavratna[nav]) {
      row.ringSample = byNavratna[nav].ringSample;
      row.pendantSample = byNavratna[nav].pendantSample;
    }
    const srcUrl = item.image;
    const srcPath = diskPathFromUrl(srcUrl);
    if (srcPath && fs.existsSync(srcPath)) {
      const outRel = `styled/${item.id}.jpg`;
      const outPath = path.join(root, "public", "catalog", outRel);
      try {
        await styleProductOnSilk(srcPath, outPath);
        row.styledImage = publicUrl(outRel);
        styled++;
      } catch (e) {
        console.warn(`Styled skip ${item.id}:`, e.message);
        skipped++;
      }
    } else {
      skipped++;
    }
    products[item.id] = row;
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    note: "One front-facing studio hero per product (full stone in frame). Ring/pendant panels are illustrative setting samples per Navratna.",
    byNavratna,
    products,
  };
  fs.writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  console.log(`Samples for ${Object.keys(byNavratna).length} Navratna · styled ${styled} products (${skipped} skipped) → ${manifestFile}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});