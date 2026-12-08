#!/usr/bin/env node
// Maakt favicons, app-iconen en de deelafbeelding (Open Graph) uit public/logo-mark.svg en public/logo.svg.
// Opnieuw draaien na een logowijziging: npm run make-icons
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = (p) => join(root, "public", p);
const BRAND = "#0c6285";

const inner = (svg) => svg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
const viewBox = (svg) => svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);

const markSvg = await readFile(pub("logo-mark.svg"), "utf8");
const logoSvg = await readFile(pub("logo.svg"), "utf8");

/** Vierkant icoon: blauw vlak (afgerond) met wit camera-icoon. */
function iconSvg({ radius = 0.2, padding = 0.18 } = {}) {
  const [x, y, w, h] = viewBox(markSvg);
  const size = Math.max(w, h) / (1 - 2 * padding);
  const ox = x - (size - w) / 2;
  const oy = y - (size - h) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ox} ${oy} ${size} ${size}">
  <rect x="${ox}" y="${oy}" width="${size}" height="${size}" rx="${size * radius}" fill="${BRAND}"/>
  <g fill="#fff" color="#fff">${inner(markSvg).replaceAll("currentColor", "#fff")}</g>
</svg>`;
}

const png = (svg, size) => sharp(Buffer.from(svg), { density: 600 }).resize(size, size).png().toBuffer();

// ICO met PNG-afbeeldingen erin (ondersteund door alle moderne browsers).
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, e);
    header.writeUInt8(size >= 256 ? 0 : size, e + 1);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((i) => i.data)]);
}

const rounded = iconSvg();
const square = iconSvg({ radius: 0, padding: 0.2 }); // iOS en Android ronden zelf af

await writeFile(pub("favicon.svg"), rounded);
await writeFile(
  pub("favicon.ico"),
  ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(rounded, size) })))),
);
await writeFile(pub("apple-touch-icon.png"), await png(square, 180));
await writeFile(pub("icon-192.png"), await png(square, 192));
await writeFile(pub("icon-512.png"), await png(square, 512));

// Deelafbeelding 1200x630: blauw vlak met wit logo en een regel tekst.
{
  const [x, y, w, h] = viewBox(logoSvg);
  const W = 1200, H = 630, logoW = 760, logoH = (logoW * h) / w;
  const og = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${BRAND}"/>
  <rect y="${H - 16}" width="${W}" height="16" fill="#333"/>
  <svg x="${(W - logoW) / 2}" y="150" width="${logoW}" height="${logoH}" viewBox="${x} ${y} ${w} ${h}" color="#fff">
    ${inner(logoSvg).replaceAll("currentColor", "#fff")}
  </svg>
  <text x="${W / 2}" y="${150 + logoH + 90}" text-anchor="middle" fill="#fff" fill-opacity="0.85"
    font-family="Helvetica, Arial, sans-serif" font-size="38">Video's en animaties met een sterk verhaal</text>
</svg>`;
  await sharp(Buffer.from(og)).jpeg({ quality: 88, mozjpeg: true }).toFile(pub("og-image.jpg"));
}

await writeFile(
  pub("site.webmanifest"),
  JSON.stringify(
    {
      name: "Postproducties",
      short_name: "Postproducties",
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      theme_color: BRAND,
      background_color: "#ffffff",
      display: "browser",
    },
    null,
    2,
  ) + "\n",
);

console.log("favicon.svg, favicon.ico, apple-touch-icon.png, icon-192/512.png, og-image.jpg, site.webmanifest");
