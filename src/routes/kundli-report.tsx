import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { motion, AnimatePresence } from "motion/react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { TIERS, type Report, type Tier } from "@/utils/astrologyEngine";
import { searchCities } from "@/utils/cities";
import { BirthSchema } from "@/lib/kundli.shared";
import { createPaymentOrder, verifyPaymentAndGenerate } from "@/lib/kundli.functions";
import { downloadReportPdf } from "@/lib/report-pdf";
import { siteInfo } from "@/lib/site-info";
import { ReportPreview } from "@/components/report-preview";

export const Route = createFileRoute("/kundli-report")({
  staticData: { sitemap: true },
  component: KundliReportPage,
  head: () => ({
    meta: [
      { title: "Kundli, Numerology & Gemstone Report | Noor Ratna" },
      {
        name: "description",
        content:
          "Get an instant Vedic Kundli, Lo Shu numerology and personalised Navratna gemstone prescription PDF — from ₹199. Beej mantras, Rudraksha, Lal Kitab & dosha remedies.",
      },
      { property: "og:title", content: "AI Kundli, Numerology & Gemstone Report" },
      {
        property: "og:description",
        content:
          "Instant Vedic astrology, Lo Shu grid and lucky gemstone dossier delivered as a printable PDF.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

type RazorpayResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};
type PendingPayment = RazorpayResponse & { orderNo: string; tier: Tier; name: string };
type RazorpayCtor = new (options: Record<string, unknown>) => { open: () => void };

function loadRazorpay(): Promise<RazorpayCtor | null> {
  return new Promise((resolve) => {
    const w = window as unknown as { Razorpay?: RazorpayCtor };
    if (w.Razorpay) return resolve(w.Razorpay);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(w.Razorpay ?? null);
    s.onerror = () => resolve(null);
    document.body.appendChild(s);
  });
}

const empty = {
  name: "",
  gender: "",
  dob: "",
  tob: "",
  place: "",
  phone: "",
  email: "",
};

function KundliReportPage() {
  const [tier, setTier] = useState<Tier>("advance");
  const [form, setForm] = useState({ ...empty });
  const [placeQuery, setPlaceQuery] = useState("");
  const [showPlaces, setShowPlaces] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<{ report: Report; orderNo: string } | null>(null);
  const [pendingPayment, setPendingPayment] = useState<PendingPayment | null>(null);

  const startPayment = useServerFn(createPaymentOrder);
  const verify = useServerFn(verifyPaymentAndGenerate);
  const suggestions = useMemo(() => searchCities(placeQuery), [placeQuery]);
  const exactPlace = suggestions.some((city) => city.name.toLowerCase() === form.place.toLowerCase());

  const set = (k: keyof typeof empty, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function finishPaidReport(payment: PendingPayment) {
    const out = (await verify({
      data: {
        razorpay_order_id: payment.razorpay_order_id,
        razorpay_payment_id: payment.razorpay_payment_id,
        razorpay_signature: payment.razorpay_signature,
        orderNo: payment.orderNo,
      },
    })) as { report: Report; orderNo: string };
    setReport(out);
    setPendingPayment(null);
    downloadReportPdf(out.report, out.orderNo);
    return out;
  }

  function openWhatsAppFollowUp(orderNo: string, reportTier: Tier, name: string) {
    window.open(
      `https://wa.me/${siteInfo.phoneRaw}?text=${encodeURIComponent(
        `Namaste 🙏 I just purchased the ${TIERS[reportTier].label} (Order ${orderNo}) for ${name}. Please share my energised gemstone quote and muhurta.`,
      )}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  async function retryPaidReport() {
    if (!pendingPayment) return;
    setBusy(true);
    setError(null);
    try {
      const out = await finishPaidReport(pendingPayment);
      openWhatsAppFollowUp(out.orderNo, pendingPayment.tier, pendingPayment.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We could not finish your report yet. Please retry.");
    } finally {
      setBusy(false);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = BirthSchema.safeParse({ ...form, tier });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setBusy(true);
    try {
      const order = await startPayment({ data: parsed.data });
      const Razorpay = await loadRazorpay();
      if (!Razorpay) throw new Error("Could not load the payment window. Check your connection.");

      const rz = new Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: "INR",
        name: "Noor Ratna",
        description: TIERS[tier].label,
        order_id: order.orderId,
        prefill: { name: form.name, contact: form.phone, email: form.email || undefined },
        theme: { color: "#0c162e" },
        modal: { ondismiss: () => setBusy(false) },
        handler: async (res: RazorpayResponse) => {
          const payment: PendingPayment = { ...res, orderNo: order.orderNo, tier, name: form.name };
          setPendingPayment(payment);
          try {
            const out = await finishPaidReport(payment);
            openWhatsAppFollowUp(out.orderNo, tier, form.name);
          } catch (err) {
            setError(
              err instanceof Error
                ? err.message
                : "Payment succeeded, but we could not finish your report. Please retry below.",
            );
          } finally {
            setBusy(false);
          }
        },
      });
      rz.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setBusy(false);
    }
  }

  return (
    <div className="min-h-dvh bg-background">
      <SiteLayout>

      <main className="kundli-report-main mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 md:px-8 md:pt-8">
        {report ? (
          <ReportPreview
            report={report.report}
            orderNo={report.orderNo}
            onRestart={() => {
              setReport(null);
              setForm({ ...empty });
              setPlaceQuery("");
            }}
          />
        ) : (
          <>
            <motion.header
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <p className="text-[11px] uppercase tracking-[0.4em] text-gold/70">
                AI Jyotish · Numerology · Ratna Vidhan
              </p>
              <h1 className="text-gold-gradient mt-3 font-display text-3xl md:text-5xl">
                Your Personal Kundli & Gemstone Dossier
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground md:text-base">
                Computed from your exact birth coordinates with the Lahiri ayanamsa — Lagna,
                Nakshatra, Vimshottari dasha, Lo Shu grid and your prescribed Navratna, delivered as
                a royal printable PDF within seconds of payment.
              </p>
            </motion.header>

            {/* Tiers */}
            <section aria-label="Choose a report" className="mt-8 grid gap-3 sm:gap-5 md:grid-cols-3">
              {(Object.keys(TIERS) as Tier[]).map((t, i) => {
                const meta = TIERS[t];
                const active = tier === t;
                return (
                  <motion.button
                    key={t}
                    type="button"
                    onClick={() => setTier(t)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -6 }}
                    className={`relative min-h-36 overflow-hidden rounded-2xl border p-4 text-left transition sm:rounded-3xl sm:p-6 ${
                      active
                        ? "border-gold bg-[image:var(--gradient-gold)] text-ink shadow-[var(--shadow-gold)]"
                        : "border-gold/25 bg-surface text-foreground hover:border-gold/60"
                    }`}
                  >
                    {t === "advance" && (
                      <span className="absolute right-4 top-4 rounded-full bg-emerald-700 px-3 py-1 text-[10px] uppercase tracking-widest text-white">
                        Most chosen
                      </span>
                    )}
                    <p className="text-[10px] uppercase tracking-[0.3em] opacity-70">{meta.pages}</p>
                    <h2 className="mt-2 font-display text-lg leading-snug">{meta.label}</h2>
                    <p className="mt-3 font-display text-3xl">₹{meta.price}</p>
                    <p className="mt-3 text-xs leading-relaxed opacity-85">{meta.blurb}</p>
                    <span
                      className={`mt-5 inline-block rounded-full px-4 py-1.5 text-[11px] uppercase tracking-widest ${
                        active ? "bg-ink/15" : "border border-gold/40 text-gold"
                      }`}
                    >
                      {active ? "Selected ✓" : "Select"}
                    </span>
                  </motion.button>
                );
              })}
            </section>

            {/* Form */}
            <motion.form
              onSubmit={onSubmit}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mt-8 max-w-3xl rounded-2xl border border-gold/25 bg-surface p-4 shadow-[var(--shadow-deep)] sm:rounded-3xl sm:p-6 md:p-9"
            >
              <h2 className="font-display text-xl text-foreground">Birth Details</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Accuracy of birth time directly improves the Lagna and dasha precision.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <Field label="Full name *">
                  <input
                    className="k-input"
                    required
                    autoComplete="name"
                    autoCapitalize="words"
                    maxLength={80}
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="As per official records"
                  />
                </Field>
                <Field label="Gender">
                  <select
                    className="k-input"
                    value={form.gender}
                    onChange={(e) => set("gender", e.target.value)}
                  >
                    <option value="">—</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </Field>
                <Field label="Date of birth (DD/MM/YYYY) *">
                  <input
                    className="k-input"
                    required
                    autoComplete="bday"
                    type="date"
                    value={form.dob}
                    onChange={(e) => set("dob", e.target.value)}
                  />
                </Field>
                <Field label="Time of birth *">
                  <input
                    className="k-input"
                    required
                    type="time"
                    step={60}
                    value={form.tob}
                    onChange={(e) => set("tob", e.target.value)}
                  />
                </Field>
                <div className="relative md:col-span-2">
                  <Field label="Birth place (city) *">
                    <input
                      className="k-input"
                      required
                      value={placeQuery}
                      role="combobox"
                      aria-autocomplete="list"
                      aria-controls="kundli-city-suggestions"
                      aria-expanded={showPlaces && suggestions.length > 0}
                      aria-describedby="kundli-city-help"
                      onChange={(e) => {
                        setPlaceQuery(e.target.value);
                        set("place", e.target.value);
                        setShowPlaces(true);
                      }}
                      onFocus={() => setShowPlaces(true)}
                      onBlur={() => setTimeout(() => setShowPlaces(false), 220)}
                      placeholder="Start typing… e.g. Surat"
                      autoComplete="off"
                    />
                  </Field>
                  <p id="kundli-city-help" aria-live="polite" className="mt-1 text-xs text-muted-foreground">
                    {placeQuery.trim() && !exactPlace
                      ? "Select a matching city from the suggestions before continuing."
                      : "Choose the matching city from the list for accurate chart calculations."}
                  </p>
                  <AnimatePresence>
                    {showPlaces && suggestions.length > 0 && (
                      <motion.ul
                        id="kundli-city-suggestions"
                        role="listbox"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-xl border border-gold/30 bg-card p-1 shadow-xl"
                      >
                        {suggestions.map((c) => (
                          <li key={c.name}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={c.name === form.place}
                              onClick={() => {
                                setPlaceQuery(c.name);
                                set("place", c.name);
                                setShowPlaces(false);
                              }}
                              className="flex min-h-11 w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-gold/10"
                            >
                              <span>{c.name}</span>
                              <span className="text-[10px] text-muted-foreground">
                                GMT{c.tz >= 0 ? "+" : ""}
                                {c.tz}
                              </span>
                            </button>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
                <Field label="WhatsApp number *">
                  <input
                    className="k-input"
                    required
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </Field>
                <Field label="Email (optional)">
                  <input
                    className="k-input"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="you@example.com"
                  />
                </Field>
              </div>

              <div className="mt-6 flex flex-col items-start gap-2 rounded-2xl border border-gold/20 bg-background p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:p-5">
                <div>
                  <p className="font-display text-sm text-foreground">{TIERS[tier].label}</p>
                  <p className="text-xs text-muted-foreground">
                    {TIERS[tier].pages} · Instant PDF + WhatsApp follow-up
                  </p>
                </div>
                <p className="font-display text-2xl text-gold sm:text-3xl">₹{TIERS[tier].price}</p>
              </div>

              {error && (
                <div aria-live="polite" className="mt-4 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-accent">
                  <p>
                  {error}
                  </p>
                  {pendingPayment && (
                    <button
                      type="button"
                      onClick={retryPaidReport}
                      disabled={busy}
                      className="mt-3 min-h-11 rounded-full border border-current px-4 py-2 text-xs font-semibold disabled:opacity-60"
                    >
                      {busy ? "Retrying report…" : "Retry report generation"}
                    </button>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={busy || Boolean(pendingPayment)}
                className="mt-5 min-h-12 w-full rounded-2xl bg-[image:var(--gradient-gold)] px-4 py-3 font-display text-xs uppercase tracking-[0.1em] text-ink transition hover:brightness-105 disabled:opacity-60 sm:mt-6 sm:rounded-full sm:text-sm sm:tracking-[0.18em]"
              >
                {busy ? "Opening secure payment…" : `Pay ₹${TIERS[tier].price} & Generate Report`}
              </button>
              <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
                🔒 Secure Razorpay checkout · UPI, cards, netbanking · PDF downloads automatically
              </p>
            </motion.form>

            <p className="mx-auto mt-10 max-w-2xl text-center text-xs text-muted-foreground">
              Visiting our Surat showroom? Reports can also be generated and printed instantly at
              our in-store counter.
            </p>
          </>
        )}
      </main>

      </SiteLayout>
      <style>{`.k-input{width:100%;min-height:48px;border-radius:.85rem;border:1px solid color-mix(in oklab, var(--gold) 28%, transparent);background:var(--background);padding:.75rem .9rem;font-size:1rem;color:var(--foreground);outline:none}.k-input:focus{border-color:var(--gold);box-shadow:0 0 0 3px color-mix(in oklab, var(--gold) 18%, transparent)}`}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

