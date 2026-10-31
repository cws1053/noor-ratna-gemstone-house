import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Sparkles, Gem as GemIcon, ScrollText } from "lucide-react";
import portrait from "@/assets/parina-aura-banner.jpg";
import healing from "@/assets/parina-healing-aura.jpg";
import { SiteLayout, SectionTitle } from "@/components/site/SiteLayout";
import { GemCollection } from "@/components/site/GemCollection";
import { RudrakshaSection } from "@/components/site/RudrakshaSection";
import { RudrakshaCatalogue } from "@/components/site/RudrakshaCatalogue";
import { ReportSection } from "@/components/site/ReportSection";
import { gems, WHATSAPP, PHONE } from "@/lib/gems";
import { Button } from "@/components/ui/button";
import tarot from "@/assets/parina-tarot-aura.jpg";
import { GemExplorer } from "@/components/site/GemExplorer";
import { RotatingGems } from "@/components/site/RotatingGems";

export const Route = createFileRoute("/")({ staticData: { sitemap: true },
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Noor Ratna by Parina Agravval — Gemstones, Tarot & Healing" },
      { name: "description", content: "Meet Parina Agravval, the face of Noor Ratna. Explore Navratna gemstones, all rudraksha mukhi varieties, personal reports, tarot and traditional healing sessions." },
      { property: "og:title", content: "Noor Ratna by Parina Agravval" },
      { property: "og:description", content: "Gemstones, rudraksha, personal reports, tarot and traditional healing with Parina Agravval." },
    ],
  }),
  component: Home,
});

const features = [
  { icon: ScrollText, t: "Personal Guidance", d: "Discuss your birth details and questions with Parina Agravval." },
  { icon: GemIcon, t: "Your Choice of Gem", d: "Larger-carat and special gemstones are available on request." },
  { icon: ShieldCheck, t: "Certification Details", d: "Ask for the certification details of the stone being offered." },
  { icon: Sparkles, t: "Tarot & Healing", d: "Book personal tarot readings and traditional healing sessions." },
];

const stats = [["9", "Sacred Navratna"], ["21", "Rudraksha mukhi"], ["Personal", "Reports & consultations"]];

