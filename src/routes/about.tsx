import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import { SiteLayout, SectionTitle } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "About Noor Ratna — Our Story" },
      { name: "description", content: "Noor Ratna brings authentic, certified gemstones guided by Vedic astrology to seekers across India." },
      { property: "og:title", content: "About Noor Ratna" },
      { property: "og:description", content: "Our story, values and promise." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle eyebrow="Our Story" title="Light from the Earth" sub="Noor means light. Ratna means jewel. We bring both together." />
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <img src={hero} alt="Navratna gemstones" loading="lazy" width={1600} height={1104} className="w-full shadow-gem" />
          <div className="font-serif text-lg space-y-5 text-muted-foreground">
            <p>Noor Ratna was founded on one belief: the right gemstone, chosen with care, can bring real light into a person's life.</p>
            <p>Our Jyotish experts study each birth chart before recommending a stone. Ask us about the sourcing, certification and ritual preparation of the individual gemstone offered.</p>
            <p>No pressure, no false promises — just honest guidance and genuine stones.</p>
          </div>
        </div>
        <div className="mt-16 grid sm:grid-cols-3 gap-6 text-center">
          {[["Authenticity", "Product details and certification are confirmed individually."], ["Guidance", "Recommendations based on your horoscope, not sales."], ["Devotion", "Energised with mantras before it reaches you."]].map(([t, d]) => (
            <div key={t} className="border bg-card p-8"><h3 className="text-xl text-primary">{t}</h3><p className="mt-3 text-sm text-muted-foreground">{d}</p></div>
          ))}
        </div>
      </section>
    </SiteLayout>
  ),
});
