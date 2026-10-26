import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { gems, gemGuides, formatINR } from "@/lib/gems";

export function GemExplorer() {
  const [selected, setSelected] = useState(gems[0]?.slug ?? "");
  const gem = gems.find((g) => g.slug === selected) ?? gems[0];
  if (!gem) return null;
  const guide = gemGuides[gem.slug];
  return <section className="py-16 border-y bg-card/30" aria-label="Gemstone guide">
    <div className="max-w-6xl mx-auto px-5">
      <p className="eyebrow">Discover your gemstone</p><h2 className="text-3xl text-primary mt-3">Nine gems. Nine stories.</h2>
      <div className="flex flex-wrap gap-2 my-7" role="group" aria-label="Choose a gemstone">{gems.map((g) => <Button key={g.slug} variant={selected === g.slug ? "default" : "outline"} onClick={() => setSelected(g.slug)} aria-pressed={selected === g.slug}>{g.local}</Button>)}</div>
      <div key={gem.slug} className="gem-explorer-detail grid md:grid-cols-[240px_1fr] gap-8 items-center">
        <img src={gem.image} alt={gem.name} width={240} height={240} loading="lazy" className="w-48 h-48 md:w-60 md:h-60 mx-auto rounded-full object-cover border border-gold/30" />
        <div><p className="eyebrow">{gem.planet}</p><h3 className="text-2xl mt-2">{gem.name} · {gem.hindi}</h3><p className="text-muted-foreground mt-4">{guide?.identity}</p><p className="text-sm mt-4 text-primary">From {formatINR(gem.price)} · Traditional day: {gem.day}</p><Button asChild variant="outline" className="mt-5"><Link to="/navratna/$slug" params={{ slug: gem.slug }}>Explore {gem.local}</Link></Button></div>
      </div>
    </div>
  </section>;
}