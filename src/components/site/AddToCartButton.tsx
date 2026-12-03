import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { useCart } from "@/lib/cart";

type Props = { id: string; title: string; image?: string | undefined; categorySlug: string; priceInr?: number | null | undefined };

export function AddToCartButton({ id, title, image, categorySlug, priceInr }: Props) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        add({ id, title, image: image ?? "", categorySlug, priceInr: priceInr ?? undefined });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1600);
      }}
      className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 bg-gold px-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
    >
      {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}
