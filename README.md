# Postproducties

Portfolio met foto's, video's en animaties. Gebouwd met Nuxt 4, Tailwind CSS v4 en lightGallery v3.

## Starten

```bash
npm install
npm run dev        # http://localhost:3000
```

Node 22.21+ of 24.11+ is nodig.

## Bouwen

Op Netlify gaat dit vanzelf (`netlify.toml`: Node 22, `npm run generate`, publiceert `dist`, waar de preset `netlify-static` naartoe schrijft;
het domein komt uit Netlify's `URL`). Lokaal of elders: zet het domein, anders gebruiken
canonical-urls, sitemap en deelafbeeldingen een placeholder:

```bash
NUXT_PUBLIC_SITE_URL=https://www.jouwdomein.nl npm run generate   # statische site in .output/public (voor Netlify, Vercel, enz.)
npm run preview    # bekijk de build op http://localhost:4391
```

## Inhoud aanpassen

- Foto's: `app/data/photos.ts` (met `categories` voor het filter)
- Video's en animaties: `app/data/media.ts`: categorieën, en de teksten voor de detailpagina
  (`about`, `assignment`, `approach`, `result`, `quote`, `credits`, `client`, `year`, `role`, `tools`).
  Wat leeg blijft, wordt niet getoond.
- Menu: `app/data/nav.ts`
- Teksten detailpagina's: `app/data/details.ts` (nu VOORBEELDTEKSTEN, vervangen voor livegang)
- Huisstijlkleur: `--color-brand` in `app/assets/main.css`
- Logo: `public/logo.svg` en `public/logo-mark.svg` (bron in `media-src/logo`); na een wijziging
  `npm run make-icons` voor favicons en de deelafbeelding
- Na nieuwe video's of animaties: `npm run video-meta` (speelduur voor Google)

### Afbeeldingen

Originelen staan in `media-src/images` (worden niet gedeployed). Na toevoegen of wijzigen:

```bash
npm run optimize-images   # AVIF + WebP in meerdere breedtes naar public/images, plus app/data/images.json
```

Verwijs in de datafiles naar het pad in `media-src/images` zonder extensie.

### Animaties

Originelen staan in `media-src/animations`. `npm run optimize-animations` (ffmpeg nodig) maakt
web-versies in `public/animations`: max 1080p, H.264 CRF 18, alleen als dat echt kleiner is.
Video's in `public/videos` worden niet bewerkt: die zijn al zuinig geëxporteerd.

## SEO

- Statisch vooraf gegenereerd (SSG): elke pagina is kant-en-klare HTML.
- Per pagina titel, omschrijving, canonical-url en Open Graph/Twitter-tags (`usePageSeo`).
- Gestructureerde data: Organization/WebSite op elke pagina, VideoObject en breadcrumbs op detailpagina's.
- `/sitemap.xml` en `/robots.txt` worden mee gegenereerd.

## lightGallery-licentie

lightGallery is GPLv3 of commercieel. Heb je een v3-licentiesleutel, zet die dan in
`NUXT_PUBLIC_LIGHTGALLERY_LICENSE_KEY`. Zonder sleutel staat er alleen een waarschuwing in de console.
