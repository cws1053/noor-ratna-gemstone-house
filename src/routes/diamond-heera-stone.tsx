import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/diamond-heera-stone")({
  staticData: { sitemap: true },
  beforeLoad: () => {
    throw redirect({ to: "/category/$slug", params: { slug: "diamond-heera-stone" } });
  },
});
