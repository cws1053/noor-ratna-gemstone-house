import { useState, useRef } from "react";
import { useServerFn } from "@tanstack/react-start";
import { queryOptions, useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { Download, FileText, Sparkles, Square, Mail, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { getStudio, prepareStudioReport, studioPDF, resumeStudioAI } from "@/lib/studio.functions";
import { studioInputSchema, studioServices, loShuLayout } from "@/lib/studio";
import { REPORT_DISCLAIMER } from "@/lib/services";
import { studioEmailDraft } from "@/lib/studio-email";
import { TarotSpreadPicker } from "@/components/site/TarotSpreadPicker";
import type { TarotCardPick } from "@/lib/tarot";

export const studioOptions = queryOptions({ queryKey: ["report-studio"], queryFn: () => getStudio() });
export function ReportStudio() {
  const { data } = useSuspenseQuery(studioOptions);
  const prepare = useServerFn(prepareStudioReport); const pdf = useServerFn(studioPDF); const resume = useServerFn(resumeStudioAI); const query = useQueryClient();
  const [service, setService] = useState("all-in-one"); const [includeTarot, setIncludeTarot] = useState(false); const [tarotCards, setTarotCards] = useState<TarotCardPick[]>([]); const [clientName, setClientName] = useState(""); const [busy, setBusy] = useState(false); const [message, setMessage] = useState(""); const [text, setText] = useState("");
  const chartServices = ["vedic-dossier", "astrology", "gemstone", "lal-kitab"];
  const [activeId, setActiveId] = useState(""); const [file, setFile] = useState<{ url: string; filename: string } | null>(null);
  const [emailOpen, setEmailOpen] = useState(false);
  const [recipient, setRecipient] = useState("");
  const controller = useRef<AbortController | null>(null);
  const selected = data.reports.find(report => report.id === activeId);
  const calculations = selected?.calculations;
  const grid = calculations && typeof calculations === "object" && !Array.isArray(calculations) ? calculations["grid"] : null;
  const counts = grid && typeof grid === "object" && !Array.isArray(grid) ? grid["counts"] : null;
  async function generate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage(""); setText(""); setFile(null);
    const form = new FormData(event.currentTarget);
    try {
      const tarotActive = service === "tarot" || (service === "all-in-one" && includeTarot);
      const input = studioInputSchema.parse({ service, clientName: form.get("clientName"), birthDate: form.get("birthDate") || "", mobile: form.get("mobile") || "", question: form.get("question") || "", candidates: String(form.get("candidates") || "").split("\n").map(name => name.trim()).filter(Boolean), chartText: form.get("chartText") || "", gender: form.get("gender") || "male", birthTime: form.get("birthTime") || "", birthPlace: form.get("birthPlace") || "", lat: form.get("lat") ? Number(form.get("lat")) : undefined, lon: form.get("lon") ? Number(form.get("lon")) : undefined, tz: form.get("tz") ? Number(form.get("tz")) : 5.5, cards: tarotActive ? tarotCards : [], includeTarot: service === "all-in-one" && includeTarot, consent: form.get("consent") === "on" });
      const draft = await prepare({ data: input }); setActiveId(draft.id);
      const session = await supabase.auth.getSession();
      if (!session.data.session) throw new Error("Please sign in again.");
      controller.current = new AbortController();
      const response = await fetch("/api/studio-generate", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.data.session.access_token}` }, body: JSON.stringify(draft), signal: controller.current.signal });
      if (!response.ok) { const error = await response.json(); throw new Error(error.error ?? "Report generation failed."); }
      if (!response.body) throw new Error("No report stream was received.");
      const reader = response.body.getReader(); const decoder = new TextDecoder(); let pending = "";
      while (true) {
        const chunk = await reader.read(); if (chunk.done) break;
        pending += decoder.decode(chunk.value, { stream: true });
        const lines = pending.split("\n"); pending = lines.pop() ?? "";
        for (const line of lines) {
          if (!line) continue; const event = JSON.parse(line);
          if (event.type === "text") setText(previous => previous + event.text);
          if (event.type === "status") setMessage(event.message);
          if (event.type === "error") throw new Error(event.error);
          if (event.type === "done") setMessage("Report saved privately.");
        }
      }
    } catch (error) { setMessage(error instanceof Error && error.name === "AbortError" ? "Generation stopped." : error instanceof Error ? error.message : "Unable to generate report."); }
    finally { setBusy(false); controller.current = null; await query.invalidateQueries({ queryKey: ["report-studio"] }); }
  }
  async function preparePDF() {
    if (!activeId) return; setBusy(true);
    try { const result = await pdf({ data: { id: activeId } }); if (file) URL.revokeObjectURL(file.url); const bytes = Uint8Array.from(atob(result.base64), c => c.charCodeAt(0)); setFile({ url: URL.createObjectURL(new Blob([bytes], { type: "application/pdf" })), filename: result.filename }); setMessage("PDF ready to download."); }
    catch (error) { setMessage(error instanceof Error ? error.message : "PDF unavailable."); } finally { setBusy(false); }
  }
  return <div className="mt-8 min-w-0">
    <div className="flex flex-wrap justify-between gap-4 items-start border-b pb-6"><div><p className="eyebrow">Parina’s private workspace</p><h2 className="text-2xl text-primary mt-2">Report Studio</h2></div><span className="text-sm text-muted-foreground">Private · Built-in report engine</span></div>
    {data.access?.paused && <div className="border-l-2 border-gold pl-4 my-6"><p>{data.access.reason}</p>{data.access.requires !== "provider_access" && <Button variant="outline" className="mt-3" onClick={async () => { try { await resume(); await query.invalidateQueries({ queryKey: ["report-studio"] }); } catch (error) { setMessage(error instanceof Error ? error.message : "Unable to resume."); } }}><RefreshCw/>Resume after fixing access</Button>}</div>}
    <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-10 mt-7">
      <form className="space-y-5 min-w-0" onSubmit={generate}>
        <label className="block text-sm">Report type<select className="form-field" value={service} onChange={e => setService(e.target.value)} disabled={busy}>{studioServices.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label>
        <label className="block text-sm">Client name<input name="clientName" className="form-field" required maxLength={120} value={clientName} onChange={e => setClientName(e.target.value)}/></label>
        {!["tarot", "chart-interpretation", "name-numerology", "mobile-numerology"].includes(service) && <label className="block text-sm">Birth date<input type="date" name="birthDate" className="form-field" required={!chartServices.includes(service) || service !== "gemstone"}/></label>}
        {chartServices.includes(service) && <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">Birth time{service !== "gemstone" && " · required for chart"}<input type="time" name="birthTime" className="form-field" required={service !== "gemstone"}/></label>
          <label className="block text-sm">Gender<select name="gender" className="form-field"><option value="male">Male</option><option value="female">Female</option></select></label>
          <label className="block text-sm sm:col-span-2">Birth place (city)<input name="birthPlace" placeholder="Surat, Gujarat" className="form-field"/></label>
          <label className="block text-sm">Latitude (optional)<input name="lat" inputMode="decimal" placeholder="21.1702" className="form-field"/></label>
          <label className="block text-sm">Longitude (optional)<input name="lon" inputMode="decimal" placeholder="72.8311" className="form-field"/></label>
          <label className="block text-sm">Time zone (hours from GMT)<input name="tz" inputMode="decimal" defaultValue="5.5" className="form-field"/></label>
          {service === "gemstone" && <p className="text-xs text-muted-foreground sm:col-span-2">Add birth time and place for a chart-based stone; birth date alone gives a life-path gemstone suggestion.</p>}
        </div>}
        {!["tarot", "chart-interpretation", "name-numerology", "lo-shu"].includes(service) && <label className="block text-sm">Mobile number · 10 digits<input name="mobile" type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} required={service === "mobile-numerology"} className="form-field"/></label>}
        {["name-change", "all-in-one"].includes(service) && <label className="block text-sm">Preferred name spellings · one per line{service === "all-in-one" ? " · optional" : ""}<textarea name="candidates" className="form-field" rows={4} required={service === "name-change"} maxLength={1500}/></label>}
        {["chart-interpretation", "all-in-one"].includes(service) && <label className="block text-sm">Existing chart details and calculation source{service === "all-in-one" ? " · optional" : ""}<textarea name="chartText" className="form-field" rows={6} required={service === "chart-interpretation"} minLength={80} maxLength={18000}/><span className="text-xs text-muted-foreground">Practitioner supplied; not independently verified.</span></label>}
        {service === "all-in-one" && <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={includeTarot} onChange={event => { setIncludeTarot(event.target.checked); if (!event.target.checked) setTarotCards([]); }} disabled={busy}/>Include universal six-card tarot spread</label>}
        {(service === "tarot" || (service === "all-in-one" && includeTarot)) && <TarotSpreadPicker value={tarotCards} onChange={setTarotCards} clientSeed={`${clientName}|${service}`} disabled={busy}/>}
        <label className="block text-sm">Consultation question<textarea name="question" className="form-field" rows={3} maxLength={3000}/></label>
        <label className="flex items-start gap-3 text-sm"><input type="checkbox" name="consent" required className="mt-1"/><span>The client has agreed to the use of these details for the report.</span></label>
        <div className="flex gap-3 flex-wrap"><Button disabled={busy || Boolean(data.access?.paused)} type="submit"><Sparkles/>{busy ? "Preparing…" : "Generate detailed report"}</Button>{busy && controller.current && <Button type="button" variant="outline" onClick={() => controller.current?.abort()}><Square/>Stop</Button>}</div>
        <p className="text-xs text-muted-foreground">Reports are written by the built-in engine — no credits used.</p>
        <div className="border-y py-4 text-sm text-muted-foreground"><p className="text-primary">Vedic chart reports</p><p className="mt-2">Complete astrology, Lal Kitab and chart-based gemstone reports use the Lahiri sidereal engine when birth time and place are provided.</p></div>
      </form>
      <div className="min-w-0"><div className="flex flex-wrap gap-3 items-center justify-between border-b pb-4"><h3 className="text-xl text-primary">Report preview</h3><div className="flex flex-wrap gap-2">{selected?.status === "ready" && <Button variant="outline" disabled={busy} onClick={preparePDF}><FileText/>Prepare PDF</Button>}{file && <Button asChild><a href={file.url} download={file.filename}><Download/>Download PDF</a></Button>}<Button variant="outline" disabled={busy || selected?.status !== "ready"} aria-expanded={emailOpen} onClick={() => setEmailOpen(open => !open)}><Mail/>Share by email</Button></div></div>
        {emailOpen && selected?.status === "ready" && <form className="border-b py-5 space-y-3" onSubmit={event => {
          event.preventDefault();
          if (!file) { setMessage("Prepare and download the PDF before opening your email draft."); return; }
          try {
            const title = studioServices.find(item => item.slug === selected.service)?.name ?? selected.service;
            window.location.href = studioEmailDraft(recipient, selected.client_name, title);
            setMessage("Email draft opened. Attach the downloaded PDF before sending; no email has been sent automatically.");
          } catch { setMessage("Please enter a valid client email address."); }
        }}>
          <label className="block text-sm">Client email<input type="email" required maxLength={254} className="form-field" value={recipient} onChange={event => setRecipient(event.target.value)} /></label>
          <p className="text-sm text-muted-foreground">Download the PDF, then attach it to your email draft. Direct sending awaits sender-domain setup.</p>
          <Button variant="outline" type="submit" disabled={!file || busy}><Mail/>Open email draft</Button>
        </form>}
        {message && <p role="status" className="text-sm text-primary mt-4">{message}</p>}
        {text || selected?.report_text ? <div className="mt-6 whitespace-pre-wrap text-sm leading-7 break-words">{text || selected?.report_text}</div> : <div className="py-16 border-b text-muted-foreground text-sm">No report selected.</div>}
        {counts && typeof counts === "object" && !Array.isArray(counts) && <div className="mt-7"><h4 className="text-primary mb-3">Lo Shu birth-date grid</h4><div className="grid grid-cols-3 w-60 max-w-full aspect-square border" aria-label="Lo Shu grid">{loShuLayout.flat().map(n => <div key={n} className="border flex flex-col justify-center items-center"><span className="text-xs text-muted-foreground">{n}</span><span className="text-xl text-primary">{String(n).repeat(typeof counts[String(n)] === "number" ? Number(counts[String(n)]) : 0) || "—"}</span></div>)}</div></div>}
        {selected?.calculations && <details className="mt-6 border-y py-4"><summary className="text-primary cursor-pointer">Calculation record</summary><pre className="text-xs whitespace-pre-wrap break-words mt-4">{JSON.stringify(selected.calculations, null, 2)}</pre></details>}
      </div>
    </div>
    <div className="mt-12 border-t pt-7"><h3 className="text-xl text-primary">Private report history</h3><div className="mt-4 divide-y">{data.reports.length === 0 && <p className="text-sm text-muted-foreground py-5">No saved reports yet.</p>}{data.reports.map(report => <Button key={report.id} variant="ghost" className="w-full h-auto py-4 justify-between whitespace-normal gap-4" onClick={() => { setActiveId(report.id); setText(""); if (file) URL.revokeObjectURL(file.url); setFile(null); setEmailOpen(false); setRecipient(""); setMessage(report.safe_error ?? ""); }}><span className="text-left">{report.client_name}<span className="block text-xs text-muted-foreground mt-1">{studioServices.find(item => item.slug === report.service)?.name} · {new Date(report.created_at).toLocaleDateString("en-IN")}</span></span><span className="text-xs">{report.status}</span></Button>)}</div></div>
    <p className="text-xs text-muted-foreground mt-8 border-t pt-5">{REPORT_DISCLAIMER}</p>
  </div>;
}