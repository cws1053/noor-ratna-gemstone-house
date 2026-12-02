import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, Phone, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import logo from "@/assets/noor-ratna-logo.png";
import { PHONE, PHONE_DISPLAY, WHATSAPP } from "@/lib/gems";
import { Button } from "@/components/ui/button";
import { useCustomerSession } from "./CustomerSession";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { ParinaBrand } from "./ParinaBrand";
import { gemViewImages } from "@/lib/gem-views";
import { gemRealPhotos, gemRealVideos } from "@/lib/gem-photos";

const nav = [
  { to: "/", label: "Home" },
  { to: "/navratna", label: "Navratna" },
  { to: "/shop", label: "Shop" },
  { to: "/rudraksha", label: "Rudraksha" },
  { to: "/guidance", label: "Guidance" },
  { to: "/services", label: "Reports" },
  { to: "/kundli-report", label: "Kundli" },
  { to: "/store", label: "Store" },
  { to: "/healing", label: "Healing" },
  { to: "/consultation", label: "Consultation" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

function CartNavLink({ className }: { className?: string }) {
  const { count } = useCart();
  return (
    <Link
      to="/cart"
      className={className ?? "relative grid place-items-center rounded-full border h-10 w-10 text-primary hover:border-gold"}
      aria-label={count > 0 ? `Cart, ${count} items` : "Cart"}
    >
      <ShoppingBag size={18} />
      {count > 0 && (
        <span className="absolute -right-1 -top-1 min-w-[18px] rounded-full bg-gold px-1 text-[10px] font-semibold text-primary leading-[18px] text-center">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

export function SiteLayout({ children, showParinaBrand = true }: { children: ReactNode; showParinaBrand?: boolean }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { user, loading } = useCustomerSession();
  const navigate = useNavigate();
  const query = useQueryClient();
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (open) { setHidden(false); last = y; return; }
      setHidden(y > 120 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);
  async function signOut() { await query.cancelQueries(); query.clear(); await supabase.auth.signOut(); await navigate({ to: "/auth", replace: true }); }
  return (
    <div className="min-h-screen flex flex-col">
      <header className="site-header sticky top-0 z-40 backdrop-blur border-b border-gold/15" data-hidden={hidden}>
        <div className="mx-auto max-w-7xl grid grid-cols-[minmax(0,1fr)_auto] xl:flex items-center justify-between gap-4 px-5 h-20 xl:h-18">
          <Link to="/" className="flex min-w-0 items-center" aria-label="Noor Ratna home" onClick={() => setOpen(false)}>
            <div className="flex flex-col items-center min-w-0"><img src={logo} alt="Noor Ratna" width={120} height={50} className="h-12 w-28 object-contain shrink-0" /><span className="block text-xs text-muted-foreground leading-4">by Parina Agravval</span></div>
          </Link>
          <nav className="hidden xl:flex gap-3">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
                className="text-sm font-medium tracking-tight text-foreground/75 hover:text-primary"
                activeProps={{ className: "text-primary font-medium" }}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden xl:flex gap-2 items-center">
            <CartNavLink />
            <Button asChild variant="outline" className="rounded-full"><Link to={user ? "/account" : "/auth"}>{loading ? "Account" : user ? "My account" : "Sign in"}</Link></Button>
            <Button asChild variant="outline" className="rounded-full"><a href={WHATSAPP}>Chat</a></Button>
            {user && <Button variant="ghost" onClick={signOut}>Sign out</Button>}
          </div>
          <Button variant="ghost" size="icon" className="xl:hidden shrink-0" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Menu"} aria-controls="mobile-navigation" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav id="mobile-navigation" className="xl:hidden border-t bg-transparent px-5 py-3 flex flex-col max-h-[calc(100dvh-9rem)] overflow-y-auto">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="min-h-11 flex items-center border-b text-[17px] tracking-tight" activeOptions={{ exact: n.to === "/" }} activeProps={{ className: "text-primary font-medium" }}>
                {n.label}
              </Link>
            ))}
            <div className="mt-4 flex items-center gap-3">
              <CartNavLink className="relative grid place-items-center rounded-full border h-11 w-11 text-primary" />
              <Button asChild className="flex-1"><a href={WHATSAPP}>Consult Now</a></Button>
            </div>
            <Link className="min-h-11 flex items-center" to={user ? "/account" : "/auth"} onClick={() => setOpen(false)}>{user ? "My account" : "Sign in"}</Link>
            {user && <Button variant="outline" onClick={signOut}>Sign out</Button>}
          </nav>
        )}
      </header>
      <main className="flex-1">{children}{showParinaBrand ? <ParinaBrand /> : null}</main>
      <footer className="bg-maroon text-maroon-foreground mt-20">
        <div className="mx-auto max-w-7xl px-5 py-14 grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-2xl text-gold-gradient">Noor Ratna</p><p className="mt-2 text-sm">by Parina Agravval</p>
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
        <div className="border-t border-gold/30 text-center text-xs py-5"><div className="flex flex-wrap justify-center gap-5 mb-4"><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/refunds">Refunds</Link><Link to="/disclaimer">Disclaimer</Link></div><p className="opacity-70">© {new Date().getFullYear()} Noor Ratna by Parina Agravval. All rights reserved.</p></div>
      </footer>
      <div className="contact-actions fixed z-50 flex flex-col gap-3">
        <a href={`tel:+${PHONE}`} aria-label="Call" className="h-12 w-12 rounded-full bg-primary text-primary-foreground grid place-items-center shadow-gem"><Phone size={20} /></a>
        <a href={WHATSAPP} aria-label="WhatsApp" className="h-12 w-12 rounded-full bg-gold-gradient text-accent-foreground grid place-items-center shadow-gem"><MessageCircle size={20} /></a>
      </div>
    </div>
  );
}

export function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl text-primary">{title}</h2>
      <div className="mx-auto mt-4 h-px w-24 bg-gold-gradient" />
      {sub && <p className="mt-4 font-serif text-lg text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function GemCard({ g }: { g: import("@/lib/gems").Gem }) {
  return (
    <Link to="/navratna/$slug" params={{ slug: g.slug }} className="group block bg-card border rounded-lg overflow-hidden hover:shadow-gem transition-shadow">
      <div className="overflow-hidden aspect-square">
        <img src={g.image} alt={g.name} loading="lazy" width={816} height={816} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      {gemRealPhotos[g.slug]?.length ? <p className="text-xs text-primary py-2 text-center border-y">Real photos{gemRealVideos[g.slug] ? " · Close-up video" : ""}</p> : gemViewImages[g.slug] && <div className="catalogue-design-strip"><img src={gemViewImages[g.slug]} alt={`${g.name} side angle, ring and pendant design illustrations`} width={1536} height={512} loading="lazy" className="w-full aspect-[3/1] object-cover" /><p className="text-xs text-muted-foreground py-2 text-center">Stone · Ring · Pendant — illustrative designs</p></div>}
      <div className="gem-card-copy p-5 text-center">
        <p className="eyebrow">{g.planet}</p>
        <h3 className="mt-2 text-xl text-primary">{g.name}</h3>
        <p className="font-serif text-muted-foreground">{g.hindi} · {g.local}</p>
        <p className="gem-card-description mt-3 text-sm text-muted-foreground">{g.tagline}</p>
        <p className="gem-card-price mt-4 text-sm">From <span className="font-semibold text-primary">₹{g.price.toLocaleString("en-IN")}</span></p>
      </div>
    </Link>
  );
}
