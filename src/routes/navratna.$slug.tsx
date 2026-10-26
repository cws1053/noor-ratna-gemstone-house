import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { SiteLayout, GemCard } from "@/components/site/SiteLayout";
import { GEM_PRICE_NOTE, REPORT_DISCLAIMER } from "@/lib/services";
import { gems, gemGuides, formatINR, WHATSAPP } from "@/lib/gems";
import { GemGallery } from "@/components/site/GemGallery";

export const Route = createFileRoute("/navratna/$slug")({
  loader: ({ params }) => {
    const gem = gems.find((g) => g.slug === params.slug);
    if (!gem) throw notFound();
    return { gem };
  },
  head: ({ loaderData }) => {
    const g = loaderData?.gem;
    const title = g ? `${g.name} (${g.local}) Stone — Noor Ratna` : "Gemstone not found — Noor Ratna";
    const desc = g ? `${g.name} for ${g.planet}. ${g.tagline}` : "This gemstone could not be found.";
    return { meta: [{ property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }] };
  },
  notFoundComponent: () => (
    <SiteLayout><div className="py-32 text-center"><h1 className="text-3xl text-primary">Gemstone not found</h1><Link to="/navratna" className="btn-gold mt-6">View collection</Link></div></SiteLayout>
  ),
  component: GemPage,
});

function GemPage() {
  const { gem: g } = Route.useLoaderData();
  const guide = gemGuides[g.slug];
  const msg = encodeURIComponent(`Namaste, I'm interested in ${g.name} (${g.local}).`);
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-5 py-14 grid md:grid-cols-2 gap-12">
        <GemGallery key={g.slug} gem={g} priority />
        <div>
          <p className="eyebrow">{g.planet}</p>
          <h1 className="mt-3 text-4xl md:text-5xl text-primary">{g.name}</h1>
          <p className="font-serif text-2xl text-muted-foreground">{g.hindi} · {g.local}</p>
          <p className="mt-5 font-serif text-xl">{g.tagline}</p>
          <p className="mt-6 text-2xl">From <span className="font-semibold text-primary">{formatINR(g.price)}</span></p>
          <p className="mt-5 text-sm text-muted-foreground">{GEM_PRICE_NOTE}</p><p className="mt-3 text-xs text-muted-foreground">Illustrative image. Product-specific details and certification are confirmed on enquiry.</p><p className="mt-6 text-sm text-primary">Traditional associations</p><ul className="mt-3 space-y-2">
            {g.benefits.map((b) => <li key={b} className="flex gap-3"><Check className="text-gold shrink-0" size={20} />{b}</li>)}
          </ul>
          <dl className="mt-8 grid grid-cols-3 border divide-x text-center">
            {[["Day", g.day], ["Finger", g.finger], ["Metal", g.metal]].map(([k, v]) => (
              <div key={k} className="p-4"><dt className="eyebrow">{k}</dt><dd className="mt-1 text-sm">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={`${WHATSAPP}?text=${msg}`} className="btn-gold">Enquire on WhatsApp</a>
            <Link to="/consultation" className="btn-outline text-primary">Check if it suits me</Link>
          </div>
        </div>
      </section>
      {guide && <section className="max-w-7xl mx-auto px-5 pb-12">
        <h2 className="text-2xl text-primary mb-6">A closer look at {g.name}</h2>
        <div className="grid md:grid-cols-3 gap-8">{[["About the gemstone", guide.identity], ["Care & keeping", guide.care], ["Before you buy", guide.buying]].map(([title, text]) => <div key={title} className="border-t border-gold/30 pt-5"><h3 className="text-lg text-primary">{title}</h3><p className="mt-3 text-muted-foreground text-sm leading-relaxed">{text}</p></div>)}</div>
        <details className="mt-8 border-y py-5"><summary className="cursor-pointer text-primary">Is this gemstone suitable for everyone?</summary><p className="mt-4 text-sm text-muted-foreground">Traditional planetary associations are beliefs, not proven guarantees. Discuss suitability with Parina. The information here describes the gem variety, not the condition, origin or certification of an individual stone.</p></details>
      </section>}
      <p className="mx-auto max-w-7xl px-5 text-sm text-muted-foreground">{REPORT_DISCLAIMER}</p>
      <section className="mx-auto max-w-7xl px-5 py-10">
        <h2 className="text-2xl text-primary text-center mb-8">Other Navratna</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gems.filter((x) => x.slug !== g.slug).slice(0, 4).map((x) => <GemCard key={x.slug} g={x} />)}
        </div>
      </section>
    </SiteLayout>
  );
}
