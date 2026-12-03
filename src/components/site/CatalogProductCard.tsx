import { Link } from "@tanstack/react-router";
import type { ImportedCatalogItem } from "@/lib/catalog-import";
import { formatCatalogPrice } from "@/lib/legacy-shop";
import { AddToCartButton } from "./AddToCartButton";
export function CatalogProductCard({ product }: { product: ImportedCatalogItem }) {
  const thumb = product.image;
  const price = product.priceInr;
  const original = product.priceOriginalInr;
  return (
    <article className="group flex h-full flex-col overflow-hidden border bg-card hover:shadow-gem transition-shadow">
      <Link to="/product/$id" params={{ id: product.id }} className="product-shot-frame relative block aspect-square overflow-hidden">
        {thumb ? (
          <img
            src={thumb}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="grid h-full place-items-center text-muted-foreground text-sm">Photo on enquiry</div>
        )}
        {product.discountPercent ? (
          <span className="absolute left-2 top-2 z-10 rounded-full bg-gold px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm">
            {product.discountPercent}% off
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="eyebrow">{product.planet ?? product.categoryName}</p>
        <Link to="/product/$id" params={{ id: product.id }} className="mt-1 text-base text-primary line-clamp-2 hover:underline">
          <h3>{product.title}</h3>
        </Link>
        {product.carats != null && <p className="mt-1 text-xs text-muted-foreground">{product.carats} ct</p>}
        <p className="mt-auto pt-3 text-lg text-primary">
          {formatCatalogPrice(price)}
          {original && price && original > price ? (
            <span className="ml-2 text-sm text-muted-foreground line-through">{formatCatalogPrice(original)}</span>
          ) : null}
        </p>
        <AddToCartButton id={product.id} title={product.title} image={product.image} categorySlug={product.categorySlug} priceInr={product.priceInr} />
      </div>
    </article>
  );
}