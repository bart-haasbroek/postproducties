import { slugify } from "../utils/slugify";

export interface MediaItem {
  /** Pad naar het videobestand in /public. */
  src: string;
  /** Thumbnail: pad in media-src/images zonder extensie. */
  thumb: string;
  title: string;
  /** Categorieën voor het filter. */
  categories: string[];
  /** Deel van de url van de detailpagina; standaard afgeleid van de titel. */
  slug?: string;
  // Detailpagina. Alles is optioneel: wat leeg blijft, wordt niet getoond.
  // Teksten zijn lijsten met alinea's: ["Eerste alinea.", "Tweede alinea."]
  /** "Over deze video": korte intro, wat is het en voor wie. */
  about?: string[];
  /** "De opdracht": de vraag van de klant, het doel, de doelgroep. */
  assignment?: string[];
  /** "Aanpak": concept, keuzes, uitdagingen. */
  approach?: string[];
  /** "Resultaat": bereik, reacties, waar het vertoond is. */
  result?: string[];
  /** Reactie van de opdrachtgever. */
  quote?: { text: string; author: string };
  /** Wie wat deed, bijv. { role: "Camera", name: "Jan Jansen" }. */
  credits?: { role: string; name: string }[];
  // Kenmerken in de zijkolom.
  client?: string;
  year?: string;
  /** Wat je zelf gedaan hebt, bijv. "Montage, kleurcorrectie". */
  role?: string;
  /** Gebruikte software, bijv. ["Premiere Pro", "After Effects"]. */
  tools?: string[];
}

export type MediaKind = "videos" | "animaties";

export const videos: MediaItem[] = [
  { src: "/videos/1 - Plein10-2022_DEF.mp4", thumb: "thumbs/thumb01-900x500", title: "Plein10 2022", categories: ["Bedrijfsfilm"] },
  { src: "/videos/2 - Landal campagne Waterparken_V10.mp4", thumb: "thumbs/thumb02-900x500", title: "Landal campagne Waterparken", categories: ["Commercial"] },
  { src: "/videos/3 - VCL@SEA_DEF 1m.mp4", thumb: "thumbs/thumb03-900x500", title: "VCL@SEA", categories: ["Event"] },
  { src: "/videos/3.1 - SALTO-Familie video_07.mp4", thumb: "thumbs/thumb3.1-900x500", title: "SALTO familievideo", categories: ["Bedrijfsfilm"] },
  { src: "/videos/3.2 - Salto Interview_def-ENG-nieuw-klein2.mp4", thumb: "thumbs/thumb07-900x500", title: "SALTO interview", categories: ["Bedrijfsfilm"] },
  { src: "/videos/4 -1920x1080-NL- TITANIC - Landal Valentijns campnge_DEF.mp4", thumb: "thumbs/thumb04-900x500", title: "Landal Valentijnscampagne", categories: ["Commercial"] },
  { src: "/videos/5 - BVM - Tompoezenfestival_aftrap_DEF.mp4", thumb: "thumbs/thumb05-900x500", title: "BVM Tompoezenfestival", categories: ["Event"] },
  { src: "/videos/6 - SSR23 - After Movie.mp4", thumb: "thumbs/thumb06-900x500", title: "SSR23 aftermovie", categories: ["Event"] },
  { src: "/videos/8 - His Glory Reveald_DEF-klein2.mp4", thumb: "thumbs/thumb08-900x500", title: "His Glory Revealed", categories: ["Muziekvideo"] },
];

export const animations: MediaItem[] = [
  { src: "/animations/1 - Alutech - Aluminized - logo animatie.mp4", thumb: "thumbs/animation-thumb1-1536x960", title: "Alutech logo-animatie", categories: ["Logo-animatie"] },
  { src: "/animations/2 - Telefoon transfer testklein.mp4", thumb: "thumbs/animation-thumb2-1536x864", title: "Telefoon transfer", categories: ["Motion graphics"] },
  { src: "/animations/3 - 3d Pen.mp4", thumb: "thumbs/animation-thumb3-1536x866", title: "3D pen", categories: ["Motion graphics"] },
  { src: "/animations/4 - Bird-3.mp4", thumb: "thumbs/animation-thumb4-1536x960", title: "Vogel", categories: ["Illustratie"] },
  { src: "/animations/5 - BonBon promo_HD.mp4", thumb: "thumbs/animation-thumb5-1536x960", title: "BonBon promo", categories: ["Promo"] },
  { src: "/animations/6 - Logo animatie dots.mp4", thumb: "thumbs/animation-thumb6-1536x960", title: "Logo-animatie dots", categories: ["Logo-animatie"] },
  { src: "/animations/7 - De Watering_Logo lagen2.mp4", thumb: "thumbs/animation-thumb7-1536x960", title: "De Watering logo", categories: ["Logo-animatie"] },
  { src: "/animations/8 - LUMC logo.mp4", thumb: "thumbs/animation-thumb8-1536x960", title: "LUMC logo", categories: ["Logo-animatie"] },
  { src: "/animations/9 - Match cut - 01.mp4", thumb: "thumbs/animation-thumb9-1536x960", title: "Match cut 1", categories: ["Motion graphics"] },
  { src: "/animations/10 - Match cut - 02.mp4", thumb: "thumbs/animation-thumb10-1536x960", title: "Match cut 2", categories: ["Motion graphics"] },
  { src: "/animations/11 - google balletjes.mp4", thumb: "thumbs/animation-thumb11-1536x960", title: "Google balletjes", categories: ["Motion graphics"] },
];

export const collections: Record<MediaKind, MediaItem[]> = { videos, animaties: animations };

export function slugOf(item: MediaItem): string {
  return item.slug ?? slugify(item.title);
}

/** Overzichtspagina per soort: de video's staan op de homepage. */
export const listPath = (kind: MediaKind) => (kind === "videos" ? "/" : `/${kind}`);

export const detailPath = (kind: MediaKind, item: MediaItem) => `/${kind}/${slugOf(item)}`;

/** Alle detailpagina's, zodat ze bij `nuxt generate` vooraf gerenderd worden. */
export const detailRoutes = (Object.keys(collections) as MediaKind[]).flatMap((kind) =>
  collections[kind].map((item) => detailPath(kind, item)),
);
