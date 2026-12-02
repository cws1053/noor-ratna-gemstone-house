import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/cats-eye-lahsuniya-stone")({
  staticData: { sitemap: true },
  beforeLoad: () => {
    throw redirect({ to: "/category/$slug", params: { slug: "cats-eye-lahsuniya-stone" } });
  },
});
