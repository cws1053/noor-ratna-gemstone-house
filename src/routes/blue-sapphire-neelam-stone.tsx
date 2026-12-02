import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blue-sapphire-neelam-stone")({
  staticData: { sitemap: true },
  beforeLoad: () => {
    throw redirect({ to: "/category/$slug", params: { slug: "blue-sapphire-neelam-stone" } });
  },
});
