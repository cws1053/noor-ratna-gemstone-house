import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GemCard } from "./SiteLayout";
import { gems, type Gem } from "@/lib/gems";
import { previewGems } from "@/lib/gem-guidance";

export function GemCollection({ items = gems }: { items?: Gem[] }) {
  const [expanded, setExpanded] = useState(false);
  const first = previewGems(items);
  return <div>
    <div className="gem-collection grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6" aria-label="Gemstone collection">
      {items.map((gem) => <div key={gem.slug} className={!expanded && !first.includes(gem) ? "hidden sm:block" : "min-w-0"}><GemCard g={gem} /></div>)}
    </div>
    {items.length > first.length && <div className="mt-6 text-center sm:hidden"><Button variant="outline" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>{expanded ? <>Show fewer <ChevronUp /></> : <>Explore more gemstones <ChevronDown /></>}</Button></div>}
  </div>;
}