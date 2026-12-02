import { Link } from "@tanstack/react-router";
import { shopCategories } from "@/lib/shop-catalog";
import { formatShopPrice } from "@/lib/shop-catalog";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/site/SiteLayout";

/** Sparkle-style Navratna shop grid — Noor Ratna branding elsewhere. */
export function ShopHomeShowcase() {
  const gems = shopCategories.filter((c) => c.slug !== "rudraksha");
  const rudra = shopCategories.find((c) => c.slug === "rudraksha");
  return (
    <section className="py-16 mx-auto max-w-7xl px-5 border-t">
      <SectionTitle
        eyebrow="Full catalogue"
        title="Shop every listed stone"
        sub="Same inventory as our heritage gemstone studio — prices shown for Noor Ratna. Navratna detail pages keep Parina's close-up videos."
      />
      <div className="mt-8 grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {gems.map((c) => {
          const img = c.products.find((p) => p.image)?.image;
          const from = Math.min(...c.products.map((p) => p.price ?? Infinity).filter(Number.isFinite));
          return (
            <Link
              key={c.slug}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="group border bg-card p-4 text-center hover:shadow-gem transition-shadow"
            >
              {img && (
                <img src={img} alt="" className="mx-auto h-20 w-20 rounded-full object-cover border border-gold/30 group-hover:border-gold" loading="lazy" />
              )}
              <p className="mt-3 text-sm text-primary font-medium">{c.name}</p>
              <p className="text-xs text-muted-foreground mt-1">{c.planet}</p>
              <p className="text-xs text-gold mt-2">From {formatShopPrice(from)}</p>
            </Link>
          );
        })}
      </div>
      {rudra && (
        <div className="mt-10 border bg-card p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Rudraksha</p>
            <p className="text-lg text-primary">{rudra.products.length} beads listed</p>
          </div>
          <Button asChild><Link to="/category/$slug" params={{ slug: "rudraksha" }}>Browse Rudraksha</Link></Button>
        </div>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild><Link to="/shop">View all products</Link></Button>
        <Button asChild variant="outline"><Link to="/cart">Your cart</Link></Button>
      </div>
    </section>
  );
}