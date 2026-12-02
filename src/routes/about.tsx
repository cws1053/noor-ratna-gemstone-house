import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/parina-aura-banner.jpg";
import { SiteLayout, SectionTitle } from "@/components/site/SiteLayout";
import { importedPage } from "@/lib/catalog-import";

export const Route = createFileRoute("/about")({ staticData: { sitemap: true },
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Meet Parina Agravval — The Face of Noor Ratna" },
      { name: "description", content: "Meet Parina Agravval and discover the personal approach behind Noor Ratna gemstones, tarot and traditional healing." },
      { property: "og:title", content: "Meet Parina Agravval — Noor Ratna" },
      { property: "og:description", content: "The person behind Noor Ratna and its personal approach to gemstones, tarot and traditional healing." },
    ],
  }),
  component: () => {
  const legacy = importedPage("about");
  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle eyebrow="The Face of Noor Ratna" title="Parina Agravval" sub="Gemstones. Personal guidance. A human connection." />
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <img src={portrait} alt="Parina Agravval" width={1264} height={848} className="w-full shadow-gem" />
          <div className="font-serif text-lg space-y-5 text-muted-foreground">
            <p>Parina Agravval is the face of Noor Ratna — bringing a personal touch to gemstones, tarot readings and traditional healing rituals.</p>
            <p>Noor means light. Ratna means jewel. Together, they express a thoughtful approach to choosing stones and exploring personal questions.</p>
            <p>Our Jyotish experts study each birth chart before recommending a stone. Ask us about the sourcing, certification and ritual preparation of the individual gemstone offered.</p>
            <p>No pressure, no false promises — just honest guidance and genuine stones.</p>
            {legacy?.body && <p className="border-t pt-5 mt-5 text-base">{legacy.body}</p>}
          </div>
        </div>
        <div className="mt-16 grid sm:grid-cols-3 gap-6 text-center">
          {[["Authenticity", "Product details and certification are confirmed individually."], ["Guidance", "Recommendations based on your horoscope, not sales."], ["Devotion", "Energised with mantras before it reaches you."]].map(([t, d]) => (
            <div key={t} className="border bg-card p-8"><h3 className="text-xl text-primary">{t}</h3><p className="mt-3 text-sm text-muted-foreground">{d}</p></div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
  },
});
