import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Compass, Hash, Layers, ScrollText, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "./SiteLayout";
import { services, REPORT_DISCLAIMER } from "@/lib/services";
import { catalogueOptions, formatServicePrice, minPriceForSlugs, priceForSlug } from "@/lib/catalogue-query";
import { WHATSAPP } from "@/lib/gems";

export const reportSegments = [
  {
    title: "Kundli & gemstone",
    icon: Compass,
    slugs: ["astrology", "gemstone", "lal-kitab"] as const,
    blurb: "Sidereal birth chart, Lal Kitab remedies, and which gemstone suits you with wearing ritual.",
  },
  {
    title: "Numerology",
    icon: Hash,
    slugs: ["name-numerology", "mobile-numerology", "complete-numerology"] as const,
    blurb: "Name, mobile and life-path numbers with Chaldean values.",
  },
  {
    title: "Name change",
    icon: ScrollText,
    slugs: ["name-change"] as const,
    blurb: "Candidate names checked against your birth numbers before you register.",
  },
  {
    title: "Tarot report",
    icon: Layers,
    slugs: ["tarot"] as const,
    blurb: "Cards you choose, read as one story around your question.",
  },
  {
    title: "Life guidance",
    icon: Sparkles,
    slugs: ["career", "marriage", "business", "life"] as const,
    blurb: "Focused readings for work, marriage, business or general direction.",
  },
];

export function HomeReportsHub() {
  const { data } = useQuery(catalogueOptions);
  const settings = data?.settings;

  return (
    <section className="border-y bg-secondary/40 py-16 sm:py-20" aria-label="Personal reports">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle
          eyebrow="परीक्षण · Reports"
          title="Reports — separate segments, clear prices"
          sub="Gemstone, full kundli, numerology, tarot and guidance — each report has its own page. Prices below are set in admin and update across the site when Parina changes them."
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {reportSegments.map((seg) => {
            const from = minPriceForSlugs(settings, [...seg.slugs]);
            return (
              <article key={seg.title} className="report-card border bg-card p-6 flex flex-col h-full">
                <div className="flex items-start justify-between gap-4">
                  <seg.icon size={30} strokeWidth={1.3} className="text-gold shrink-0" />
                  <p className="text-lg font-medium text-primary">{formatServicePrice(from)}</p>
                </div>
                <h3 className="mt-4 text-xl text-primary">{seg.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{seg.blurb}</p>
                <ul className="mt-5 space-y-2">
                  {seg.slugs.map((slug) => {
                    const svc = services.find((s) => s.slug === slug);
                    const inr = priceForSlug(settings, slug);
                    if (!svc) return null;
                    return (
                      <li key={slug} className="flex flex-wrap items-center justify-between gap-2 border-t pt-2 text-sm">
                        <Link to="/services/$slug" params={{ slug }} className="text-primary hover:underline">
                          {svc.name}
                        </Link>
                        <span className="text-muted-foreground">{formatServicePrice(inr)}</span>
                      </li>
                    );
                  })}
                </ul>
                <Button asChild size="sm" variant="outline" className="mt-5 w-fit">
                  <Link to="/services">
                    All reports <ArrowRight size={14} className="ml-1" />
                  </Link>
                </Button>
              </article>
            );
          })}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <Link to="/services">Open report catalogue</Link>
          </Button>
          <Button asChild variant="outline">
            <a href={WHATSAPP}>Ask Parina which report fits</a>
          </Button>
        </div>
        <p className="mt-6 text-xs text-muted-foreground border-t pt-5">
          Admin can change report prices anytime; refresh the page if you do not see an update. {REPORT_DISCLAIMER}
        </p>
      </div>
    </section>
  );
}