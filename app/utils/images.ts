import manifest from "~/data/images.json";

export type ImageFormat = "avif" | "webp";

interface Entry {
  width: number;
  height: number;
  widths: number[];
}

const entries = manifest as Record<string, Entry>;

/**
 * Gegevens over een afbeelding die door `npm run optimize-images` is gemaakt.
 * `key` is het pad in media-src/images zonder extensie, bijv. "thumbs/thumb01-900x500".
 */
export function image(key: string) {
  const entry = entries[key];
  if (!entry) throw new Error(`Afbeelding "${key}" staat niet in images.json. Draai npm run optimize-images.`);
  const url = (width: number, format: ImageFormat) => `/images/${key}-${width}.${format}`;
  return {
    ...entry,
    /** Grootste versie. */
    src: (format: ImageFormat) => url(entry.width, format),
    srcset: (format: ImageFormat) => entry.widths.map((w) => `${url(w, format)} ${w}w`).join(", "),
  };
}
