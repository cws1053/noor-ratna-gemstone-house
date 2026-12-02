import { createFileRoute, notFound } from "@tanstack/react-router";
import { CategoryShopView } from "@/components/site/CategoryShopView";
import { getShopCategory } from "@/lib/shop-catalog";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/category/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const category = getShopCategory(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Category not found — Noor Ratna" }] };
    const { category } = loaderData;
    const title = `${category.name} — Noor Ratna`;
    const desc = `Shop certified ${category.name} (${category.hindi}) · ${category.planet}. ${category.products.length} listings.`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        ...(category.products[0]?.image ? [{ property: "og:image", content: category.products[0].image }] : []),
      ],
    };
  },
  notFoundComponent: () => (
    <SiteLayout>
      <div className="py-32 text-center">
        <h1 className="text-3xl text-primary">Category not found</h1>
        <Button asChild className="mt-6"><Link to="/shop">Browse shop</Link></Button>
      </div>
    </SiteLayout>
  ),
  component: () => {
    const { category } = Route.useLoaderData();
    return <CategoryShopView category={category} />;
  },
});