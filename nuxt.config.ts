import tailwindcss from "@tailwindcss/vite";
import { detailRoutes } from "./app/data/media";

// Het domein van de site, voor canonical-urls, de sitemap en deelafbeeldingen.
// Zet NUXT_PUBLIC_SITE_URL bij het bouwen (bijv. in Netlify/Vercel), anders staat er een placeholder.
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL ?? "https://www.jouwdomein.nl";
if (!process.env.NUXT_PUBLIC_SITE_URL) {
  console.warn(`⚠ NUXT_PUBLIC_SITE_URL is niet gezet; SEO-urls gebruiken ${siteUrl}`);
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2026-12-01",
  devtools: { enabled: true },
  css: ["~/assets/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: { lang: "nl" },
      title: "Postproducties",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#0c6285" },
        { property: "og:site_name", content: "Postproducties" },
        { property: "og:locale", content: "nl_NL" },
      ],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico", sizes: "any" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/site.webmanifest" },
      ],
    },
    pageTransition: { name: "page-fade", mode: "out-in" },
  },

  runtimeConfig: {
    public: {
      // Zet NUXT_PUBLIC_LIGHTGALLERY_LICENSE_KEY voor een (commerciële) v3-licentie.
      lightgalleryLicenseKey: "",
      siteUrl,
    },
  },

  // Alle pagina's zijn statisch: vooraf renderen bij `nuxt generate` / `nuxt build`.
  nitro: {
    prerender: { routes: [...detailRoutes, "/sitemap.xml", "/robots.txt"] },
  },

  routeRules: {
    "/**": { prerender: true },
    "/images/**": { headers: { "cache-control": "public, max-age=604800" } },
    "/videos/**": { headers: { "cache-control": "public, max-age=604800" } },
    "/animations/**": { headers: { "cache-control": "public, max-age=604800" } },
  },
});
