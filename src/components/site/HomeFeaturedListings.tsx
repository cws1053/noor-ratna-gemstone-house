import { Link } from "@tanstack/react-router";
import { SectionTitle } from "@/components/site/SiteLayout";
import { ShopProductCard } from "@/components/site/ShopProductCard";
import { shopCategories } from "@/lib/shop-catalog";
import { Button } from "@/components/ui/button";

/** Hand-picked listings across Navratna — sparkle-style product wall on the home page. */
export function HomeFeaturedListings() {
  const byGem = shopCategories
    .filter((c) => c.slug !== "rudraksha")
    .map((c) => c.products.find((p) => p.image && p.price) ?? c.products[0])
    .filter(Boolean);
  const extra = shopCategories
    .flatMap((c) => c.products)
    .filter((p) => p.image && p.price)
    .sort((a, b) => (b.price ?? 0) - (a.price ?? 0))
    .slice(0, 4);
  const picked = [...new Map([...byGem, ...extra].map((p) => [p!.id, p!])).values()].slice(0, 12);
  if (!picked.length) return null;

  return (
    <section className="py-14 border-b bg-secondary/30" aria-label="Featured gemstone listings">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle
          eyebrow="Listed stones"
          title="Featured from the shop"
          sub="Real catalogue photographs and Noor Ratna prices — loose stone, or set in a ring or pendant on the product page."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {picked.map((product) => {
            const category = shopCategories.find((c) => c.products.some((p) => p.id === product.id));
            if (!category) return null;
            return <ShopProductCard key={product.id} product={product} category={category} />;
          })}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link to="/shop">View full catalogue</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/cart">Open cart</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}