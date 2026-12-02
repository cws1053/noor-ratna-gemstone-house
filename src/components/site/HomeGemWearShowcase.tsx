import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { gems } from "@/lib/gems";
import { shopCategories } from "@/lib/shop-catalog";
import { GemViewImage } from "@/components/site/GemGallery";
import type { GemView } from "@/lib/gem-views";
import { gemRealPhotos } from "@/lib/gem-photos";
import { SectionTitle } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";

const wearViews: GemView[] = ["Stone", "Ring", "Pendant"];

export function HomeGemWearShowcase() {
  const [slug, setSlug] = useState(gems[0]!.slug);
  const [view, setView] = useState<GemView>("Stone");
  const gem = gems.find((g) => g.slug === slug) ?? gems[0]!;
  const shopCat = shopCategories.find((c) => c.navratnaSlug === gem.slug);
  const shiny = gemRealPhotos[gem.slug]?.[0] ?? gem.image;

  return (
    <section className="py-16 mx-auto max-w-7xl px-5 border-b" aria-label="How to wear your gemstone">
      <SectionTitle
        eyebrow="Wear it your way"
        title="Loose stone · Ring · Pendant"
        sub="Every Navratna can be worn as a plain certified stone, in gold or silver, or as a pendant. Illustrations show typical settings; Parina confirms the exact stone and metal on enquiry."
      />
      <div className="mt-8 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-10 items-start">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose a gemstone">
          {gems.map((g) => (
            <button
              key={g.slug}
              type="button"
              role="tab"
              aria-selected={slug === g.slug}
              onClick={() => setSlug(g.slug)}
              className={`flex flex-col items-center w-[4.5rem] p-2 border rounded-full transition-colors ${slug === g.slug ? "border-gold bg-card" : "border-transparent hover:border-gold/40"}`}
            >
              <img src={g.image} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover border border-gold/30" loading="lazy" />
              <span className="text-[10px] mt-1 text-primary truncate max-w-full">{g.local}</span>
            </button>
          ))}
        </div>
        <div>
          <div className="flex flex-wrap gap-2 mb-4" role="tablist" aria-label="Setting style">
            {wearViews.map((v) => (
              <Button
                key={v}
                type="button"
                role="tab"
                aria-selected={view === v}
                variant={view === v ? "default" : "outline"}
                size="sm"
                onClick={() => setView(v)}
              >
                {v}
              </Button>
            ))}
          </div>
          <div className="border rounded-lg overflow-hidden bg-card max-w-md">
            {view === "Stone" ? (
              <img
                src={shiny}
                alt={`${gem.name} — natural stone`}
                width={816}
                height={816}
                className="w-full aspect-square object-contain"
                loading="lazy"
              />
            ) : (
              <div className="aspect-square">
                <GemViewImage gem={gem} view={view} />
              </div>
            )}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            {gem.name} ({gem.planet}) — browse{" "}
            {shopCat ? (
              <Link to="/category/$slug" params={{ slug: shopCat.slug }} className="text-primary underline">
                listed {gem.local} stones
              </Link>
            ) : (
              <Link to="/shop" className="text-primary underline">
                shop gemstones
              </Link>
            )}
            , or open the{" "}
            <Link to="/navratna/$slug" params={{ slug: gem.slug }} className="text-primary underline">
              Navratna guide &amp; video
            </Link>
            .
          </p>
          <Button asChild className="mt-4" variant="outline">
            <Link to="/shop">Shop all gemstones</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}