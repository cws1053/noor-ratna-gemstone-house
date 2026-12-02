import { Link } from "@tanstack/react-router";
import { shopCategories, formatShopPrice } from "@/lib/shop-catalog";
import { SectionTitle } from "@/components/site/SiteLayout";
import { ShopProductCard } from "@/components/site/ShopProductCard";
import { RudrakshaCatalogue } from "@/components/site/RudrakshaCatalogue";
import { Button } from "@/components/ui/button";

export function HomeRudrakshaShop() {
  const category = shopCategories.find((c) => c.slug === "rudraksha");
  const featured = category?.products.filter((p) => p.image).slice(0, 4) ?? [];
  const from = category?.products.length
    ? Math.min(...category.products.map((p) => p.price ?? Infinity).filter(Number.isFinite))
    : null;

  return (
  <>
      {category && featured.length > 0 && (
        <section className="py-14 border-b bg-secondary/20" aria-label="Shop Rudraksha listings">
          <div className="mx-auto max-w-7xl px-5">
            <SectionTitle
              eyebrow="Shop · रुद्राक्ष"
              title="Rudraksha from the catalogue"
              sub={`${category.products.length} beads photographed and priced for Noor Ratna${from && Number.isFinite(from) ? ` — from ${formatShopPrice(from)}` : ""}. Mukhi guidance below is traditional; the bead you receive is confirmed with Parina.`}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p) => (
                <ShopProductCard key={p.id} product={p} category={category} />
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <Button asChild>
                <Link to="/category/$slug" params={{ slug: "rudraksha" }}>
                  Browse all Rudraksha
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}
      <RudrakshaCatalogue />
    </>
  );
}