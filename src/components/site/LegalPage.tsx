import { SiteLayout } from "./SiteLayout";
import { legalContent } from "@/lib/legal";
export function LegalPage({ type }: { type: keyof typeof legalContent }) {
  const content = legalContent[type];
  return <SiteLayout><section className="max-w-3xl mx-auto px-5 py-16"><p className="eyebrow">Noor Ratna by Parina Agravval</p><h1 className="text-3xl text-primary mt-4">{content.title}</h1>{type !== "disclaimer" && <p className="mt-6 border-l-2 border-gold pl-4 text-sm text-muted-foreground">Draft for owner review. Business details and final policies must be confirmed before paid services open.</p>}<div className="space-y-8 mt-10">{content.sections.map(([title, text]) => <section key={title}><h2 className="text-xl text-primary">{title}</h2><p className="text-muted-foreground mt-3 leading-relaxed">{text}</p></section>)}</div></section></SiteLayout>;
}