import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { WHATSAPP } from "@/lib/gems";
import { siteMeta } from "@/lib/site-meta";
import image from "@/assets/rudraksha-guide.jpg";
import { rudraksha, rudrakshaFormats, RUDRAKSHA_NOTE, rudrakshaEnquiry } from "@/lib/rudraksha";
import { ArrowRight } from "lucide-react";
import { rudrakshaRealPhotos } from "@/lib/gem-photos";
import { importedCatalog } from "@/lib/catalog-import";
import { AddToCartButton } from "@/components/site/AddToCartButton";

const rudrakshaListings = importedCatalog().filter((p) => p.categorySlug === "rudraksha");
const listingFor = (mukhi: number) => rudrakshaListings.find((p) => p.id.startsWith(`${mukhi}-mukhi-`));

export const Route = createFileRoute("/rudraksha")({ staticData: { sitemap: true },
  head: () => siteMeta("Rudraksha beads & devotional guidance", "Explore all 21 Rudraksha mukhi varieties, their traditional deities, prayer practice, care and choosing questions with Noor Ratna by Parina Agravval."),
  component: Rudraksha,
});

function Rudraksha() {
  return <SiteLayout><div className="max-w-6xl mx-auto px-5 py-14"><section className="grid md:grid-cols-2 gap-10 items-center"><img src={image} alt="Illustration of Rudraksha beads and a prayer mala" width={1024} height={1024} className="w-full aspect-square object-cover rounded-lg" /><div><p className="eyebrow">रुद्राक्ष · Prayer & reflection</p><h1 className="mt-3 text-4xl text-primary">Rudraksha</h1><p className="mt-5 text-muted-foreground leading-relaxed">Rudraksha are naturally textured seeds traditionally associated with Shiva and used as prayer beads. A single bead can be a devotional companion; a mala can help count mantra repetitions.</p><p className="mt-4 text-sm text-muted-foreground">Discuss bead type, size and your intended use with Parina. Availability, actual bead photographs and final pricing are confirmed on enquiry; this image is illustrative.</p><Button asChild className="mt-6"><a href={`${WHATSAPP}?text=${encodeURIComponent("Namaste, I would like guidance on Rudraksha beads or a mala. Please share available options, actual photos and prices.")}`}>Enquire about Rudraksha</a></Button></div></section>
    <section className="py-14"><h2 className="text-2xl text-primary">All 21 mukhi varieties</h2><p className="mt-3 text-sm text-muted-foreground max-w-3xl">Mukhi means the natural faces or lines marked on a bead. The deities and qualities below follow widely circulated devotional traditions, which differ from one another, and are not claims about any particular bead.</p>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rudraksha.map((r) => <article key={r.mukhi} className="rudraksha-card flex h-full flex-col border bg-card p-5">
          {rudrakshaRealPhotos[r.mukhi] && <img src={rudrakshaRealPhotos[r.mukhi]} alt={`${r.mukhi} Mukhi Rudraksha source photograph`} loading="lazy" width={600} height={600} className="w-full aspect-square object-contain rounded-lg mb-4" />}
          <span className="rudraksha-mukhi-badge font-display text-2xl text-primary" aria-hidden style={{ animationDelay: `${-(r.mukhi % 7) * 0.9}s` }}>{r.mukhi}</span>
          <h3 className="mt-4 text-base text-primary">{r.mukhi} Mukhi Rudraksha</h3>
          <p className="mt-1 text-sm text-gold">{r.deity}</p>
          <p className="mt-3 text-sm text-muted-foreground">{r.focus}</p>
          <p className="mt-2 text-xs text-muted-foreground flex-1">{r.note}</p>
          {(() => { const l = listingFor(r.mukhi); return l ? <><p className="mt-3 text-sm font-semibold text-primary">{l.priceInr ? `₹${l.priceInr.toLocaleString("en-IN")}` : "Price on request"}</p><AddToCartButton id={l.id} title={l.title} image={l.image} categorySlug="rudraksha" priceInr={l.priceInr} /></> : null; })()}
          <a className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-[0.15em] text-primary hover:text-gold" href={`${WHATSAPP}?text=${encodeURIComponent(rudrakshaEnquiry(r.mukhi))}`}>Enquire <ArrowRight size={14} /></a>
        </article>)}
      </div>
    </section>
    <section className="py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{rudrakshaFormats.map((f) => <div key={f.name} className="border-t pt-5"><h3 className="text-base text-primary">{f.name}</h3><p className="mt-2 text-sm text-muted-foreground">{f.text}</p></div>)}</section>
    <p className="text-xs text-muted-foreground border-y py-5">{RUDRAKSHA_NOTE}</p>
    <section className="py-14 grid md:grid-cols-3 gap-8">{[["Understanding mukhi", "Mukhi refers to the natural faces or divisions marked by lines on a bead. A five-mukhi bead has five such divisions. Appearance alone does not establish authenticity, origin or quality."], ["Five-mukhi & daily practice", "Five-mukhi Rudraksha is commonly used in Shaiva devotional practice. Choose a comfortable bead size or mala format for holding, wearing or counting prayer; specific associations vary by tradition."], ["What to ask before choosing", "Request clear photos of all sides, the stated mukhi count, size, any treatment and the thread or setting material. For a laboratory report, ask what it actually tests and confirm it matches the bead."]].map(([title, text]) => <div key={title} className="border-t pt-5"><h2 className="text-xl text-primary">{title}</h2><p className="mt-3 text-muted-foreground leading-relaxed">{text}</p></div>)}</section>
    <section className="border-y py-10 grid md:grid-cols-2 gap-10"><div><h2 className="text-2xl text-primary">A quiet beginning</h2><p className="mt-4 text-muted-foreground leading-relaxed">Sit comfortably and hold the bead or mala respectfully. Begin with a brief intention, then recite a prayer familiar to you. A common devotional salutation is:</p><p lang="hi" className="text-2xl mt-5 text-primary">ॐ नमः शिवाय</p><p className="mt-2">Oṃ namaḥ śivāya</p><p className="mt-4 text-sm text-muted-foreground">Repeat at a pace and count that feels comfortable, then close with gratitude. Follow your teacher’s guidance for formal rites and lineage-specific mantras.</p></div><div><h2 className="text-2xl text-primary">Care for your bead</h2><p className="mt-4 text-muted-foreground leading-relaxed">Keep beads clean and dry between uses. Gently remove dust with a soft brush; avoid detergents, perfumes, prolonged soaking and excessive heat. Ask about any treatment before applying oils. Check threads and settings regularly, and store in a clean cloth pouch.</p><p className="mt-4 text-sm text-muted-foreground">Rudraksha is presented here as a devotional object, with no guaranteed health or financial outcomes.</p><Button asChild variant="outline" className="mt-6"><Link to="/guidance">Explore devotional guidance</Link></Button></div></section>
    <details className="py-6 border-b"><summary className="cursor-pointer text-primary">Traditional context</summary><p className="mt-4 text-sm text-muted-foreground">Rudraksha appears in Shaiva devotional literature, including the <a href="https://www.vyasaonline.com/rudraksha-upanishad/" className="underline" target="_blank" rel="noreferrer">Rudraksha Jabala Upanishad</a>. Interpretations and wearing customs differ between traditions.</p></details>
  </div></SiteLayout>;
}
