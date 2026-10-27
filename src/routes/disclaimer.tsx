import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { siteMeta } from "@/lib/site-meta";
export const Route = createFileRoute("/disclaimer")({ staticData: { sitemap: true }, head: () => siteMeta("Astrology & numerology disclaimer", "Traditional guidance, calculation limitations and responsible use of Noor Ratna reports."), component: () => <LegalPage type="disclaimer"/> });