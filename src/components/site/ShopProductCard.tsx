import { Link } from "@tanstack/react-router";
import type { ShopCategory, ShopProduct } from "@/lib/shop-catalog";
import { formatShopPrice } from "@/lib/shop-catalog";
import { AddToCartButton } from "./AddToCartButton";
export function ShopProductCard({ product, category }: { product: ShopProduct; category: ShopCategory }) {
  const thumb = product.image;
  return (
    <article className="group flex h-full flex-col overflow-hidden border bg-card hover:shadow-gem transition-shadow">
      <Link to="/product/$id" params={{ id: product.id }} className="product-shot-frame relative aspect-square overflow-hidden block">
        {thumb ? (
          <img src={thumb} alt={product.title} loading="lazy" className="h-full w-full object-contain p-2 group-hover:scale-[1.02] transition-transform duration-500" />
        ) : null}
        {product.discount ? (
          <span className="absolute left-2 top-2 z-10 rounded-full bg-gold px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm">{product.discount}% off</span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="eyebrow">{category.planet}</p>
        <Link to="/product/$id" params={{ id: product.id }} className="mt-1 text-base text-primary line-clamp-2 hover:underline">
          {product.title}
        </Link>
        {product.carats != null && <p className="mt-1 text-xs text-muted-foreground">{product.carats} ct</p>}
        <p className="mt-auto pt-3 text-lg text-primary">
          {formatShopPrice(product.price)}
          {product.priceOriginal && product.price && product.priceOriginal > product.price ? (
            <span className="ml-2 text-sm line-through text-muted-foreground">{formatShopPrice(product.priceOriginal)}</span>
          ) : null}
        </p>
        <AddToCartButton id={product.id} title={product.title} image={product.image} categorySlug={category.slug} priceInr={product.price} />
      </div>
    </article>
  );
}