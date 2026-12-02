import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/lib/cart";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { WHATSAPP, formatINR } from "@/lib/gems";
import { GEM_PRICE_NOTE } from "@/lib/services";
import { getLegacyProduct } from "@/lib/legacy-shop";
import { getShopProduct, formatShopPrice } from "@/lib/shop-catalog";
import { galleryIndexForSetting, productGalleryUrls } from "@/lib/product-media";
import { aiStoneSlug } from "@/lib/ai-looks";
import {
  METAL_RATES,
  SETTING_LABELS,
  RING_SIZES,
  metalCost,
  rudrakshaCost,
  RUDRAKSHA_FORMS,
  RUDRAKSHA_STRINGS,
  type MetalKey,
  type SettingKey,
  type RudrakshaFormKey,
  type RudrakshaStringKey,
} from "@/lib/metal-prices";

export const Route = createFileRoute("/product/$id")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const shop = getShopProduct(params.id);
    const legacy = getLegacyProduct(params.id);
    if (!shop && !legacy) throw notFound();
    if (shop) return shop;
    return {
      product: {
        id: legacy!.product.id,
        title: legacy!.product.title,
        image: legacy!.product.image ?? "",
        images: legacy!.product.images,
        url: `/product/${legacy!.product.id}`,
        carats: legacy!.product.carats ?? null,
        price: legacy!.product.priceInr ?? null,
        priceOriginal: legacy!.product.priceOriginalInr ?? null,
        discount: legacy!.product.discountPercent ?? null,
        description: legacy!.product.description,
        shortDescription: legacy!.product.shortDescription,
      },
      category: {
        slug: legacy!.product.categorySlug,
        name: legacy!.category!.name,
        planet: legacy!.category!.planet,
        hindi: legacy!.category!.hindi ?? "",
        color: "#3D2E1A",
        gemColor: "#C9A227",
        products: [],
        navratnaSlug: legacy!.category!.navratnaSlug,
      },
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Product not found — Noor Ratna" }, { name: "robots", content: "noindex" }] };
    const { product, category } = loaderData;
    const title = `${product.title} — Noor Ratna`;
    const desc = product.shortDescription?.slice(0, 160) ?? `${category?.name ?? "Gemstone"} · enquire with Parina Agravval.`;
    const image = product.image;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        ...(image ? [{ property: "og:image", content: image }] : []),
      ],
    };
  },
  notFoundComponent: () => (
    <SiteLayout>
      <div className="py-32 text-center">
        <h1 className="text-3xl text-primary">Listing not found</h1>
        <Button asChild className="mt-6">
          <Link to="/shop">Back to shop</Link>
        </Button>
      </div>
    </SiteLayout>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product, category } = Route.useLoaderData();
  const originals = (product.images?.length ? product.images : [product.image]).filter(Boolean) as string[];
  const navSlug = aiStoneSlug(category.navratnaSlug, category.slug);
  const { urls: gallery, labels: galleryLabels } = useMemo(
    () => productGalleryUrls(product.id, originals, navSlug),
    [product.id, originals, navSlug],
  );
  const isRudraksha = category.slug === "rudraksha";
  const [setting, setSetting] = useState<SettingKey>("loose");
  const [active, setActive] = useState(0);
  useEffect(() => {
    const next = galleryIndexForSetting(isRudraksha ? "loose" : setting, galleryLabels);
    setActive(next);
  }, [setting, galleryLabels, isRudraksha]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const [metal, setMetal] = useState<MetalKey>("gold22");
  const [ringSize, setRingSize] = useState("14");
  const [rForm, setRForm] = useState<RudrakshaFormKey>("bead");
  const [rString, setRString] = useState<RudrakshaStringKey>("thread");
  const addOn = useMemo(
    () => (isRudraksha ? rudrakshaCost(rForm, rString) : metalCost(setting, metal)),
    [isRudraksha, rForm, rString, setting, metal],
  );
  const unitPrice = (product.price ?? 0) + addOn;
  const msg = encodeURIComponent(
    `Namaste Parina, I am interested in: ${product.title}${product.carats ? ` (${product.carats} ct)` : ""}.`,
  );
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-5 py-14 grid md:grid-cols-2 gap-12">
        <div>
          <div className="product-shot-frame aspect-square overflow-hidden">
            {gallery[active] ? (
              <img
                src={gallery[active]}
                alt={product.title}
                className="h-full w-full object-contain p-3"
                decoding="async"
                fetchPriority="high"
              />
            ) : null}
          </div>
          {gallery.length > 0 && (
            <p className="mt-2 text-xs text-muted-foreground">
              {galleryLabels[active] ?? "Photo"} — the first photos are this exact listing. Ring and pendant shots show how a stone like this is worn; faces stay out of frame.
            </p>
          )}
          {gallery.length > 1 && (
            <div className="mt-3 grid grid-cols-4 sm:grid-cols-6 gap-2">
              {gallery.map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`border p-0.5 ${i === active ? "border-gold" : "border-transparent"}`}
                  aria-label={galleryLabels[i] ?? `Show image ${i + 1}`}
                  title={galleryLabels[i]}
                >
                  <img src={src} alt="" loading="lazy" className="aspect-square w-full object-contain bg-[#f4efe8]" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <nav className="mb-4 text-xs uppercase tracking-widest text-muted-foreground flex flex-wrap gap-2">
            <Link to="/shop" className="hover:text-primary">Shop</Link>
            <span>/</span>
            <Link to="/category/$slug" params={{ slug: category.slug }} className="hover:text-primary">{category.name}</Link>
          </nav>
          <p className="eyebrow">{category.planet}</p>
          <h1 className="mt-2 text-3xl md:text-4xl text-primary">{product.title}</h1>
          {product.carats != null && <p className="mt-2 text-muted-foreground">{product.carats} carats</p>}
          <p className="mt-6 text-3xl text-primary">
            {formatShopPrice(unitPrice)}
            {addOn > 0 && <span className="ml-2 text-sm text-muted-foreground">(incl. {formatINR(addOn)} setting)</span>}
            {product.priceOriginal && product.price && product.priceOriginal > product.price ? (
              <span className="ml-3 text-lg text-muted-foreground line-through">{formatShopPrice(product.priceOriginal)}</span>
            ) : null}
          </p>
          {!isRudraksha ? (
            <div className="mt-6 space-y-3 text-sm border-y py-4">
              <p className="eyebrow">Setting</p>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(SETTING_LABELS) as SettingKey[]).map((k) => (
                  <Button key={k} type="button" size="sm" variant={setting === k ? "default" : "outline"} onClick={() => setSetting(k)}>
                    {SETTING_LABELS[k]}
                  </Button>
                ))}
              </div>
              {setting !== "loose" && (
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(METAL_RATES) as MetalKey[]).map((k) => (
                    <Button key={k} type="button" size="sm" variant={metal === k ? "default" : "outline"} onClick={() => setMetal(k)}>
                      {METAL_RATES[k].label}
                    </Button>
                  ))}
                </div>
              )}
              {setting === "ring" && (
                <select className="form-field max-w-xs" value={ringSize} onChange={(e) => setRingSize(e.target.value)}>
                  {RING_SIZES.map((s) => (
                    <option key={s.size} value={s.size}>Size {s.size}</option>
                  ))}
                </select>
              )}
            </div>
          ) : (
            <div className="mt-6 space-y-3 text-sm border-y py-4">
              <p className="eyebrow">Rudraksha form</p>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(RUDRAKSHA_FORMS) as RudrakshaFormKey[]).map((k) => (
                  <Button key={k} type="button" size="sm" variant={rForm === k ? "default" : "outline"} onClick={() => setRForm(k)}>{RUDRAKSHA_FORMS[k].label}</Button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(RUDRAKSHA_STRINGS) as RudrakshaStringKey[]).map((k) => (
                  <Button key={k} type="button" size="sm" variant={rString === k ? "default" : "outline"} onClick={() => setRString(k)}>{RUDRAKSHA_STRINGS[k].label}</Button>
                ))}
              </div>
            </div>
          )}
          <p className="mt-4 text-sm text-muted-foreground">{GEM_PRICE_NOTE}</p>
          {product.shortDescription && (
            <p className="mt-6 text-muted-foreground leading-relaxed">{product.shortDescription}</p>
          )}
          {product.description && product.description !== product.shortDescription && (
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed border-l-2 border-gold/30 pl-4">
              {product.description}
            </p>
          )}
          <div className="mt-6 flex items-center gap-3">
            <label className="text-sm text-muted-foreground">
              Qty
              <input
                type="number"
                min={1}
                max={10}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Math.min(10, Number(e.target.value) || 1)))}
                className="form-field ml-2 w-16 inline-block"
              />
            </label>
            <Button
              type="button"
              onClick={() => {
                const variant = isRudraksha
                  ? { setting: RUDRAKSHA_FORMS[rForm].label, metal: RUDRAKSHA_STRINGS[rString].label, metalCost: addOn }
                  : {
                      setting: SETTING_LABELS[setting],
                      metal: setting === "loose" ? undefined : METAL_RATES[metal].label,
                      ringSize: setting === "ring" ? ringSize : undefined,
                      metalCost: addOn,
                    };
                add(
                  {
                    id: product.id,
                    title: product.title,
                    image: product.image,
                    priceInr: product.price ?? undefined,
                    categorySlug: category.slug,
                  },
                  qty,
                  variant,
                  unitPrice,
                );
                setAdded(true);
              }}
            >
              {added ? "Added to cart" : "Add to cart"}
            </Button>
            <Button asChild variant="outline">
              <Link to="/cart">View cart</Link>
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <Button asChild variant="outline">
              <a href={`${WHATSAPP}?text=${msg}`}>Ask for this stone</a>
            </Button>
            {category.navratnaSlug && (
              <Button asChild variant="outline">
                <Link to="/navratna/$slug" params={{ slug: category.navratnaSlug }}>
                  {category.name} guide & videos
                </Link>
              </Button>
            )}
            <Button asChild variant="ghost">
              <Link to="/shop">All listings</Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}