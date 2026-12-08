#!/usr/bin/env bash
# Maakt web-versies van de animaties: bron in media-src/animations, uitvoer in public/animations.
# Max 1920x1080, H.264 CRF 18 (visueel vrijwel verliesvrij), faststart.
# Wordt de nieuwe versie niet minstens 15% kleiner, dan wordt het origineel (geremuxt) gebruikt.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
src="$root/media-src/animations"; out="$root/public/animations"
mkdir -p "$out"
for f in "$src"/*.mp4; do
  name="$(basename "$f")"; dest="$out/$name"
  [[ -f "$dest" && "$dest" -nt "$f" ]] && continue
  tmp="$(mktemp -t anim).mp4"
  ffmpeg -v error -y -i "$f" -map 0:v -map '0:a?' \
    -vf "scale='min(1920,iw)':'min(1080,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2:flags=lanczos" \
    -c:v libx264 -preset slow -crf 18 -profile:v high -pix_fmt yuv420p \
    -c:a aac -b:a 128k -movflags +faststart "$tmp"
  if (( $(stat -f%z "$tmp") * 100 < $(stat -f%z "$f") * 85 )); then
    mv "$tmp" "$dest"; echo "✓ herschaald: $name"
  else
    rm "$tmp"; ffmpeg -v error -y -i "$f" -map 0 -c copy -movflags +faststart "$dest"; echo "= origineel: $name"
  fi
done
