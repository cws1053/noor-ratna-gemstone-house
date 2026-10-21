import { createFileRoute } from "@tanstack/react-router";
import rudraksha from "@/assets/rudraksha.jpg";
import { SiteLayout, SectionTitle } from "@/components/site/SiteLayout";
import { WHATSAPP } from "@/lib/gems";

export const Route = createFileRoute("/rudraksha")({
  head: () => ({
    meta: [
      { title: "Original Rudraksha — Noor Ratna" },
      { name: "description", content: "X-ray tested, energised Nepali Rudraksha from 1 to 14 Mukhi, plus Gauri Shankar and Rudraksha malas." },
      { property: "og:title", content: "Original Rudraksha — Noor Ratna" },
      { property: "og:description", content: "Certified Rudraksha beads and malas." },
    ],
  }),
  component: Page,
});

const items = [
  ["1 Mukhi", "Shiva", "Enlightenment & focus", 11000], ["2 Mukhi", "Ardhanarishvara", "Harmony in relationships", 1500],
  ["3 Mukhi", "Agni", "Freedom from past karma", 1200], ["5 Mukhi", "Kalagni Rudra", "Peace & health", 500],
  ["6 Mukhi", "Kartikeya", "Willpower & wisdom", 1100], ["7 Mukhi", "Mahalakshmi", "Wealth & abundance", 1800],
  ["8 Mukhi", "Ganesha", "Removes obstacles", 3500], ["11 Mukhi", "Hanuman", "Courage & protection", 6000],
  ["Gauri Shankar", "Shiva-Parvati", "Marital bliss", 7500], ["Rudraksha Mala", "108 + 1 beads", "Japa & meditation", 2100],
] as const;

function Page() {
  return (
    <SiteLayout>
      <section className="relative">
        <img src={rudraksha} alt="Rudraksha mala" width={1024} height={1024} className="w-full h-[50vh] object-cover" />
        <div className="absolute inset-0 bg-maroon/60 grid place-items-center text-center px-5">
          <div className="text-maroon-foreground">
            <p className="eyebrow">Sacred Beads</p>
            <h1 className="mt-3 text-4xl md:text-6xl text-gold-gradient">The Tears of Śiva</h1>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle eyebrow="Rudraksha Collection" title="Choose Your Mukhi" sub="Each bead is X-ray tested for authenticity and energised before dispatch." />
        <div className="grid gap-5 sm:grid-cols-2">
          {items.map(([n, deity, use, price]) => (
            <div key={n} className="flex items-center justify-between border bg-card p-6">
              <div>
                <h3 className="text-xl text-primary">{n}</h3>
                <p className="text-sm text-muted-foreground">{deity} · {use}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-primary">₹{price.toLocaleString("en-IN")}</p>
                <a href={`${WHATSAPP}?text=${encodeURIComponent(`Interested in ${n} Rudraksha`)}`} className="text-xs uppercase tracking-widest text-gold">Enquire →</a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
