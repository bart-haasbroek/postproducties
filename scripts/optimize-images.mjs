#!/usr/bin/env node
// Maakt web-versies van alle afbeeldingen in media-src/images:
//   public/images/<pad>-<breedte>.avif  en  .webp
// in een paar breedtes (voor srcset), en schrijft app/data/images.json met de
// afmetingen en beschikbare breedtes per afbeelding. Bestaande uitvoer die nieuwer
// is dan de bron wordt overgeslagen.
import { readdir, mkdir, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative, extname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "media-src/images");
const outDir = join(root, "public/images");
const manifestPath = join(root, "app/data/images.json");

const MAX_WIDTH = 2048;
const STEPS = [640, 1024, 1600];
const AVIF = { quality: 62, effort: 6, chromaSubsampling: "4:4:4" };
const WEBP = { quality: 82, effort: 6, smartSubsample: true };

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (/\.(jpe?g|png)$/i.test(entry.name)) yield p;
  }
}

const mtime = (p) => stat(p).then((s) => s.mtimeMs, () => 0);

const manifest = {};
let made = 0;

for await (const file of walk(srcDir)) {
  const key = relative(srcDir, file).slice(0, -extname(file).length);
  const meta = await sharp(file).metadata();
  const full = Math.min(meta.width, MAX_WIDTH);
  const widths = [...STEPS.filter((w) => w < full * 0.9), full];
  const srcTime = await mtime(file);

  await mkdir(dirname(join(outDir, key)), { recursive: true });
  for (const w of widths) {
    for (const [format, options] of [["avif", AVIF], ["webp", WEBP]]) {
      const out = join(outDir, `${key}-${w}.${format}`);
      if ((await mtime(out)) > srcTime) continue;
      await sharp(file).rotate().resize({ width: w, withoutEnlargement: true })[format](options).toFile(out);
      made++;
    }
  }

  // Thumbnails van video's/animaties: ook een jpg als deelafbeelding (niet elk platform toont webp).
  if (key.startsWith("thumbs/")) {
    const out = join(outDir, `${key}-og.jpg`);
    if ((await mtime(out)) <= srcTime) {
      await sharp(file).resize({ width: 1200, withoutEnlargement: true }).flatten({ background: "#fff" }).jpeg({ quality: 85, mozjpeg: true }).toFile(out);
      made++;
    }
  }

  manifest[key] = {
    width: full,
    height: Math.round((meta.height * full) / meta.width),
    widths,
  };
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(manifestPath, JSON.stringify(sorted, null, 2) + "\n");
console.log(`${made} bestanden gemaakt, ${Object.keys(manifest).length} afbeeldingen in images.json`);
