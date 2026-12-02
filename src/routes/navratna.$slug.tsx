import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { SiteLayout, GemCard } from "@/components/site/SiteLayout";
import { GEM_PRICE_NOTE, REPORT_DISCLAIMER } from "@/lib/services";
import { gems, gemGuides, formatINR, WHATSAPP } from "@/lib/gems";
import { GemGallery } from "@/components/site/GemGallery";
import { Button } from "@/components/ui/button";
import { planetMantras } from "@/lib/gem-guidance";
import { gemProperties } from "@/lib/gem-properties";
import { gemRealPhotos } from "@/lib/gem-photos";
import { importedProduct } from "@/lib/catalog-import";
import { legacyProductsForNavratna } from "@/lib/legacy-shop";
import { CatalogProductCard } from "@/components/site/CatalogProductCard";

export const Route = createFileRoute("/navratna/$slug")({ staticData: { sitemap: true },
  loader: ({ params }) => {
    const gem = gems.find((g) => g.slug === params.slug);
    if (!gem) throw notFound();
    return { gem };
  },
  head: ({ loaderData }) => {
    const g = loaderData?.gem;
    const title = g ? `${g.name} (${g.local}) Stone — Noor Ratna` : "Gemstone not found — Noor Ratna";
    const desc = g ? `${g.name} for ${g.planet}. ${g.tagline}` : "This gemstone could not be found.";
    const image = g && gemRealPhotos[g.slug]?.[0];
    return { meta: [{ property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }, ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : [])] };
  },
  notFoundComponent: () => (
    <SiteLayout><div className="py-32 text-center"><h1 className="text-3xl text-primary">Gemstone not found</h1><Link to="/navratna" className="btn-gold mt-6">View collection</Link></div></SiteLayout>
  ),
  component: GemPage,
});

