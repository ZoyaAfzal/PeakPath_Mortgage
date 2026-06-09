import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "";

interface SitemapEntry { path: string; changefreq?: string; priority?: string }

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const staticPaths: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/purchase", changefreq: "monthly", priority: "0.9" },
          { path: "/refinance", changefreq: "monthly", priority: "0.9" },
          { path: "/refinance-cashout", changefreq: "monthly", priority: "0.8" },
          { path: "/loan-types", changefreq: "monthly", priority: "0.8" },
          { path: "/calculators", changefreq: "monthly", priority: "0.7" },
          { path: "/blog", changefreq: "weekly", priority: "0.8" },
          { path: "/faq", changefreq: "monthly", priority: "0.6" },
          { path: "/about", changefreq: "yearly", priority: "0.6" },
          { path: "/contact", changefreq: "yearly", priority: "0.7" },
        ];
        const slugs = ["conventional","fha","va","usda","jumbo","fixed-rate","arm","heloc"];
        const blogs = ["fedwatch-update","when-to-refinance","fed-watch","mortgage-types","first-time-buyer-mistakes","colorado-market-2026"];
        const entries: SitemapEntry[] = [
          ...staticPaths,
          ...slugs.map((s) => ({ path: `/loan-types/${s}`, changefreq: "monthly", priority: "0.6" })),
          ...blogs.map((s) => ({ path: `/blog/${s}`, changefreq: "monthly", priority: "0.6" })),
        ];

        const urls = entries.map((e) => `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
