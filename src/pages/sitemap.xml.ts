import type { APIRoute } from "astro";

const pages = ["/", "/about", "/services", "/projects", "/contacts"];

export const GET: APIRoute = ({ site }) => {
  const base = site?.toString() ?? "https://mattone.ua";
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (path) =>
      `<url><loc>${new URL(path, base).toString()}</loc><changefreq>weekly</changefreq><priority>${path === "/" ? "1.0" : "0.8"}</priority></url>`,
  )
  .join("")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
};
