import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "./SiteLayout";
import { rudrakshaFeatured, rudrakshaEnquiry } from "@/lib/rudraksha";
import { WHATSAPP } from "@/lib/gems";
import { rudrakshaRealPhotos } from "@/lib/gem-photos";

export function RudrakshaCatalogue() {
  return (
    <section className="py-16 sm:py-20 mx-auto max-w-7xl px-5" aria-label="Rudraksha mukhi varieties">
      <SectionTitle
        eyebrow="रुद्राक्ष · Rudraksha"
        title="Beads kept for a reason"
        sub="Six of the mukhi varieties Parina is asked for most often — each with the quality it is traditionally kept for."
      />
      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {rudrakshaFeatured.map((r) => (
          <article key={r.mukhi} className="rudraksha-card group flex h-full flex-col border bg-card p-5">
            {rudrakshaRealPhotos[r.mukhi] && <img src={rudrakshaRealPhotos[r.mukhi]} alt={`${r.mukhi} Mukhi Rudraksha source photograph`} loading="lazy" width={600} height={600} className="w-full aspect-square object-contain rounded-lg mb-4" />}
            <span className="rudraksha-mukhi-badge font-display text-2xl text-primary" aria-hidden style={{ animationDelay: `${-(r.mukhi % 7) * 0.9}s` }}>{r.mukhi}</span>
            <h3 className="mt-4 text-base text-primary">{r.mukhi} Mukhi Rudraksha</h3>
            <p className="mt-1 text-sm text-gold">{r.deity}</p>
            <p className="mt-3 text-sm text-muted-foreground flex-1">{r.focus}</p>
            <a
              className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-[0.15em] text-primary hover:text-gold"
              href={`${WHATSAPP}?text=${encodeURIComponent(rudrakshaEnquiry(r.mukhi))}`}
            >
              Enquire <ArrowRight size={14} />
            </a>
          </article>
        ))}
      </div>
      <p className="mt-8 text-xs text-muted-foreground border-y py-5">Mukhi means the natural faces marked on a bead. The deities and qualities follow widely circulated devotional traditions and are not claims about any particular bead; photographs, size and price are confirmed for the bead Parina offers you.</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button asChild variant="outline"><Link to="/rudraksha">See all 21 mukhi varieties <ArrowRight size={16} /></Link></Button>
        <Button asChild variant="ghost"><Link to="/guidance">Mantras &amp; wearing guidance</Link></Button>
      </div>
    </section>
  );
}
