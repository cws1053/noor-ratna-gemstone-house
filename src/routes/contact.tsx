import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { SiteLayout, SectionTitle } from "@/components/site/SiteLayout";
import { PHONE, PHONE_DISPLAY, WHATSAPP } from "@/lib/gems";
import { importedPage } from "@/lib/catalog-import";

const STUDIO_ADDRESS = "Shop-9, 3rd Floor, Yogi Arced, Opp. Gruham Empayar, Kosad, Amroli, Surat 394107, Gujarat";

export const Route = createFileRoute("/contact")({ staticData: { sitemap: true },
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Contact Noor Ratna" },
      { name: "description", content: "Call, WhatsApp or email Noor Ratna for gemstone consultations and enquiries." },
      { property: "og:title", content: "Contact Noor Ratna" },
      { property: "og:description", content: "Get in touch with our gemstone experts." },
    ],
  }),
  component: () => {
  const legacy = importedPage("contact");
  return (
    <SiteLayout>
      <section className="mx-auto max-w-5xl px-5 py-16">
        <SectionTitle eyebrow="Get in Touch" title="Contact Us" sub={legacy?.body.match(/For gemstone consultation[^.]*\./)?.[0] ?? "We're happy to help you choose the right stone."} />
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { icon: Phone, t: "Call", v: PHONE_DISPLAY, href: `tel:+${PHONE}` },
            { icon: MessageCircle, t: "WhatsApp", v: "Chat with an expert", href: WHATSAPP },
            { icon: Mail, t: "Email", v: "hello@noorratna.com", href: "mailto:hello@noorratna.com" },
            { icon: MapPin, t: "Visit", v: STUDIO_ADDRESS, href: "https://maps.google.com/?q=Shop-9+Yogi+Arced+Kosad+Surat+394107" },
          ].map((c) => (
            <a key={c.t} href={c.href} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 border bg-card p-5 sm:p-7 hover:shadow-gem transition-shadow">
              <c.icon className="text-gold shrink-0" size={30} strokeWidth={1.3} />
              <div className="min-w-0"><p className="eyebrow">{c.t}</p><p className="mt-1 text-lg text-primary break-words">{c.v}</p></div>
            </a>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
  },
});
