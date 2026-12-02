import { Link } from "@tanstack/react-router";
import { Gem, HeartHandshake, ScrollText, ShieldCheck, Sparkles } from "lucide-react";
import portrait from "@/assets/parina-aura-banner.jpg";
import { Button } from "@/components/ui/button";
import { WHATSAPP } from "@/lib/gems";

const helps = [
  {
    icon: HeartHandshake,
    title: "Listen first",
    text: "Share your birth details, situation or question. Parina suggests gemstones, rudraksha or a report only when it genuinely fits.",
  },
  {
    icon: Gem,
    title: "Honest stones",
    text: "Carat, treatment, certificate and setting are confirmed before you decide — loose, ring or pendant.",
  },
  {
    icon: ScrollText,
    title: "Written reports",
    text: "Kundli, numerology, Lal Kitab, tarot and gemstone dossiers — formatted PDFs you can keep.",
  },
  {
    icon: Sparkles,
    title: "Reiki & calm",
    text: "Quiet healing sessions and tarot when you need perspective, not pressure.",
  },
  {
    icon: ShieldCheck,
    title: "One point of contact",
    text: "WhatsApp or call with Parina Agravval — the face of Noor Ratna, start to finish.",
  },
];

export function HomeParinaHelps() {
  return (
    <section className="border-y bg-maroon/30" aria-label="How Parina helps">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-0">
        <img
          src={portrait}
          alt="Parina Agravval"
          width={1264}
          height={848}
          loading="lazy"
          className="w-full h-56 sm:h-72 md:h-full min-h-[16rem] object-cover object-top"
        />
        <div className="px-6 py-10 md:p-12">
          <p className="eyebrow">Noor Ratna by Parina Agravval</p>
          <h2 className="mt-3 text-2xl md:text-4xl text-primary">How Parina helps people</h2>
          <p className="mt-4 text-muted-foreground max-w-xl">
            Gemstones and rudraksha for traditional wearing, personal reports when you want clarity, and healing when you need to slow down — always with a human conversation first.
          </p>
          <ul className="mt-8 space-y-5">
            {helps.map((h) => (
              <li key={h.title} className="flex gap-4">
                <h.icon className="text-gold shrink-0 mt-0.5" size={22} strokeWidth={1.3} />
                <div>
                  <p className="text-primary font-medium">{h.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href={WHATSAPP}>Message Parina</a>
            </Button>
            <Button asChild variant="outline">
              <Link to="/about">Her story</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link to="/consultation">Help me choose</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}