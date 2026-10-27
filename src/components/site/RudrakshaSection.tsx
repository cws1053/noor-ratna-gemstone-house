import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import image from "@/assets/rudraksha-guide.jpg";

export function RudrakshaSection() {
  return <section className="border-y bg-secondary/40 py-14 sm:py-20">
    <div className="mx-auto max-w-6xl px-5 grid md:grid-cols-2 gap-8 md:gap-16 items-center">
      <img src={image} alt="Rudraksha bead and prayer mala illustration" width={1024} height={1024} loading="lazy" className="w-full aspect-square object-cover max-w-md mx-auto rounded-lg" />
      <div><p className="eyebrow">रुद्राक्ष · A devotional companion</p><h2 className="text-3xl sm:text-4xl text-primary mt-3">Rudraksha</h2><p className="mt-5 text-muted-foreground leading-relaxed">Explore sacred beads used in prayer, mantra repetition and quiet reflection. Understand natural mukhi lines, everyday care and what to ask before choosing a bead or mala.</p><p className="mt-4 text-sm text-muted-foreground">A separate guide to Rudraksha, beyond the nine planetary gemstones.</p><Button asChild variant="outline" className="mt-6"><Link to="/rudraksha">Explore Rudraksha <ArrowRight size={16} /></Link></Button></div>
    </div>
  </section>;
}