import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout, SectionTitle } from "@/components/site/SiteLayout";
import { ShopProductCard } from "@/components/site/ShopProductCard";
import { getCategoryInfo } from "@/lib/category-info";
import type { ShopCategory } from "@/lib/shop-catalog";
import { formatShopPrice } from "@/lib/shop-catalog";
import { Button } from "@/components/ui/button";

type SortKey = "featured" | "price-asc" | "price-desc" | "carat-asc" | "carat-desc";

export function CategoryShopView({ category }: { category: ShopCategory }) {
  const info = getCategoryInfo(category.slug);
  const bounds = useMemo(() => {
    const prices = category.products.map((p) => p.price ?? 0).filter((n) => n > 0);
    const carats = category.products.map((p) => p.carats ?? 0).filter((n) => n > 0);
    return {
      priceMax: Math.ceil(Math.max(...prices, 1)),
      caratMax: Math.ceil(Math.max(...carats, 1)),
    };
  }, [category]);

  const [maxPrice, setMaxPrice] = useState(bounds.priceMax);
  const [maxCarat, setMaxCarat] = useState(bounds.caratMax);
  const [sort, setSort] = useState<SortKey>("featured");

  const filtered = useMemo(() => {
    let list = category.products.filter((p) => {
      if (p.price != null && p.price > maxPrice) return false;
      if (p.carats != null && p.carats > maxCarat) return false;
      return true;
    });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
        break;
      case "price-desc":
        list = [...list].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
        break;
      case "carat-asc":
        list = [...list].sort((a, b) => (a.carats ?? 0) - (b.carats ?? 0));
        break;
      case "carat-desc":
        list = [...list].sort((a, b) => (b.carats ?? 0) - (a.carats ?? 0));
        break;
    }
    return list;
  }, [category, maxPrice, maxCarat, sort]);

  const heroImg = category.products.find((p) => p.image)?.image;

  return (
    <SiteLayout>
      <section
        className="relative overflow-hidden border-b py-14"
        style={{ background: `linear-gradient(180deg, ${category.gemColor}18, transparent)` }}
      >
        <div className="mx-auto max-w-7xl px-5 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="eyebrow">{category.planet}</p>
            <h1 className="mt-2 text-4xl text-primary">{category.name}</h1>
            <p className="mt-2 font-serif text-2xl text-muted-foreground">{category.hindi}</p>
            <p className="mt-4 text-muted-foreground max-w-lg">
              {info?.intro ?? `${category.products.length} certified listings — lab-tested and energised per Vedic tradition.`}
            </p>
            {category.navratnaSlug && (
              <Button asChild variant="outline" className="mt-6">
                <Link to="/navratna/$slug" params={{ slug: category.navratnaSlug }}>
                  Navratna guide & videos
                </Link>
              </Button>
            )}
          </div>
          {heroImg && (
            <img src={heroImg} alt="" className="w-full max-w-md mx-auto aspect-square object-cover border shadow-gem" />
          )}
        </div>
      </section>

      {info && (
        <section className="mx-auto max-w-7xl px-5 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div><p className="eyebrow">Origins</p><p className="mt-2 text-muted-foreground">{info.origins.join(", ")}</p></div>
          <div><p className="eyebrow">Carat guide</p><p className="mt-2 text-muted-foreground">{info.caratGuide}</p></div>
          <div><p className="eyebrow">Wear</p><p className="mt-2 text-muted-foreground">{info.wearFinger} · {info.wearDay}</p></div>
          <div><p className="eyebrow">Mantra</p><p className="mt-2 text-muted-foreground" lang="hi">{info.mantra}</p></div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 py-14">
        <SectionTitle
          eyebrow="Catalogue"
          title={`${filtered.length} stones`}
          sub={`From ${formatShopPrice(Math.min(...category.products.map((p) => p.price ?? Infinity).filter(Number.isFinite)))}`}
        />
        <div className="mt-6 flex flex-wrap gap-4 items-end border-b pb-6 text-sm">
          <label>
            Max price {formatShopPrice(maxPrice)}
            <input type="range" min={1000} max={bounds.priceMax} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="block w-40" />
          </label>
          <label>
            Max carat {maxCarat} ct
            <input type="range" min={1} max={bounds.caratMax} step={0.1} value={maxCarat} onChange={(e) => setMaxCarat(Number(e.target.value))} className="block w-40" />
          </label>
          <label>
            Sort
            <select className="form-field mt-1" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price ↑</option>
              <option value="price-desc">Price ↓</option>
              <option value="carat-asc">Carat ↑</option>
              <option value="carat-desc">Carat ↓</option>
            </select>
          </label>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ShopProductCard key={p.id} product={p} category={category} />
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}