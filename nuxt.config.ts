import tailwindcss from "@tailwindcss/vite";
import { detailRoutes } from "./app/data/media";

// Het domein van de site, voor canonical-urls, de sitemap en deelafbeeldingen.
// Volgorde: NUXT_PUBLIC_SITE_URL, anders URL (die zet Netlify zelf: het hoofddomein van de site).
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || process.env.URL || "https://www.jouwdomein.nl";
if (!process.env.NUXT_PUBLIC_SITE_URL && !process.env.URL) {
  console.warn(`⚠ NUXT_PUBLIC_SITE_URL is niet gezet; SEO-urls gebruiken ${siteUrl}`);
}

// Umami (cookieloze statistieken, geen cookiebanner nodig). Het script laadt alleen als
// het domein bekend is (Netlify's URL of NUXT_PUBLIC_SITE_URL) en meet alleen op dat
// domein, dus niet op localhost of Netlify-previews. Ander domein later: niets aanpassen.
const umamiWebsiteId = "24888e75-b2b4-45e9-905a-20ae8c4dc7fa";
const siteHost = new URL(siteUrl).host;
const analyticsHosts = [
  siteHost,
  siteHost.startsWith("www.") ? siteHost.slice(4) : `www.${siteHost}`,
  // Ook het vaste Netlify-adres (bijv. marinapost.netlify.app); previews tellen niet mee.
  ...(process.env.SITE_NAME ? [`${process.env.SITE_NAME}.netlify.app`] : []),
];
const analyticsScript = process.env.NUXT_PUBLIC_SITE_URL || process.env.URL
  ? [{ src: "https://cloud.umami.is/script.js", defer: true, "data-website-id": umamiWebsiteId, "data-domains": analyticsHosts.join(",") }]
  : [];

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
      script: analyticsScript,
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
    // De video's staan sinds de herindeling op de homepage.
    "/videos": { redirect: { to: "/", statusCode: 301 } },
  },
});
