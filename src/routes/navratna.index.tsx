import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { SiteLayout, SectionTitle } from "@/components/site/SiteLayout";
import { GemCollection } from "@/components/site/GemCollection";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/navratna/")({ staticData: { sitemap: true },
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Navratna Collection — Noor Ratna" },
      { name: "description", content: "Explore nine Navratna gemstones, angle and jewellery illustrations, prices, care and personal guidance with Noor Ratna." },
      { property: "og:title", content: "Navratna Collection — Noor Ratna" },
      { property: "og:description", content: "Compare nine gemstones, understand their care and enquire about actual stones with Parina Agravval." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <section className="py-16 mx-auto max-w-7xl px-5">
        <SectionTitle eyebrow="नवरत्न · The gemstone collection" title="Find a gemstone that feels personal" sub="Compare colour, starting price and traditional associations. Open a gemstone for different views, care advice and thoughtful wearing guidance." />
        <div className="flex justify-center flex-wrap gap-3 mb-8"><Button asChild variant="outline"><Link to="/guidance">Bija mantras & rituals</Link></Button><Button asChild variant="ghost"><Link to="/consultation">Ask Parina for guidance</Link></Button></div>
        <GemCollection />
      </section>
    </SiteLayout>
  ),
});
