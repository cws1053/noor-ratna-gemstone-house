#!/usr/bin/env node
/**
 * Copy product catalogue sources from shree-sparkle-engine (GitHub) into data/sparkle/,
 * then rebuild imported-catalog.json and mirror images.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "data", "sparkle");
const branch = "main";
const base = `https://raw.githubusercontent.com/cws1053/shree-sparkle-engine/${branch}`;

const files = [
  { url: `${base}/src/data/catalog.json`, dest: "catalog.json" },
  { url: `${base}/src/lib/category-info.ts`, dest: "category-info.ts" },
];

fs.mkdirSync(outDir, { recursive: true });

for (const { url, dest } of files) {
  const res = await fetch(url, { headers: { "user-agent": "NoorRatna-sync/1.0" } });
  if (!res.ok) {
    console.error(`Failed to fetch ${url}: ${res.status}`);
    process.exit(1);
  }
  const text = await res.text();
  fs.writeFileSync(path.join(outDir, dest), text, "utf8");
  console.log(`Fetched ${dest}`);
}

const steps = [
  ["import:sparkle", ["scripts/import-sparkle-catalog.mjs"]],
  ["import:catalog-images", ["scripts/mirror-catalog-images.mjs"]],
];
for (const [name, args] of steps) {
  const r = spawnSync(process.execPath, args, { cwd: root, stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

console.log("Sparkle catalogue + images synced into Noor Ratna (Navratna videos unchanged).");