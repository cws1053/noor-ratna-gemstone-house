import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Sparkles, ArrowUpRight, Gem, Compass, Hash, Layers } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { services, REPORT_DISCLAIMER } from "@/lib/services";
import { siteMeta } from "@/lib/site-meta";
import { getCatalogue } from "@/lib/shop.functions";
import tarot from "@/assets/tarot.jpg";
export const catalogueOptions = queryOptions({ queryKey: ["catalogue"], queryFn: () => getCatalogue() });
export const Route = createFileRoute("/services")({ staticData: { sitemap: true }, head: () => siteMeta("Personal reports", "Explore gemstone, astrology, Lal Kitab, numerology and tarot reports by Noor Ratna."), loader: ({ context }) => context.queryClient.ensureQueryData(catalogueOptions), component: Services });
function Services() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return pathname.replace(/\/$/, "") === "/services" ? <ServiceCatalogue /> : <Outlet />;
}
function ServiceCatalogue() {
  const { data } = useSuspenseQuery(catalogueOptions); const [category, setCategory] = useState("All");
  return <SiteLayout><section className="bg-secondary text-foreground border-b"><div className="max-w-7xl mx-auto px-5 py-14"><p className="eyebrow">Noor Ratna by Parina Agravval</p><h1 className="text-3xl md:text-5xl mt-4 text-primary">Personal reports</h1><p className="mt-5 font-serif text-xl max-w-xl text-muted-foreground">Traditional wisdom. Personal reflection. Guidance for your next chapter.</p></div></section>
    <section className="max-w-7xl mx-auto px-5 py-10"><div className="flex flex-wrap gap-2 border-b pb-5" role="tablist" aria-label="Report categories">{["All", "Astrology", "Numerology", "Tarot", "Guidance"].map((c) => <Button role="tab" aria-selected={category === c} key={c} variant={category === c ? "default" : "ghost"} onClick={() => setCategory(c)}>{c}</Button>)}</div>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">{services.filter((s) => category === "All" || s.category === category).map((service) => {
      const setting = data.settings.find((s) => s.slug === service.slug); const Icon = service.engine === "numerology" ? Hash : service.engine === "tarot" ? Layers : service.slug === "gemstone" ? Gem : Compass;
      return <article key={service.slug} className="border bg-card p-6 flex flex-col min-h-72"><div className="flex justify-between"><Icon size={28} strokeWidth={1.3} className="text-emerald" /><span className="text-xs text-muted-foreground">{service.category}</span></div><h2 className="text-xl mt-5 text-primary">{service.name}</h2><p className="text-sm text-muted-foreground mt-3 flex-1">{service.description}</p><div className="flex justify-between items-center mt-6 gap-3"><p className="text-sm">{setting?.price_paise ? `₹${(setting.price_paise / 100).toLocaleString("en-IN")}` : "Price coming soon"}</p><Button asChild variant="outline"><Link to="/services/$slug" params={{ slug: service.slug }}>View <ArrowUpRight /></Link></Button></div></article>;
    })}</div><div className="mt-12 border-y py-5 flex gap-4"><Sparkles className="text-gold shrink-0"/><p className="text-sm text-muted-foreground">{REPORT_DISCLAIMER}</p></div></section>
    <section className="bg-secondary"><div className="max-w-7xl mx-auto px-5 py-12 grid md:grid-cols-2 gap-10 items-center"><img src={tarot} alt="Tarot reading imagery" className="w-full aspect-[4/3] object-cover"/><div><p className="eyebrow">Personal sessions</p><h2 className="text-3xl text-primary mt-3">Tarot & healing with Parina</h2><p className="font-serif text-xl text-muted-foreground mt-4">Prefer a personal conversation? Our existing consultation service is available on WhatsApp.</p><Button asChild className="mt-6"><Link to="/consultation">Request a consultation</Link></Button></div></div></section>
  </SiteLayout>;
}