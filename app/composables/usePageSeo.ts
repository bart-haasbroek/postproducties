interface PageSeo {
  /** Volledige paginatitel (komt in het tabblad en in Google). Houd hem onder ~60 tekens. */
  title: string;
  /** Omschrijving voor Google en social media, ~120–160 tekens. */
  description: string;
  /** Deelafbeelding (pad in /public of volledige url). Standaard het logo op blauw. */
  image?: string;
  type?: "website" | "article" | "video.other" | "profile";
}

/** Absolute url op basis van NUXT_PUBLIC_SITE_URL. */
export function useAbsoluteUrl() {
  const { siteUrl } = useRuntimeConfig().public;
  return (path: string) => (/^https?:/.test(path) ? path : `${siteUrl.replace(/\/$/, "")}${encodeURI(path)}`);
}

/** Titel, omschrijving, canonical-url en Open Graph/Twitter-tags voor een pagina. */
export function usePageSeo(seo: PageSeo) {
  const route = useRoute();
  const absolute = useAbsoluteUrl();
  const url = absolute(route.path === "/" ? "/" : route.path.replace(/\/$/, ""));
  const image = absolute(seo.image ?? "/og-image.jpg");

  useHead({ title: seo.title, link: [{ rel: "canonical", href: url }] });
  useSeoMeta({
    description: seo.description,
    ogTitle: seo.title,
    ogDescription: seo.description,
    ogUrl: url,
    ogType: seo.type ?? "website",
    ogImage: image,
    ...(seo.image ? {} : { ogImageWidth: 1200, ogImageHeight: 630, ogImageAlt: "Logo van Postproducties" }),
    twitterCard: "summary_large_image",
  });
}

/** Gestructureerde data (schema.org) als JSON-LD in de <head>. */
export function useJsonLd(data: Record<string, unknown>) {
  useHead({
    script: [{ type: "application/ld+json", innerHTML: JSON.stringify({ "@context": "https://schema.org", ...data }) }],
  });
}