function Home() {
  return (
    <SiteLayout>
      <section className="reference-hero relative overflow-hidden">
        <RotatingGems />
        <div className="reference-hero-content mx-auto max-w-6xl px-5">
          <div className="reference-hero-copy min-w-0">
            <p className="eyebrow inline-flex border border-gold/40 rounded-full px-4 py-2">Gemstones · Rudraksha · Reports · Tarot · Healing</p>
            <h1 className="mt-5 text-foreground">Noor Ratna<br /><span className="font-serif italic text-gold-gradient">Gemstones</span> for a<br />brighter life.</h1>
            <p className="mt-5 text-base text-muted-foreground max-w-lg">Explore the sacred nine gemstones and their traditional planetary associations. Personal guidance, rudraksha, reports, tarot and healing with Parina Agravval.</p>
            <div className="mt-6 grid grid-cols-1 min-[360px]:grid-cols-2 sm:flex gap-3">
              <Button asChild className="h-12 rounded-full"><Link to="/navratna">Explore Navratna</Link></Button>
              <Button asChild variant="outline" className="h-12 rounded-full text-primary"><a href={WHATSAPP}>Consult Now</a></Button>
            </div>
            <Link to="/about" className="reference-hero-byline"><img src={portrait} alt="Parina Agravval" width={48} height={48} /><span><span className="block text-primary text-sm">By Parina Agravval</span><span className="text-muted-foreground text-xs">The face of Noor Ratna</span></span></Link>
          </div>
        </div>
      </section>

      <section className="border-y bg-maroon/40 py-7" aria-label="Explore gemstones by planet">
        <div className="max-w-7xl mx-auto px-5 flex gap-6 overflow-x-auto pb-2">
          {gems.map((g) => <Link key={g.slug} to="/navratna/$slug" params={{ slug: g.slug }} className="group shrink-0 w-24 text-center">
            <img src={g.image} alt="" width={64} height={64} className="h-16 w-16 mx-auto rounded-full object-cover border border-gold/40 group-hover:border-gold transition-colors" />
            <p className="text-xs text-primary mt-3">{g.local}</p>
            <p className="text-xs text-muted-foreground mt-1">{g.planet.split(" · ")[0]}</p>
          </Link>)}
        </div>
      </section>

      <section className="py-16 mx-auto max-w-7xl px-5">
        <SectionTitle eyebrow="नवरत्न · The Sacred Nine" title="The Navratna Collection" sub="Nine celestial gemstones — explore their traditional planetary associations with Noor Ratna by Parina Agravval." />
        <GemCollection />
        <div className="mt-7 flex flex-wrap justify-center gap-3"><Button asChild variant="outline"><Link to="/guidance">Mantras & wearing guidance</Link></Button><Button asChild variant="ghost"><Link to="/consultation">Help me choose a gemstone</Link></Button></div>
      </section>

      <RudrakshaSection />

      <RudrakshaCatalogue />

      <ReportSection />

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle eyebrow="Why Us" title="The Noor Ratna Difference" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.t} className="text-center p-6">
                <f.icon className="mx-auto text-gold" size={36} strokeWidth={1.2} />
                <h3 className="mt-4 text-lg text-primary">{f.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="personal-service-banner relative overflow-hidden" aria-label="Tarot with Parina">
        <img src={tarot} alt="Parina Agravval with a spread of tarot cards" loading="lazy" width={1376} height={768} className="personal-service-image" />
        <div className="personal-service-copy max-w-6xl mx-auto px-5"><div><p className="eyebrow">Reflection · Perspective · Possibility</p><h2 className="mt-4 text-3xl md:text-4xl text-primary">Tarot with Parina</h2><p className="mt-5 text-muted-foreground">Bring your questions about relationships, career or a new chapter. Explore the symbolism of tarot in a personal, reflective conversation with Parina Agravval.</p><Button asChild className="mt-7"><a href={`${WHATSAPP}?text=${encodeURIComponent("I would like to enquire about a tarot session with Parina.")}`}>Enquire about Tarot</a></Button></div></div>
      </section>
      <section className="personal-service-banner relative overflow-hidden" aria-label="Healing with Parina">
        <img src={healing} alt="Parina Agravval during a traditional healing session" loading="lazy" width={1264} height={848} className="personal-service-image" />
        <div className="personal-service-copy max-w-6xl mx-auto px-5"><div><p className="eyebrow">Pause · Reconnect · Restore</p><h2 className="mt-4 text-3xl md:text-4xl text-primary">Healing with Parina</h2><p className="mt-5 text-muted-foreground">A quieter space for personal wellbeing. Enquire about Reiki and traditional healing rituals with Parina, and discuss the session that feels right for you.</p><div className="mt-7 flex flex-wrap gap-3"><Button asChild><Link to="/healing">Explore Reiki, Tarot & Meditation</Link></Button></div></div></div>
      </section>

      <GemExplorer />

      <section className="py-20 border-y bg-card/40">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle eyebrow="The planetary guide" title="Every Planet Has Its Gem" sub="Discover the traditional Navratna associations. Consult Parina before choosing a gemstone for personal guidance." />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-5">
            {gems.map((g) => <Link to="/navratna/$slug" params={{ slug: g.slug }} key={g.slug} className="group text-center py-4">
              <img src={g.image} alt={g.name} width={96} height={96} loading="lazy" className="w-20 h-20 mx-auto rounded-full border border-gold/30 object-cover" />
              <p className="mt-4 text-primary font-display text-sm">{g.planet.split(" · ")[0]}</p><p className="mt-1 text-sm text-muted-foreground">{g.local}</p>
            </Link>)}
          </div>
        </div>
      </section>

      <section className="bg-maroon text-maroon-foreground py-14">
        <div className="mx-auto max-w-5xl px-5 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {stats.map(([n, l]) => (
            <div key={l}><p className="font-display text-4xl text-gold-gradient">{n}</p><p className="mt-2 text-xs tracking-[0.2em] uppercase opacity-80">{l}</p></div>
          ))}
        </div>
      </section>

      <section className="py-20 px-5 text-center">
        <SectionTitle eyebrow="Personal Consultation" title="Find your perfect gemstone" sub="Share your birth details and explore gemstone options with Parina Agravval. Quality, weight, certification and availability determine the final price." />
        <div className="flex justify-center gap-4 flex-wrap">
          <a href={`tel:+${PHONE}`} className="btn-outline text-primary">Call Now</a>
          <a href={WHATSAPP} className="btn-gold">WhatsApp</a>
        </div>
      </section>
    </SiteLayout>
  );
}
