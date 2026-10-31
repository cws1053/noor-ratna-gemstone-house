import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { services, REPORT_DISCLAIMER } from "@/lib/services";
import { siteMeta } from "@/lib/site-meta";
import { WHATSAPP } from "@/lib/gems";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { ShoppingBag, MessageCircle } from "lucide-react";
import { getCatalogue } from "@/lib/shop.functions";

const catalogueOptions = queryOptions({ queryKey: ["catalogue"], queryFn: () => getCatalogue() });
export const Route = createFileRoute("/services/$slug")({ staticData: { sitemap: true }, loader: async ({ params, context }) => { const service = services.find((s) => s.slug === params.slug); if (!service) throw notFound(); await context.queryClient.ensureQueryData(catalogueOptions); return { service }; }, head: ({ loaderData }) => siteMeta(loaderData?.service.name ?? "Report not found", loaderData?.service.description ?? "This report service is unavailable."), component: Service });
function Service() {
  const { service } = Route.useLoaderData();
  const { data } = useSuspenseQuery(catalogueOptions);
  const price = data.settings.find((setting) => setting.slug === service.slug)?.price_paise;
  return <SiteLayout><section className="max-w-3xl mx-auto px-5 py-14"><Link to="/services" className="text-sm text-muted-foreground">← All reports</Link><p className="eyebrow mt-8">{service.category}</p><h1 className="text-3xl md:text-4xl text-primary mt-4">{service.name}</h1><p className="text-xl font-serif mt-5">{service.description}</p>
    <div className="border-y py-6 my-8 space-y-5">
      <div><p className="text-sm text-muted-foreground">Personalized report</p><p className="text-2xl text-primary mt-2">{typeof price === "number" && price > 0 ? `₹${(price / 100).toLocaleString("en-IN")}` : "Price coming soon"}</p></div>
      <Button disabled className="w-full sm:w-auto" aria-describedby="purchase-status"><ShoppingBag size={18} />Buy Now</Button>
      <div id="purchase-status"><p className="text-primary font-medium">Not yet available for purchase</p><p className="text-sm text-muted-foreground mt-2">Online purchases will open once pricing, payment checks and report delivery are ready. For a consultation now, contact Parina below.</p></div>
    </div>
    <div className="flex gap-3 flex-wrap"><Button asChild><a href={`${WHATSAPP}?text=${encodeURIComponent(`Namaste, I would like to enquire about ${service.name}.`)}`}><MessageCircle size={18} />Enquire on WhatsApp</a></Button><Button asChild variant="outline"><Link to="/consultation">Personal consultation</Link></Button></div><p className="text-sm text-muted-foreground mt-10">{REPORT_DISCLAIMER}</p></section></SiteLayout>;
}