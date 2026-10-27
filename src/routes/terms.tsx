import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { siteMeta } from "@/lib/site-meta";
export const Route = createFileRoute("/terms")({ staticData: { sitemap: true }, head: () => siteMeta("Terms of service", "Terms for Noor Ratna consultations, personal reports and gemstone enquiries."), component: () => <LegalPage type="terms"/> });