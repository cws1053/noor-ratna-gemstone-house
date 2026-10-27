import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { queryOptions, useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { getAccount, saveProfile, downloadReport } from "@/lib/shop.functions";
import { siteMeta } from "@/lib/site-meta";
import { services } from "@/lib/services";
const accountOptions = queryOptions({ queryKey: ["account"], queryFn: () => getAccount() });
export const Route = createFileRoute("/_authenticated/account")({ staticData: { sitemap: false }, head: () => siteMeta("My account & reports", "Access your personal Noor Ratna reports, order status and profile."), loader: ({ context }) => context.queryClient.ensureQueryData(accountOptions), component: Account });
function Account() {
  const { data } = useSuspenseQuery(accountOptions); const [name, setName] = useState(data.profile?.display_name ?? ""); const [message, setMessage] = useState(""); const [busy, setBusy] = useState(false); const save = useServerFn(saveProfile); const download = useServerFn(downloadReport); const query = useQueryClient();
  return <SiteLayout><section className="max-w-6xl mx-auto px-5 py-14"><div className="flex flex-wrap justify-between gap-4"><div><p className="eyebrow">Your private space</p><h1 className="mt-3 text-3xl text-primary">My account & reports</h1></div>{data.isAdmin && <Button asChild variant="outline"><Link to="/admin">Administration</Link></Button>}</div>
    <form className="flex flex-wrap items-end gap-3 mt-8" onSubmit={async (e) => { e.preventDefault(); setBusy(true); try { await save({ data: { displayName: name } }); await query.invalidateQueries({ queryKey: ["account"] }); setMessage("Your name has been saved."); } catch (error) { setMessage(error instanceof Error ? error.message : "Unable to save."); } finally { setBusy(false); } }}><label>Your name<input className="form-field" value={name} required maxLength={120} onChange={(e) => setName(e.target.value)} /></label><Button disabled={busy}>Save name</Button></form>{message && <p role="status" className="mt-4">{message}</p>}
    <h2 className="text-2xl mt-12 text-primary">Your orders</h2>{data.orders.length === 0 ? <div className="py-12 border-y mt-6"><p>No purchases yet.</p><Button asChild variant="link" className="px-0 mt-3"><Link to="/services">Browse personal reports</Link></Button></div> : <div className="mt-6 space-y-4">{data.orders.map((order) => <article key={order.id} className="border p-5"><h3 className="text-lg text-primary">{services.find((s) => s.slug === order.service_slug)?.name ?? order.service_slug}</h3><p className="text-sm text-muted-foreground mt-2">Payment: {order.payment_status} · Report: {order.report_status} · Email: {order.email_status}</p><p className="mt-2">₹{(order.amount_paise / 100).toLocaleString("en-IN")}</p>{(order.reports ? [order.reports] : []).map((report) => <Button key={report.id} className="mt-4" onClick={async () => { try { const result = await download({ data: { id: report.id } }); window.location.assign(result.url); } catch (error) { setMessage(error instanceof Error ? error.message : "Download unavailable."); } }}>Download PDF</Button>)}</article>)}</div>}
  </section></SiteLayout>;
}