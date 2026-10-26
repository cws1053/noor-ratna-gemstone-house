import portrait from "@/assets/parina-aura-banner.jpg";
import healing from "@/assets/parina-healing-aura.jpg";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { WHATSAPP } from "@/lib/gems";

export function ParinaBrand({ variant = "portrait" }: { variant?: "portrait" | "healing" }) {
  return (
    <section className="border-y bg-maroon mt-12" aria-label="Personal guidance with Parina Agravval">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <img src={variant === "healing" ? healing : portrait} alt={variant === "healing" ? "Parina Agravval during a healing session" : "Parina Agravval, the face of Noor Ratna"} loading="lazy" width={1264} height={848} className="w-full h-64 md:h-80 object-cover object-right-top" />
        <div className="min-w-0 px-6 py-8 md:p-12 self-center">
          <p className="eyebrow">The person behind Noor Ratna</p>
          <h2 className="mt-3 text-2xl md:text-3xl text-primary">Parina Agravval</h2>
          <p className="font-serif text-xl text-muted-foreground mt-4">Gemstones, tarot and traditional healing, with a personal touch.</p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Button asChild><a href={WHATSAPP}>Connect with Parina</a></Button>
            <Button asChild variant="outline"><Link to="/about">Meet Parina</Link></Button>
          </div>
        </div>
      </div>
    </section>
  );
}