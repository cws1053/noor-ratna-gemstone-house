import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/emerald-panna-stone")({
  staticData: { sitemap: true },
  beforeLoad: () => {
    throw redirect({ to: "/category/$slug", params: { slug: "emerald-panna-stone" } });
  },
});
