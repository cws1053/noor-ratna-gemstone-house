import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Layers, Flower2, Check } from "lucide-react";
import { SiteLayout, SectionTitle } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { siteMeta } from "@/lib/site-meta";
import { WHATSAPP } from "@/lib/gems";
import healingBanner from "@/assets/parina-healing-banner.jpg";
import healingAura from "@/assets/parina-healing-aura.jpg";
import tarotAura from "@/assets/parina-tarot-aura.jpg";
import brand from "@/assets/parina-brand-banner.jpg";
import portrait from "@/assets/parina-aura-banner.jpg";

export const Route = createFileRoute("/healing")({
  head: () => siteMeta("Reiki, Tarot & Meditation with Parina", "Personal Reiki healing, tarot card readings and guided meditation sessions with Parina Agravval of Noor Ratna."),
  component: Healing,
});

const ask = (s: string) => `${WHATSAPP}?text=${encodeURIComponent(`Namaste Parina, I would like to enquire about a ${s} session.`)}`;

const sections = [
  {
    id: "reiki", icon: Sparkles, eyebrow: "Energy · Balance · Calm", title: "Reiki Healing", image: healingAura,
    alt: "Parina Agravval offering a Reiki healing session",
    intro: "Reiki is a gentle Japanese energy practice. In a quiet, candle-lit session, Parina uses light touch or hands held just above the body to help you relax and feel more at ease.",
    points: ["Short conversation about what you are carrying", "Calm, guided relaxation lying or seated", "Hands-on or hands-off Reiki through the chakras", "Gentle closing and reflections from Parina"],
    who: "For stress, restlessness, emotional heaviness or simply wanting a peaceful pause.",
  },
  {
    id: "tarot", icon: Layers, eyebrow: "Reflection · Clarity · Possibility", title: "Tarot Card Reading", image: tarotAura,
    alt: "Parina Agravval with a spread of tarot cards",
    intro: "Bring a question about love, career, family or a new chapter. Parina lays out the cards and explains their symbolism, helping you look at your situation from fresh angles.",
    points: ["Share your question in your own words", "You choose the cards from the deck", "Card-by-card interpretation by Parina", "Practical reflections you can take away"],
    who: "For moments of confusion, decision-making or wanting a new perspective.",
  },
  {
    id: "meditation", icon: Flower2, eyebrow: "Breathe · Ground · Restore", title: "Guided Meditation", image: brand,
    alt: "Parina Agravval guiding a meditation",
    intro: "Simple, guided meditation led by Parina — breathwork, chakra visualisation and mantra — so you can build a calming practice that fits into everyday life.",
    points: ["Breathing techniques to settle the mind", "Chakra and light visualisation", "Mantra or silent sitting, as you prefer", "A short routine to continue at home"],
    who: "For beginners and regular meditators, individually or in small groups.",
  },
];

function Healing() {
  return (
    <SiteLayout>
      <section className="personal-service-banner relative overflow-hidden" aria-label="Healing with Parina">
        <img src={healingBanner} alt="Parina Agravval in a healing session" width={1264} height={848} className="personal-service-image" />
        <div className="personal-service-copy max-w-6xl mx-auto px-5"><div>
          <p className="eyebrow">Healing with Parina Agravval</p>
          <h1 className="mt-4 text-3xl md:text-5xl text-primary">Reiki · Tarot · Meditation</h1>
          <p className="mt-5 text-muted-foreground max-w-lg">Three gentle paths to calm, clarity and reconnection — offered personally by Parina, the face of Noor Ratna.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {sections.map((s) => <Button key={s.id} asChild variant="outline" className="rounded-full"><a href={`#${s.id}`}>{s.title}</a></Button>)}
          </div>
        </div></div>
      </section>

      {sections.map((s, i) => (
        <section key={s.id} id={s.id} className={`py-16 md:py-20 scroll-mt-24 ${i % 2 ? "bg-secondary" : ""}`}>
          <div className="mx-auto max-w-6xl px-5 grid md:grid-cols-2 gap-10 items-center">
            <img src={s.image} alt={s.alt} loading="lazy" width={1264} height={848} className={`w-full aspect-[4/3] object-cover rounded-lg shadow-gem ${i % 2 ? "md:order-2" : ""}`} />
            <div className="min-w-0">
              <s.icon className="text-gold" size={32} strokeWidth={1.3} />
              <p className="eyebrow mt-4">{s.eyebrow}</p>
              <h2 className="mt-3 text-3xl md:text-4xl text-primary">{s.title}</h2>
              <p className="mt-5 text-muted-foreground">{s.intro}</p>
              <h3 className="mt-6 text-lg text-primary">What happens in a session</h3>
              <ul className="mt-3 space-y-2">{s.points.map((p) => <li key={p} className="flex gap-3 text-sm text-muted-foreground"><Check size={18} className="text-gold shrink-0" />{p}</li>)}</ul>
              <p className="mt-5 text-sm"><span className="text-primary">Who it is for: </span><span className="text-muted-foreground">{s.who}</span></p>
              <Button asChild className="mt-7"><a href={ask(s.title)}>Book {s.title}</a></Button>
            </div>
          </div>
        </section>
      ))}

      <section className="py-16 border-y bg-card/40">
        <div className="mx-auto max-w-6xl px-5 grid md:grid-cols-[1fr_2fr] gap-10 items-center">
          <img src={portrait} alt="Parina Agravval" loading="lazy" width={1264} height={848} className="w-full aspect-square object-cover rounded-full border border-gold/40 shadow-gem max-w-xs mx-auto" />
          <div>
            <SectionTitle eyebrow="Your guide" title="A personal session with Parina" sub="Every session is one-to-one and unhurried. Share what you need on WhatsApp and Parina will suggest the session, timing and format — in person or online." />
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Button asChild><a href={ask("healing")}>Talk to Parina</a></Button>
              <Button asChild variant="outline"><Link to="/about">Meet Parina</Link></Button>
            </div>
          </div>
        </div>
      </section>

      <p className="max-w-3xl mx-auto px-5 py-8 text-xs text-center text-muted-foreground">Reiki, tarot and meditation are complementary wellbeing and reflective practices. They do not replace medical, psychological, legal or financial advice, and no specific outcome is guaranteed.</p>
    </SiteLayout>
  );
}
