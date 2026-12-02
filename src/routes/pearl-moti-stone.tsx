import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/pearl-moti-stone")({
  staticData: { sitemap: true },
  beforeLoad: () => {
    throw redirect({ to: "/category/$slug", params: { slug: "pearl-moti-stone" } });
  },
});
