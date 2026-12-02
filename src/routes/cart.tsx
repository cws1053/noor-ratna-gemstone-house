import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { WHATSAPP } from "@/lib/gems";
import { useCart } from "@/lib/cart";
import { formatCatalogPrice } from "@/lib/legacy-shop";
import { GEM_PRICE_NOTE } from "@/lib/services";

export const Route = createFileRoute("/cart")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Your cart — Noor Ratna" },
      { name: "description", content: "Review selected gemstones and request a quote from Parina Agravval." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, subtotalInr, count, setQty, remove, clear } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const whatsappMsg =
    mounted && items.length > 0
      ? encodeURIComponent(
          `Namaste Parina, I would like a quote for:\n\n${items
            .map((i, idx) => {
            const opts = i.variant
              ? ` [${[i.variant.setting, i.variant.metal, i.variant.ringSize && `Size ${i.variant.ringSize}`].filter(Boolean).join(" · ")}]`
              : "";
            const line = `${idx + 1}. ${i.title}${opts} × ${i.qty}`;
            const price = i.priceInr ? ` — ${formatCatalogPrice(i.priceInr * i.qty)}` : "";
            return line + price;
            })
            .join("\n")}\n\nSubtotal: ${formatCatalogPrice(subtotalInr)}\n\nThank you.`,
        )
      : "";

  return (
    <SiteLayout>
      <section className="mx-auto max-w-5xl px-5 py-14">
        <p className="eyebrow">Your selection</p>
        <h1 className="mt-2 text-3xl md:text-4xl text-primary">Cart</h1>
        {mounted && (
          <p className="mt-2 text-sm text-muted-foreground">
            {count === 0
              ? "No stones selected yet."
              : `${count} item${count === 1 ? "" : "s"} · ${formatCatalogPrice(subtotalInr)}`}
          </p>
        )}

        {!mounted ? null : items.length === 0 ? (
          <div className="mt-12 border bg-card p-12 text-center">
            <p className="text-lg text-primary">Your cart is empty</p>
            <Button asChild className="mt-6">
              <Link to="/shop">Browse catalogue</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_280px]">
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.id} className="grid grid-cols-[88px_1fr_auto] gap-4 border bg-card p-4">
                  {item.image ? (
                    <img src={item.image} alt="" className="h-[88px] w-[88px] object-cover border" loading="lazy" />
                  ) : (
                    <div className="h-[88px] w-[88px] bg-secondary" />
                  )}
                  <div className="min-w-0">
                    <Link to="/product/$id" params={{ id: item.productId }} className="text-primary font-medium hover:underline">
                      {item.title}
                    </Link>
                    <p className="mt-1 text-sm text-muted-foreground">{formatCatalogPrice(item.priceInr)} each</p>
                    <div className="mt-3 flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        aria-label="Decrease quantity"
                        onClick={() => setQty(item.id, item.qty - 1)}
                      >
                        <Minus size={14} />
                      </Button>
                      <span className="w-8 text-center text-sm">{item.qty}</span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        aria-label="Increase quantity"
                        onClick={() => setQty(item.id, item.qty + 1)}
                      >
                        <Plus size={14} />
                      </Button>
                      <Button type="button" variant="ghost" size="icon" aria-label="Remove" onClick={() => remove(item.id)}>
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                  <p className="text-right text-primary font-medium whitespace-nowrap">
                    {formatCatalogPrice((item.priceInr ?? 0) * item.qty)}
                  </p>
                </li>
              ))}
            </ul>
            <aside className="border bg-card p-6 h-fit sticky top-24">
              <p className="text-sm text-muted-foreground">Subtotal</p>
              <p className="text-2xl text-primary mt-1">{formatCatalogPrice(subtotalInr)}</p>
              <p className="mt-3 text-xs text-muted-foreground">{GEM_PRICE_NOTE}</p>
              <Button asChild className="mt-6 w-full">
                <Link to="/checkout">Checkout</Link>
              </Button>
              <Button asChild variant="outline" className="mt-3 w-full">
                <a href={`${WHATSAPP}?text=${whatsappMsg}`}>Request quote on WhatsApp</a>
              </Button>
              <Button type="button" variant="outline" className="mt-3 w-full" onClick={clear}>
                Clear cart
              </Button>
              <Button asChild variant="ghost" className="mt-2 w-full">
                <Link to="/shop">Continue shopping</Link>
              </Button>
            </aside>
          </div>
        )}
      </section>
    </SiteLayout>
  );
}