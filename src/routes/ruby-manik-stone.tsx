import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/ruby-manik-stone")({
  staticData: { sitemap: true },
  beforeLoad: () => {
    throw redirect({ to: "/category/$slug", params: { slug: "ruby-manik-stone" } });
  },
});
