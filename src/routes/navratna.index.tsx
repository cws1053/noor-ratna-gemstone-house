import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, SectionTitle, GemCard } from "@/components/site/SiteLayout";
import { gems } from "@/lib/gems";

export const Route = createFileRoute("/navratna/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Navratna Collection — Noor Ratna" },
      { name: "description", content: "Shop all nine certified Navratna gemstones: Ruby, Pearl, Coral, Emerald, Pukhraj, Diamond, Neelam, Gomed and Cat's Eye." },
      { property: "og:title", content: "Navratna Collection — Noor Ratna" },
      { property: "og:description", content: "All nine certified Vedic gemstones in one place." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <section className="py-16 mx-auto max-w-7xl px-5">
        <SectionTitle eyebrow="नवरत्न · Nine Gems, One Destiny" title="Every Planet Has Its Gem" sub="Choose the gemstone ruled by your planet, or let our astrologer guide you." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gems.map((g) => <GemCard key={g.slug} g={g} />)}
        </div>
      </section>
    </SiteLayout>
  ),
});
