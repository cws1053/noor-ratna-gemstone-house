import { Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Hash, Layers, ScrollText, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "./SiteLayout";
import { services, REPORT_DISCLAIMER } from "@/lib/services";
import { WHATSAPP } from "@/lib/gems";

const groups = [
  {
    title: "Vedic Kundli & Gemstone Dossier",
    icon: Compass,
    slugs: ["astrology", "gemstone", "lal-kitab"],
    inside: "Your sidereal birth chart with planetary periods and traditional observations, Lal Kitab remedies, and the gemstone that suits you with its wearing ritual.",
  },
  {
    title: "Numerology Reports",
    icon: Hash,
    slugs: ["name-numerology", "mobile-numerology", "complete-numerology"],
    inside: "Birth-day and life-path numbers, Chaldean name values and your mobile number total, with what each figure traditionally indicates.",
  },
  {
    title: "Name-Change Suggestions",
    icon: ScrollText,
    slugs: ["name-change"],
    inside: "Candidate names checked against your birth numbers and Chaldean values before you decide what to sign, print or register.",
  },
  {
    title: "Tarot Reading Report",
    icon: Layers,
    slugs: ["tarot"],
    inside: "The cards you choose yourself, read as a connected story around the one question you bring.",
  },
  {
    title: "Guidance Reports",
    icon: Sparkles,
    slugs: ["career", "marriage", "business", "life"],
    inside: "A focused reading for a single question — work direction, marriage and relationships, business choices or life path.",
  },
];

const steps = [
  { n: "01", t: "Share your details", d: "Name, birth date, time and place, and the question you want answered." },
  { n: "02", t: "Parina prepares the reading", d: "Calculations are checked first, then interpreted — nothing is invented to fill a gap." },
  { n: "03", t: "Your report reaches you", d: "Written up as a formatted Noor Ratna PDF you can keep, print or share." },
];

export function ReportSection() {
  return (
    <section className="border-y bg-secondary/40 py-16 sm:py-20" aria-label="Personal reports">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle
          eyebrow="परीक्षण · Reports prepared for you"
          title="Personal reports by Parina Agravval"
          sub="Astrology, numerology, name correction and tarot — each reading written up for one person: you."
        />
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => {
            const names = g.slugs.map((slug) => services.find((s) => s.slug === slug)?.name).filter(Boolean);
            return (
              <article key={g.title} className="report-card group flex h-full flex-col border bg-card p-6">
                <g.icon size={30} strokeWidth={1.3} className="text-gold" />
                <h3 className="mt-4 text-xl text-primary">{g.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground flex-1">{g.inside}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {names.map((name) => (
                    <li key={name} className="text-xs border border-gold/30 rounded-full px-3 py-1 text-primary">{name}</li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button asChild size="sm" variant="outline">
                    <a href={`${WHATSAPP}?text=${encodeURIComponent(`Namaste Parina, I would like a ${g.title}. Please tell me what details you need, the price and the timing.`)}`}>
                      Enquire <ArrowRight size={14} />
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="ghost"><Link to="/services">All reports</Link></Button>
                </div>
              </article>
            );
          })}
          <article className="report-card flex h-full flex-col justify-center border border-gold/40 bg-card/60 p-6 text-center">
            <p className="eyebrow">Not sure which report?</p>
            <p className="mt-3 text-sm text-muted-foreground">Tell Parina your birth details and the question on your mind. She will suggest the reading that fits, before anything is booked.</p>
            <div className="mt-5 flex justify-center gap-3">
              <Button asChild size="sm"><a href={WHATSAPP}>Ask on WhatsApp</a></Button>
              <Button asChild size="sm" variant="outline"><Link to="/consultation">Consultation form</Link></Button>
            </div>
          </article>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="border-t pt-5">
              <p className="font-display text-3xl text-gold-gradient">{s.n}</p>
              <h3 className="mt-3 text-base text-primary">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted-foreground border-y py-5">
          Each report is prepared personally by Parina Agravval and written up in the Noor Ratna house style. Ask about price and timing before booking — some report prices are still being set. {REPORT_DISCLAIMER}
        </p>
      </div>
    </section>
  );
}
