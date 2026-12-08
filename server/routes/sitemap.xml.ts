import { detailRoutes } from "../../app/data/media";

const pages = ["/", "/animaties", "/fotos", "/postproducties", "/over-mij", "/privacy", ...detailRoutes];

export default defineEventHandler((event) => {
  const base = useRuntimeConfig(event).public.siteUrl.replace(/\/$/, "");
  const urls = pages
    .map((path) => `  <url><loc>${base}${encodeURI(path)}</loc><priority>${path.split("/").length > 2 ? "0.6" : "1.0"}</priority></url>`)
    .join("\n");
  setHeader(event, "content-type", "application/xml; charset=utf-8");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
});
