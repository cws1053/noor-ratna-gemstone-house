import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, SectionTitle } from "@/components/site/SiteLayout";
import { WHATSAPP } from "@/lib/gems";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/consultation")({ staticData: { sitemap: true },
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Free Gemstone Consultation — Noor Ratna" },
      { name: "description", content: "Share your birth details and get a horoscope-matched gemstone recommendation from our astrologers." },
      { property: "og:title", content: "Gemstone Consultation — Noor Ratna" },
      { property: "og:description", content: "Find the gemstone that suits your birth chart." },
    ],
  }),
  component: Page,
});

const field = "block min-w-0 w-full border bg-card px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ring";

function Page() {
  const [f, setF] = useState({ name: "", dob: "", time: "", place: "", concern: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Namaste, I'd like a gemstone consultation.\nName: ${f.name}\nDate of birth: ${f.dob}\nTime of birth: ${f.time}\nPlace of birth: ${f.place}\nConcern: ${f.concern}`;
    window.open(`${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
  };
  return (
    <SiteLayout>
      <section className="mx-auto max-w-2xl px-5 py-16">
        <SectionTitle eyebrow="Personal Consultation" title="Find Your Perfect Gemstone" sub="Fill in your birth details — our astrologer will reply on WhatsApp." />
        <form onSubmit={submit} className="space-y-4">
          <input required aria-label="Full name" autoComplete="name" placeholder="Full name" className={field} value={f.name} onChange={set("name")} />
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-sm text-muted-foreground">Date of birth<input required type="date" className={field} value={f.dob} onChange={set("dob")} /></label>
            <label className="text-sm text-muted-foreground">Time of birth<input type="time" className={field} value={f.time} onChange={set("time")} /></label>
          </div>
          <input required aria-label="Place of birth" placeholder="Place of birth" className={field} value={f.place} onChange={set("place")} />
          <textarea aria-label="Your concern" rows={4} placeholder="What would you like help with? (career, health, marriage…)" className={field} value={f.concern} onChange={set("concern")} />
          <Button type="submit" className="h-12 w-full">Send on WhatsApp</Button>
        </form>
      </section>
    </SiteLayout>
  );
}