function GemPage() {
  const { gem: g } = Route.useLoaderData();
  const guide = gemGuides[g.slug];
  const properties = gemProperties[g.slug];
  const mantra = planetMantras[g.slug];
  const legacy = importedProduct(g.slug);
  const listings = legacyProductsForNavratna(g.slug);
  const fromPrice = legacy?.priceFromInr ?? g.price;
  const msg = encodeURIComponent(`Namaste, I'm interested in ${g.name} (${g.local}).`);
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-5 py-14 grid md:grid-cols-2 gap-12">
        <GemGallery key={g.slug} gem={g} priority />
        <div>
          <p className="eyebrow">{g.planet}</p>
          <h1 className="mt-3 text-4xl md:text-5xl text-primary">{g.name}</h1>
          <p className="font-serif text-2xl text-muted-foreground">{g.hindi} · {g.local}</p>
          <p className="mt-5 font-serif text-xl">{legacy?.shortDescription || g.tagline}</p>
          {legacy?.description && <div className="mt-6 space-y-4 text-sm text-muted-foreground leading-relaxed border-l-2 border-gold/40 pl-4"><p>{legacy.description}</p></div>}
          <p className="mt-6 text-2xl">From <span className="font-semibold text-primary">{formatINR(fromPrice)}</span></p>
          {legacy?.listings && legacy.listings.length > 1 && (
            <p className="mt-2 text-xs text-muted-foreground">
              {legacy.listings.length} legacy catalogue listings; exact stone, weight and certification determine final price.
            </p>
          )}
          <p className="mt-5 text-sm text-muted-foreground">{GEM_PRICE_NOTE}</p><p className="mt-3 text-xs text-muted-foreground">{gemRealPhotos[g.slug]?.length ? "Real source-catalogue images; exact availability and stone-specific certification are confirmed on enquiry." : "Illustrative image. Product-specific details and certification are confirmed on enquiry."}</p><p className="mt-6 text-sm text-primary">Traditional associations</p><ul className="mt-3 space-y-2">
            {g.benefits.map((b) => <li key={b} className="flex gap-3"><Check className="text-gold shrink-0" size={20} />{b}</li>)}
          </ul>
          <p className="mt-7 text-sm text-muted-foreground">Traditional wearing customs — confirm your preferred practice and fit with Parina.</p>
          <dl className="mt-3 grid grid-cols-3 border divide-x text-center">
            {[["Day", g.day], ["Finger", g.finger], ["Metal", g.metal]].map(([k, v]) => (
              <div key={k} className="p-2 sm:p-4"><dt className="eyebrow">{k}</dt><dd className="mt-1 text-sm">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild><a href={`${WHATSAPP}?text=${msg}`}>Ask for actual photos & price</a></Button>
            <Button asChild variant="outline"><Link to="/consultation">Discuss personal suitability</Link></Button>
          </div>
        </div>
      </section>
      {properties && <section className="max-w-7xl mx-auto px-5 pb-12"><h2 className="text-2xl text-primary">Understand the stone</h2><dl className="mt-6 grid sm:grid-cols-2 gap-6 border-y py-6"><div><dt className="eyebrow">Gem material</dt><dd className="mt-2">{properties.material}</dd></div><div><dt className="eyebrow">Mohs hardness</dt><dd className="mt-2">{properties.hardness}</dd><p className="mt-2 text-xs text-muted-foreground">Scratch resistance, not a measure of resistance to breaking.</p></div></dl><div className="mt-6 grid md:grid-cols-2 gap-8"><div><h3 className="text-lg text-primary">Colour & appearance</h3><p className="mt-3 text-muted-foreground">{properties.look}</p></div><div><h3 className="text-lg text-primary">Ring or pendant?</h3><p className="mt-3 text-muted-foreground">{properties.jewellery}</p></div></div><p className="text-xs text-muted-foreground mt-5">These describe the gem variety. The actual stone’s identity, condition and treatment are confirmed separately.</p></section>}
      {listings.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 pb-12">
          <h2 className="text-2xl text-primary">Listed {g.name} stones</h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
            Photographs and prices from the heritage catalogue. Close-up videos on this page are separate Parina-approved media.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {listings.map((p) => (
              <CatalogProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
      {guide && <section className="max-w-7xl mx-auto px-5 pb-12">
        <h2 className="text-2xl text-primary mb-6">A closer look at {g.name}</h2>
        <div className="grid md:grid-cols-3 gap-8">{[["About the gemstone", guide.identity], ["Care & keeping", guide.care], ["Before you buy", guide.buying]].map(([title, text]) => <div key={title} className="border-t border-gold/30 pt-5"><h3 className="text-lg text-primary">{title}</h3><p className="mt-3 text-muted-foreground text-sm leading-relaxed">{text}</p></div>)}</div>
        <details className="mt-8 border-y py-5"><summary className="cursor-pointer text-primary">How do I choose the right weight and setting?</summary><p className="mt-4 text-sm text-muted-foreground">Choose a comfortable size for your hand or pendant, within your budget. Ask for the stone’s weight in carats, its dimensions and a separate setting quote. For planetary use, discuss your birth details and preferred wearing tradition with Parina rather than using a universal weight formula.</p></details>
        <details className="border-b py-5"><summary className="cursor-pointer text-primary">What should I send when enquiring?</summary><p className="mt-4 text-sm text-muted-foreground">Tell us your budget, preferred ring or pendant design and whether the stone is for jewellery or planetary practice. Request actual photos or a video, weight, treatment details, available laboratory documentation and final price before deciding.</p></details>
      </section>}
      {mantra && <section className="border-y bg-secondary/30 py-10"><div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-8"><div><p className="eyebrow">Devotional guidance · {g.day}</p><h2 className="text-2xl text-primary mt-3">{g.local} bija mantra</h2><p lang="hi" className="text-2xl leading-relaxed mt-5">{mantra.devanagari}</p><p className="text-primary mt-2 leading-relaxed">{mantra.roman}</p><p className="mt-4 text-sm text-muted-foreground">Reflective intention: {mantra.intention}.</p></div><div><h3 className="text-xl text-primary">A meaningful first wearing</h3><p className="mt-4 text-muted-foreground leading-relaxed">Place the jewellery on a clean cloth, sit quietly and set an intention. Recite at a comfortable pace, then close with gratitude. Use the gemstone’s own care instructions rather than soaking it in ritual mixtures.</p><p className="mt-3 text-sm text-muted-foreground">Common traditional form; pronunciation and rites vary. Discuss formal practice with your teacher or Parina.</p><Button asChild variant="outline" className="mt-5"><Link to="/guidance">Read the full ritual & mantra guide</Link></Button></div></div></section>}
      <p className="mx-auto max-w-7xl px-5 text-sm text-muted-foreground">{REPORT_DISCLAIMER}</p>
      <section className="mx-auto max-w-7xl px-5 py-10">
        <h2 className="text-2xl text-primary text-center mb-8">Other Navratna</h2>
        <div className="gem-collection grid gap-3 sm:gap-6 grid-cols-2 lg:grid-cols-4">
          {gems.filter((x) => x.slug !== g.slug).slice(0, 4).map((x) => <GemCard key={x.slug} g={x} />)}
        </div>
      </section>
    </SiteLayout>
  );
}
