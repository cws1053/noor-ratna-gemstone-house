import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { ImportedCatalogItem } from "./catalog-import";

export type CartVariant = {
  setting?: string | undefined;
  metal?: string | undefined;
  ringSize?: string | undefined;
  metalCost?: number | undefined;
};

export type CartItem = {
  id: string;
  productId: string;
  title: string;
  image?: string | undefined;
  priceInr?: number | undefined;
  categorySlug: string;
  qty: number;
  variant?: CartVariant | undefined;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotalInr: number;
  add: (
    product: Pick<ImportedCatalogItem, "id" | "title" | "image" | "categorySlug"> & { priceInr?: number | undefined },
    qty?: number,
    variant?: CartVariant,
    unitPriceInr?: number,
  ) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "noor_ratna_cart_v1";

function lineId(productId: string, variant?: CartVariant) {
  if (!variant) return productId;
  return `${productId}::${variant.setting ?? ""}|${variant.metal ?? ""}|${variant.ringSize ?? ""}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, hydrated]);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotalInr = items.reduce((s, i) => s + (i.priceInr ?? 0) * i.qty, 0);
    return {
      items,
      count,
      subtotalInr,
      add: (product, qty = 1, variant, unitPriceInr) =>
        setItems((prev) => {
          const id = lineId(product.id, variant);
          const idx = prev.findIndex((i) => i.id === id);
          const priceInr = unitPriceInr ?? product.priceInr;
          if (idx >= 0) {
            const next = [...prev];
            const cur = next[idx]!;
            next[idx] = { ...cur, qty: cur.qty + qty };
            return next;
          }
          return [
            ...prev,
            {
              id,
              productId: product.id,
              title: product.title,
              image: product.image,
              priceInr,
              categorySlug: product.categorySlug,
              qty,
              variant,
            },
          ];
        }),
      remove: (id) => setItems((prev) => prev.filter((i) => i.id !== id)),
      setQty: (id, qty) =>
        setItems((prev) =>
          qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i)),
        ),
      clear: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}