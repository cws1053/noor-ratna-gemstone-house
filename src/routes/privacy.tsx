import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { siteMeta } from "@/lib/site-meta";
export const Route = createFileRoute("/privacy")({ staticData: { sitemap: true }, head: () => siteMeta("Privacy policy", "How Noor Ratna handles account, purchase and personal report information."), component: () => <LegalPage type="privacy"/> });