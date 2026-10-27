import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Gem } from "lucide-react";
import { SiteLayout, GemCard } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { gems, WHATSAPP } from "@/lib/gems";
import { GEM_PRICE_NOTE } from "@/lib/services";
import { getCatalogue } from "@/lib/shop.functions";
import { siteMeta } from "@/lib/site-meta";
const options = queryOptions({ queryKey: ["catalogue"], queryFn: () => getCatalogue() });
export const Route = createFileRoute("/store")({ staticData: { sitemap: true }, head: () => siteMeta("Gemstone & crystal store", "Explore Noor Ratna gemstones and crystals. Larger-carat and special gemstones are available on request."), loader: ({ context }) => context.queryClient.ensureQueryData(options), component: Store });
function Store() {
  const { data } = useSuspenseQuery(options); const [category, setCategory] = useState("gemstone"); const products = data.products.filter((p) => p.category === category);
  return <SiteLayout><section className="max-w-7xl mx-auto px-5 py-14"><p className="eyebrow">Noor Ratna by Parina Agravval</p><h1 className="text-3xl md:text-4xl text-primary mt-4">Gemstones & crystals</h1><div className="flex gap-2 border-b pb-5 mt-8" role="tablist" aria-label="Product categories">{["gemstone", "crystal"].map((c) => <Button role="tab" aria-selected={category === c} key={c} variant={category === c ? "default" : "ghost"} onClick={() => setCategory(c)}>{c === "gemstone" ? "Gemstones" : "Crystals"}</Button>)}</div>
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-8">{category === "gemstone" && gems.filter((g) => !products.some((p) => p.slug === g.slug)).map((g) => <GemCard key={g.slug} g={g}/>)}{products.map((p) => <article className="border bg-card" key={p.id}>{p.image_path ? <img src={`/api/public/product-image?id=${p.id}`} alt={p.name} className="aspect-square w-full object-cover" loading="lazy"/> : <div className="aspect-square bg-secondary grid place-items-center"><Gem className="text-gold" size={48}/></div>}<div className="p-5"><h2 className="text-xl text-primary">{p.name}</h2><p className="text-muted-foreground text-sm mt-3 whitespace-pre-line">{p.description}</p>{p.certification_details && <p className="text-sm mt-3">Certification: {p.certification_details}</p>}<div className="mt-4 space-y-2">{p.product_variants.map((v) => <p key={v.id} className="text-sm">{v.label}{v.carats ? ` · ${v.carats} ct` : ""} · {v.price_paise ? `₹${(v.price_paise / 100).toLocaleString("en-IN")}` : "Price on request"} · {v.inventory > 0 ? "In stock" : "Enquire for availability"}</p>)}</div><Button asChild className="mt-5"><a href={`${WHATSAPP}?text=${encodeURIComponent(`I would like to enquire about ${p.name}.`)}`}>Enquire</a></Button></div></article>)}</div>
  {category === "crystal" && products.length === 0 && <div className="py-16 text-center border-b"><Gem className="mx-auto text-gold" size={40}/><h2 className="text-2xl text-primary mt-5">Crystal collection coming soon</h2><p className="mt-3 text-muted-foreground">Product photographs and prices will be added when available.</p><Button asChild variant="outline" className="mt-5"><Link to="/contact">Enquire about crystals</Link></Button></div>}
  <p className="mt-10 text-sm text-muted-foreground border-y py-5">{GEM_PRICE_NOTE}</p>{category === "gemstone" && <p className="text-xs text-muted-foreground mt-4">Existing gemstone images are illustrative, not photographs of specific available stock. Ask for details and certification for the stone being offered.</p>}
  </section></SiteLayout>;
}