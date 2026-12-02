import { createFileRoute, Link } from "@tanstack/react-router";
import portrait from "@/assets/parina-aura-banner.jpg";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ShopHomeShowcase } from "@/components/site/ShopHomeShowcase";
import { HomeFeaturedListings } from "@/components/site/HomeFeaturedListings";
import { HomeGemWearShowcase } from "@/components/site/HomeGemWearShowcase";
import { HomeParinaHelps } from "@/components/site/HomeParinaHelps";
import { HomeRudrakshaShop } from "@/components/site/HomeRudrakshaShop";
import { HomeHealingReiki } from "@/components/site/HomeHealingReiki";
import { HomeReportsHub } from "@/components/site/HomeReportsHub";
import { gems, WHATSAPP, PHONE } from "@/lib/gems";
import { Button } from "@/components/ui/button";
import { RotatingGems } from "@/components/site/RotatingGems";
import { SectionTitle } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Noor Ratna by Parina Agravval — Gemstones, Tarot & Healing" },
      {
        name: "description",
        content:
          "Shop Navratna gemstones and Rudraksha, see ring and pendant options, book Reiki and personal reports with Parina Agravval.",
      },
      { property: "og:title", content: "Noor Ratna by Parina Agravval" },
      {
        property: "og:description",
        content: "Gemstones, rudraksha, personal reports, tarot and traditional healing with Parina Agravval.",
      },
    ],
  }),
  component: Home,
});

const stats = [
  ["108+", "Catalogue listings"],
  ["9", "Navratna planets"],
  ["21", "Rudraksha mukhi"],
] as const;

function Home() {
  return (
    <SiteLayout showParinaBrand={false}>
      <section className="reference-hero relative overflow-hidden">
        <RotatingGems />
        <div className="reference-hero-content mx-auto max-w-6xl px-5">
          <div className="reference-hero-copy min-w-0">
            <p className="eyebrow inline-flex border border-gold/40 rounded-full px-4 py-2">
              Shop · Navratna · Rudraksha · Reports · Reiki
            </p>
            <h1 className="mt-5 text-foreground">
              Noor Ratna
              <br />
              <span className="font-serif italic text-gold-gradient">Gemstones</span> for a
              <br />
              brighter life.
            </h1>
            <p className="mt-5 text-base text-muted-foreground max-w-lg">
              Browse listed stones with photographs and prices, then speak with Parina about setting, certification or the right report for you.
            </p>
            <div className="mt-6 grid grid-cols-1 min-[360px]:grid-cols-2 sm:flex gap-3">
              <Button asChild className="h-12 rounded-full">
                <Link to="/shop">Shop gemstones</Link>
              </Button>
              <Button asChild variant="outline" className="h-12 rounded-full text-primary">
                <a href={WHATSAPP}>Consult Parina</a>
              </Button>
            </div>
            <Link to="/about" className="reference-hero-byline">
              <img src={portrait} alt="Parina Agravval" width={48} height={48} />
              <span>
                <span className="block text-primary text-sm">By Parina Agravval</span>
                <span className="text-muted-foreground text-xs">The face of Noor Ratna</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y bg-maroon/40 py-7" aria-label="Navratna planets">
        <div className="max-w-7xl mx-auto px-5 flex gap-6 overflow-x-auto pb-2">
          {gems.map((g) => (
            <Link
              key={g.slug}
              to="/navratna/$slug"
              params={{ slug: g.slug }}
              className="group shrink-0 w-24 text-center"
            >
              <img
                src={g.image}
                alt=""
                width={64}
                height={64}
                className="h-16 w-16 mx-auto rounded-full object-cover border border-gold/40 group-hover:border-gold transition-colors"
              />
              <p className="text-xs text-primary mt-3">{g.local}</p>
              <p className="text-xs text-muted-foreground mt-1">{g.planet.split(" · ")[0]}</p>
            </Link>
          ))}
        </div>
      </section>

      <ShopHomeShowcase />
      <HomeFeaturedListings />
      <HomeGemWearShowcase />
      <HomeParinaHelps />
      <HomeRudrakshaShop />
      <HomeHealingReiki />
      <HomeReportsHub />

      <section className="bg-maroon text-maroon-foreground py-14">
        <div className="mx-auto max-w-5xl px-5 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {stats.map(([n, l]) => (
            <div key={l}>
              <p className="font-display text-4xl text-gold-gradient">{n}</p>
              <p className="mt-2 text-xs tracking-[0.2em] uppercase opacity-80">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-5 text-center border-t">
        <SectionTitle
          eyebrow="Personal consultation"
          title="Find your perfect gemstone"
          sub="Share birth details on WhatsApp. Parina confirms stone, setting, certificate and report options."
        />
        <div className="flex justify-center gap-4 flex-wrap mt-6">
          <a href={`tel:+${PHONE}`} className="btn-outline text-primary">
            Call Now
          </a>
          <a href={WHATSAPP} className="btn-gold">
            WhatsApp
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}