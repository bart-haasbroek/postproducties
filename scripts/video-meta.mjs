#!/usr/bin/env node
// Leest speelduur en afmetingen van alle video's en animaties (ffprobe) naar app/data/video-meta.json.
// Wordt gebruikt voor de gestructureerde data (VideoObject) op de detailpagina's.
import { execFileSync } from "node:child_process";
import { readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const meta = {};
for (const dir of ["videos", "animations"]) {
  for (const name of readdirSync(join(root, "public", dir)).filter((f) => f.endsWith(".mp4")).sort()) {
    const out = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration", "-of", "json", join(root, "public", dir, name)]);
    const { streams, format } = JSON.parse(out);
    meta[`/${dir}/${name}`] = { duration: Math.round(+format.duration), width: streams[0].width, height: streams[0].height };
  }
}
writeFileSync(join(root, "app/data/video-meta.json"), JSON.stringify(meta, null, 2) + "\n");
console.log(`${Object.keys(meta).length} video's`);
