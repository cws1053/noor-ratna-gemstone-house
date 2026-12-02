import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/red-coral-moonga-stone")({
  staticData: { sitemap: true },
  beforeLoad: () => {
    throw redirect({ to: "/category/$slug", params: { slug: "red-coral-moonga-stone" } });
  },
});
