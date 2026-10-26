import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png.asset.json";
import { PHONE, PHONE_DISPLAY, WHATSAPP } from "@/lib/gems";
import { Button } from "@/components/ui/button";
import { useCustomerSession } from "./CustomerSession";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";

const nav = [
  { to: "/", label: "Home" },
  { to: "/navratna", label: "Navratna" },
  { to: "/services", label: "Reports" },
  { to: "/store", label: "Store" },
  { to: "/consultation", label: "Consultation" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { user, loading } = useCustomerSession();
  const navigate = useNavigate();
  const query = useQueryClient();
  async function signOut() { await query.cancelQueries(); query.clear(); await supabase.auth.signOut(); await navigate({ to: "/auth", replace: true }); }
  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-maroon text-maroon-foreground text-center text-xs tracking-[0.2em] uppercase py-2 px-4">
        Noor Ratna by Parina Agarwal · Gemstones & personal guidance
      </div>
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-5 h-20">
          <Link to="/" className="flex items-center">
            <div><img src={logo.url} alt="Noor Ratna" className="h-12 w-auto" /><span className="block text-xs text-primary text-center">by Parina Agarwal</span></div>
          </Link>
          <nav className="hidden xl:flex gap-5">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
                className="text-sm tracking-[0.15em] uppercase text-foreground/80 hover:text-primary"
                activeProps={{ className: "text-primary font-medium" }}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden xl:flex gap-2 items-center"><Button asChild variant="outline"><Link to={user ? "/account" : "/auth"}>{loading ? "Account" : user ? "My account" : "Sign in"}</Link></Button>{user && <Button variant="ghost" onClick={signOut}>Sign out</Button>}</div>
          <Button variant="ghost" size="icon" className="xl:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav className="xl:hidden border-t bg-background px-5 py-4 flex flex-col gap-4 max-h-[70dvh] overflow-y-auto">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="tracking-[0.15em] uppercase text-sm">
                {n.label}
              </Link>
            ))}
            <a href={WHATSAPP} className="btn-gold">Consult Now</a>
            <Link to={user ? "/account" : "/auth"} onClick={() => setOpen(false)}>{user ? "My account" : "Sign in"}</Link>
            {user && <Button variant="outline" onClick={signOut}>Sign out</Button>}
          </nav>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <footer className="bg-maroon text-maroon-foreground mt-20">
        <div className="mx-auto max-w-7xl px-5 py-14 grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-2xl text-gold-gradient">Noor Ratna</p><p className="mt-2 text-sm">by Parina Agarwal</p>
            <p className="mt-3 text-sm opacity-80 max-w-sm">Gemstones for a brighter life. Navratna gemstones, personal consultations, tarot and traditional guidance.</p>
          </div>
          <div>
            <p className="eyebrow mb-4">Explore</p>
            <ul className="space-y-2 text-sm opacity-90">
              {nav.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Reach Us</p>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href={`tel:+${PHONE}`}>{PHONE_DISPLAY}</a></li>
              <li><a href={WHATSAPP}>WhatsApp</a></li>
              <li>hello@noorratna.com</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gold/30 text-center text-xs py-5"><div className="flex flex-wrap justify-center gap-5 mb-4"><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/refunds">Refunds</Link><Link to="/disclaimer">Disclaimer</Link></div><p className="opacity-70">© {new Date().getFullYear()} Noor Ratna by Parina Agarwal. All rights reserved.</p></div>
      </footer>
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a href={`tel:+${PHONE}`} aria-label="Call" className="h-12 w-12 rounded-full bg-primary text-primary-foreground grid place-items-center shadow-gem"><Phone size={20} /></a>
        <a href={WHATSAPP} aria-label="WhatsApp" className="h-12 w-12 rounded-full bg-gold-gradient text-accent-foreground grid place-items-center shadow-gem"><MessageCircle size={20} /></a>
      </div>
    </div>
  );
}

export function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl md:text-4xl text-primary">{title}</h2>
      <div className="mx-auto mt-4 h-px w-24 bg-gold-gradient" />
      {sub && <p className="mt-4 font-serif text-lg text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function GemCard({ g }: { g: import("@/lib/gems").Gem }) {
  return (
    <Link to="/navratna/$slug" params={{ slug: g.slug }} className="group block bg-card border hover:shadow-gem transition-shadow">
      <div className="overflow-hidden aspect-square">
        <img src={g.image} alt={g.name} loading="lazy" width={816} height={816} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="p-5 text-center">
        <p className="eyebrow">{g.planet}</p>
        <h3 className="mt-2 text-xl text-primary">{g.name}</h3>
        <p className="font-serif text-muted-foreground">{g.hindi} · {g.local}</p>
        <p className="mt-3 text-sm text-muted-foreground">{g.tagline}</p>
        <p className="mt-4 text-sm">Starting <span className="font-semibold text-primary">₹{g.price.toLocaleString("en-IN")}</span></p>
      </div>
    </Link>
  );
}
