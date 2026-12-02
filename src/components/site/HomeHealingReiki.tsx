import { Link } from "@tanstack/react-router";
import healing from "@/assets/parina-healing-aura.jpg";
import tarot from "@/assets/parina-tarot-aura.jpg";
import { Button } from "@/components/ui/button";
import { WHATSAPP } from "@/lib/gems";
import { SectionTitle } from "@/components/site/SiteLayout";

export function HomeHealingReiki() {
  return (
    <section className="border-y" aria-label="Reiki healing and tarot">
      <div className="max-w-7xl mx-auto px-5 py-16">
        <SectionTitle
          eyebrow="Pause · Reconnect"
          title="Reiki, tarot & meditation"
          sub="Personal sessions with Parina — separate from gemstone shopping, booked when you are ready."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <article className="border bg-card overflow-hidden flex flex-col">
            <img src={healing} alt="Parina Agravval — Reiki healing" width={1264} height={848} loading="lazy" className="w-full h-48 sm:h-56 object-cover" />
            <div className="p-6 flex-1 flex flex-col">
              <p className="eyebrow">Reiki healing</p>
              <h3 className="text-xl text-primary mt-2">Gentle energy &amp; calm</h3>
              <p className="mt-3 text-sm text-muted-foreground flex-1">
                A quiet, candle-lit session. Parina uses light touch or hands held above the body to help you relax, breathe and feel more at ease.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild><Link to="/healing">Reiki details</Link></Button>
                <Button asChild variant="outline">
                  <a href={`${WHATSAPP}?text=${encodeURIComponent("I would like to enquire about a Reiki session with Parina.")}`}>Book Reiki</a>
                </Button>
              </div>
            </div>
          </article>
          <article className="border bg-card overflow-hidden flex flex-col">
            <img src={tarot} alt="Parina Agravval — tarot" width={1376} height={768} loading="lazy" className="w-full h-48 sm:h-56 object-cover" />
            <div className="p-6 flex-1 flex flex-col">
              <p className="eyebrow">Tarot &amp; meditation</p>
              <h3 className="text-xl text-primary mt-2">Reflection &amp; perspective</h3>
              <p className="mt-3 text-sm text-muted-foreground flex-1">
                Bring one question — relationships, work or a new chapter. Tarot and guided meditation are offered as reflective conversation, not fortune-telling.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild><Link to="/healing">Sessions overview</Link></Button>
                <Button asChild variant="outline">
                  <a href={`${WHATSAPP}?text=${encodeURIComponent("I would like to enquire about tarot or meditation with Parina.")}`}>Enquire</a>
                </Button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}