import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "./SiteLayout";
import { rudraksha, rudrakshaFormats, RUDRAKSHA_NOTE, rudrakshaEnquiry } from "@/lib/rudraksha";
import { WHATSAPP } from "@/lib/gems";
import { previewGems } from "@/lib/gem-guidance";

export function RudrakshaCatalogue() {
  const [expanded, setExpanded] = useState(false);
  const first = previewGems(rudraksha);
  return (
    <section className="py-16 sm:py-20 mx-auto max-w-7xl px-5" aria-label="Rudraksha mukhi varieties">
      <SectionTitle
        eyebrow="रुद्राक्ष · All mukhi varieties"
        title="Rudraksha, mukhi by mukhi"
        sub="From a single face to twenty-one — the beads named in devotional tradition, each with the quality it is commonly kept for."
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
        {rudraksha.map((r) => (
          <div key={r.mukhi} className={!expanded && !first.includes(r) ? "hidden sm:block" : "min-w-0"}>
            <article className="rudraksha-card group flex h-full flex-col border bg-card p-5">
              <span className="rudraksha-mukhi-badge font-display text-2xl text-primary" aria-hidden style={{ animationDelay: `${-(r.mukhi % 7) * 0.9}s` }}>{r.mukhi}</span>
              <h3 className="mt-4 text-base text-primary">{r.mukhi} Mukhi Rudraksha</h3>
              <p className="mt-1 text-sm text-gold">{r.deity}</p>
              <p className="mt-3 text-sm text-muted-foreground flex-1">{r.focus}</p>
              <p className="mt-3 text-xs text-muted-foreground">{r.note}</p>
              <a
                className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-[0.15em] text-primary hover:text-gold"
                href={`${WHATSAPP}?text=${encodeURIComponent(rudrakshaEnquiry(r.mukhi))}`}
              >
                Enquire <ArrowRight size={14} />
              </a>
            </article>
          </div>
        ))}
      </div>
      {rudraksha.length > first.length && (
        <div className="mt-6 text-center sm:hidden">
          <Button variant="outline" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
            {expanded ? <>Show fewer <ChevronUp /></> : <>Explore all 21 mukhi varieties <ChevronDown /></>}
          </Button>
        </div>
      )}
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {rudrakshaFormats.map((f) => (
          <div key={f.name} className="border-t pt-5">
            <h3 className="text-base text-primary">{f.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-xs text-muted-foreground border-y py-5">{RUDRAKSHA_NOTE}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button asChild variant="outline"><Link to="/rudraksha">Rudraksha guide <ArrowRight size={16} /></Link></Button>
        <Button asChild variant="ghost"><Link to="/guidance">Mantras &amp; wearing guidance</Link></Button>
      </div>
    </section>
  );
}
