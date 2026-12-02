import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";

const BASE_URL = "https://noorratna.com";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        if (!BASE_URL) {
          return new Response("Sitemap domain not configured", {
            status: 503,
            headers: { "Cache-Control": "no-store" },
          });
        }
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));
        // The public gemstone and service detail pages use complete local catalogues.
        const { gems } = await import("@/lib/gems");
        const { services } = await import("@/lib/services");
        if (isSitemapRouteIncluded(router.routesById["/navratna/$slug"])) {
          for (const gem of gems) {
            const location = router.buildLocation({ to: "/navratna/$slug", params: { slug: gem.slug }, search: () => ({}), hash: "" });
            const path = sitemapPathForLocation(router, location, "/navratna/$slug");
            if (path) entries.push({ path });
          }
        }
        if (isSitemapRouteIncluded(router.routesById["/services/$slug"])) {
          for (const service of services) {
            const location = router.buildLocation({ to: "/services/$slug", params: { slug: service.slug }, search: () => ({}), hash: "" });
            const path = sitemapPathForLocation(router, location, "/services/$slug");
            if (path) entries.push({ path });
          }
        }
        const { legacyProductIds } = await import("@/lib/legacy-shop");
        for (const id of legacyProductIds()) {
          const location = router.buildLocation({ to: "/product/$id", params: { id }, search: () => ({}), hash: "" });
          const path = sitemapPathForLocation(router, location, "/product/$id");
          if (path) entries.push({ path });
        }
        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
