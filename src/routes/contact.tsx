import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { SiteLayout, SectionTitle } from "@/components/site/SiteLayout";
import { PHONE, PHONE_DISPLAY, WHATSAPP } from "@/lib/gems";

export const Route = createFileRoute("/contact")({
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
  component: () => (
    <SiteLayout>
      <section className="mx-auto max-w-5xl px-5 py-16">
        <SectionTitle eyebrow="Get in Touch" title="Contact Us" sub="We're happy to help you choose the right stone." />
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { icon: Phone, t: "Call", v: PHONE_DISPLAY, href: `tel:+${PHONE}` },
            { icon: MessageCircle, t: "WhatsApp", v: "Chat with an expert", href: WHATSAPP },
            { icon: Mail, t: "Email", v: "hello@noorratna.com", href: "mailto:hello@noorratna.com" },
            { icon: MapPin, t: "Visit", v: "Showroom address coming soon", href: undefined },
          ].map((c) => (
            <a key={c.t} href={c.href} className="flex items-center gap-5 border bg-card p-7 hover:shadow-gem transition-shadow">
              <c.icon className="text-gold" size={30} strokeWidth={1.3} />
              <div><p className="eyebrow">{c.t}</p><p className="mt-1 text-lg text-primary">{c.v}</p></div>
            </a>
          ))}
        </div>
      </section>
    </SiteLayout>
  ),
});
