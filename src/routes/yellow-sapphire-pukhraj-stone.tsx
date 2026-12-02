import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/yellow-sapphire-pukhraj-stone")({
  staticData: { sitemap: true },
  beforeLoad: () => {
    throw redirect({ to: "/category/$slug", params: { slug: "yellow-sapphire-pukhraj-stone" } });
  },
});
