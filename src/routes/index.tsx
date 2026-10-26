import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Sparkles, Gem as GemIcon, ScrollText } from "lucide-react";
import hero from "@/assets/hero.jpg";
import tarot from "@/assets/tarot.jpg";
import { SiteLayout, SectionTitle, GemCard } from "@/components/site/SiteLayout";
import { gems, WHATSAPP, PHONE } from "@/lib/gems";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Noor Ratna — Certified Navratna Gemstones by Vedic Astrology" },
      { name: "description", content: "Horoscope-matched, energised and lab-certified Navratna gemstones, tarot reading and healing rituals from Noor Ratna." },
      { property: "og:title", content: "Noor Ratna — Gemstones for a Brighter Life" },
      { property: "og:description", content: "Certified Navratna gemstones matched to your horoscope." },
    ],
  }),
  component: Home,
});

const features = [
  { icon: ScrollText, t: "Expert Astrology", d: "Every stone recommended after studying your birth chart." },
  { icon: GemIcon, t: "Finest Origins", d: "Sourced from Ceylon, Burma, Colombia & Basra." },
  { icon: ShieldCheck, t: "Lab Certified", d: "Ask for the certification details of the stone being offered." },
  { icon: Sparkles, t: "Energised", d: "Pran-pratishtha performed with Vedic mantras." },
];

const stats = [["9", "Sacred Navratna"], ["Personal", "Consultations"], ["Tarot", "Reflective guidance"]];

function Home() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 py-9 sm:py-12 md:py-20 grid md:grid-cols-2 gap-7 md:gap-12 items-center">
          <div className="min-w-0">
            <p className="eyebrow">Vedic Astrology · Gemstones</p>
            <h1 className="mt-4 text-3xl sm:text-4xl md:text-6xl leading-tight text-primary">Noor Ratna <span className="block mt-2 text-2xl sm:text-3xl md:text-4xl text-gold-gradient">by Parina Agarwal</span></h1>
            <p className="mt-5 font-serif text-xl text-muted-foreground max-w-lg">Navratna gemstones, traditional guidance and personal tarot readings — selected with care for your journey.</p>
            <div className="mt-6 grid grid-cols-1 min-[360px]:grid-cols-2 sm:flex gap-3">
              <Button asChild className="h-12"><Link to="/navratna">Explore Navratna</Link></Button>
              <Button asChild variant="outline" className="h-12 text-primary"><a href={WHATSAPP}>Consult Now</a></Button>
            </div>
          </div>
          <img src={hero} alt="Noor Ratna Navratna gemstones" width={1600} height={1104} className="w-full aspect-[1600/1104] object-cover shadow-gem" />
        </div>
      </section>

      <section className="py-16 mx-auto max-w-7xl px-5">
        <SectionTitle eyebrow="The Sacred Nine" title="The Navratna Collection" sub="Nine celestial gemstones — each a conduit between a planet's energy and your destiny." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gems.map((g) => <GemCard key={g.slug} g={g} />)}
        </div>
      </section>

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

      <section className="py-20 mx-auto max-w-7xl px-5 grid md:grid-cols-2 gap-12 items-center">
        <img src={tarot} alt="Tarot reading and healing rituals by Parina Agarwal" loading="lazy" width={1024} height={1024} className="w-full shadow-gem" />
        <div>
          <p className="eyebrow">Tarot & Healing</p>
          <h2 className="mt-3 text-3xl md:text-4xl text-primary">Tarot Reading & Healing Rituals</h2>
          <p className="mt-5 font-serif text-lg text-muted-foreground">Personalised tarot readings and healing rituals guided by Parina Agarwal — clarity for your questions, peace for your mind and positive energy for your path.</p>
          <a href={WHATSAPP} className="btn-gold mt-8">Book a Session</a>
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
        <SectionTitle eyebrow="Personal Consultation" title="Find your perfect gemstone" sub="Share your birth details with our Jyotish consultants and receive a horoscope-matched, certified gem." />
        <div className="flex justify-center gap-4 flex-wrap">
          <a href={`tel:+${PHONE}`} className="btn-outline text-primary">Call Now</a>
          <a href={WHATSAPP} className="btn-gold">WhatsApp</a>
        </div>
      </section>
    </SiteLayout>
  );
}
