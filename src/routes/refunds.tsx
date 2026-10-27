import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { siteMeta } from "@/lib/site-meta";
export const Route = createFileRoute("/refunds")({ staticData: { sitemap: true }, head: () => siteMeta("Refund policy", "Refund and purchase problem guidance for Noor Ratna customers."), component: () => <LegalPage type="refunds"/> });