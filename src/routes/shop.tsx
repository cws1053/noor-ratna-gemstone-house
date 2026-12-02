import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, SectionTitle } from "@/components/site/SiteLayout";
import { CatalogProductCard } from "@/components/site/CatalogProductCard";
import { legacyCategories, legacyCatalog, formatCatalogPrice } from "@/lib/legacy-shop";
import { GEM_PRICE_NOTE } from "@/lib/services";

export const Route = createFileRoute("/shop")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Shop all gemstones — Noor Ratna" },
      {
        name: "description",
        content: "Browse the full Navratna and Rudraksha catalogue with carat weights, prices and photographs from Noor Ratna by Parina Agravval.",
      },
      { property: "og:title", content: "Shop all gemstones — Noor Ratna" },
      {
        property: "og:description",
        content: "Lab-certified natural gemstones and Rudraksha — browse every listed stone.",
      },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const categories = legacyCategories();
  const total = legacyCatalog().length;
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-5 py-14">
        <SectionTitle
          eyebrow="Full catalogue"
          title="Shop all gemstones"
          sub={`${total} listed stones · nine Navratna planets · Rudraksha · prices and photographs from our heritage catalogue.`}
        />
        <p className="text-sm text-muted-foreground max-w-3xl">{GEM_PRICE_NOTE}</p>
        <p className="mt-3 text-xs text-muted-foreground">
          Navratna detail pages keep Parina&apos;s close-up videos; individual listings below use catalogue photographs.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((c) => (
            <a key={c.slug} href={`#${c.slug}`} className="text-sm border px-3 py-1.5 hover:border-gold">
              {c.name} ({c.productCount})
            </a>
          ))}
        </div>
        <div className="mt-14 space-y-16">
          {categories.map((cat) => {
            const products = legacyCatalog().filter((p) => p.categorySlug === cat.slug);
            return (
              <div key={cat.slug} id={cat.slug} className="scroll-mt-24">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-4">
                  <div>
                    <p className="eyebrow">{cat.planet}</p>
                    <h2 className="text-2xl text-primary">{cat.name}</h2>
                    {cat.intro && <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{cat.intro}</p>}
                  </div>
                  {cat.priceFromInr ? (
                    <p className="text-sm text-primary">From {formatCatalogPrice(cat.priceFromInr)}</p>
                  ) : null}
                  {cat.navratnaSlug && (
                    <Link to="/navratna/$slug" params={{ slug: cat.navratnaSlug }} className="text-sm text-gold underline">
                      Navratna guide
                    </Link>
                  )}
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {products.map((p) => (
                    <CatalogProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}