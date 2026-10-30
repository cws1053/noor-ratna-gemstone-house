// Vedic Astrology & Gemstone Dossier PDF — Noor Ratna by Parina Agravval styling (royal blue, emerald, gold, ivory).
import { PDFDocument, rgb, degrees, type PDFPage, type PDFFont } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import fontBase64 from "@/assets/fonts/report-sans.base64.txt?raw";
import consultBase64 from "@/assets/parina-consult-aura.base64.txt?raw";
import logoBase64 from "@/assets/report-logo.base64.txt?raw";
import { BRAND, REPORT_DISCLAIMER } from "./services";
import { PHONE_DISPLAY } from "./gems";
import { loShuLayout } from "./studio";
import type { Dossier } from "./vedic-dossier";

const C = { blue: rgb(0.06, 0.16, 0.3), emerald: rgb(0.06, 0.36, 0.27), gold: rgb(0.73, 0.56, 0.16), ivory: rgb(0.99, 0.98, 0.94), cream: rgb(0.97, 0.94, 0.86), mist: rgb(0.92, 0.95, 0.93), violet: rgb(0.1, 0.05, 0.15), lilac: rgb(0.85, 0.78, 0.93), white: rgb(1, 1, 1) };
const bytes = (b64: string) => Uint8Array.from(atob(b64.trim()), c => c.charCodeAt(0));
type Row = { id?: string; client_name: string; calculations: unknown; created_at: string };

export async function makeDossierPDF(report: Row) {
  const d = report.calculations as Dossier;
  const doc = await PDFDocument.create(); doc.registerFontkit(fontkit);
  const font: PDFFont = await doc.embedFont(bytes(fontBase64), { subset: true });
  const logo = await doc.embedPng(bytes(logoBase64)), consult = await doc.embedJpg(bytes(consultBase64));
  doc.setTitle(`Vedic Astrology & Gemstone Dossier · ${report.client_name} · ${BRAND}`); doc.setAuthor(BRAND);
  const W = 595.28, H = 841.89, M = 44, CW = W - M * 2, BOTTOM = 78;
  let page: PDFPage = doc.addPage([W, H]); let y = 0;
  const tw = (t: string, s: number) => font.widthOfTextAtSize(t, s);
  function decorate() {
    page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: C.ivory });
    page.drawText(BRAND, { x: 110, y: 330, size: 24, font, color: C.gold, opacity: 0.06, rotate: degrees(28) });
    page.drawRectangle({ x: 0, y: 772, width: W, height: 70, color: C.violet });
    page.drawRectangle({ x: 0, y: 770, width: W, height: 2, color: C.gold });
    const lh = 34, lw = lh * logo.width / logo.height;
    page.drawImage(logo, { x: M, y: 796, width: lw, height: lh });
    const by = "by Parina Agravval"; page.drawText(by, { x: M + (lw - tw(by, 8.5)) / 2, y: 783, size: 8.5, font, color: C.lilac });
    let mx = W - M; for (const item of ["HEALING", "TAROT", "NUMEROLOGY", "GEMSTONES"]) { mx -= tw(item, 8.5); page.drawText(item, { x: mx, y: 806, size: 8.5, font, color: C.ivory }); mx -= 16; }
    const tag = "Gemstones · Numerology · Tarot · Healing  |  noorratna.com  |  " + PHONE_DISPLAY;
    page.drawText(tag, { x: W - M - tw(tag, 7.5), y: 786, size: 7.5, font, color: C.gold });
    y = 745;
  }
  const newPage = () => { page = doc.addPage([W, H]); decorate(); };
  const ensure = (h: number) => { if (y - h < BOTTOM) newPage(); };
  function wrap(t: string, s: number, mw: number) {
    const out: string[] = []; let line = "";
    for (const w of t.split(/\s+/).filter(Boolean)) { if (line && tw(`${line} ${w}`, s) > mw) { out.push(line); line = w; } else line = line ? `${line} ${w}` : w; }
    if (line) out.push(line); return out;
  }
  function text(t: string, s = 11, color = C.blue, indent = 0, gap = 6) {
    const lines = wrap(t, s, CW - indent);
    for (const l of lines) { ensure(s * 1.5); page.drawText(l, { x: M + indent, y, size: s, font, color }); y -= s * 1.5; }
    y -= gap;
  }
  function bullets(items: string[], s = 10.5) { for (const i of items) { ensure(16); page.drawCircle({ x: M + 5, y: y + 3.5, size: 2, color: C.gold }); text(i, s, C.blue, 14, 3); } y -= 4; }
  function heading(t: string) { ensure(70); y -= 6; page.drawText(t, { x: M, y, size: 15, font, color: C.emerald }); y -= 7; page.drawRectangle({ x: M, y, width: 60, height: 1.5, color: C.gold }); y -= 18; }
  function sub(t: string) { ensure(40); page.drawText(t, { x: M, y, size: 12, font, color: C.blue }); y -= 18; }
  function table(head: string[], rows: string[][], widths: number[], s = 9.5) {
    const total = widths.reduce((a, b) => a + b, 0), ws = widths.map(w => w / total * CW);
    const drawRow = (cells: string[], isHead: boolean, zebra: boolean) => {
      const lines = cells.map((c, i) => wrap(c, s, ws[i]! - 10));
      const h = Math.max(...lines.map(l => l.length)) * s * 1.35 + 9;
      if (y - h < BOTTOM) { newPage(); if (!isHead) drawRow(head, true, false); }
      page.drawRectangle({ x: M, y: y - h, width: CW, height: h, color: isHead ? C.blue : zebra ? C.cream : C.white, borderColor: C.gold, borderWidth: 0.4 });
      let x = M; lines.forEach((l, i) => { l.forEach((ln, j) => page.drawText(ln, { x: x + 5, y: y - 12 - j * s * 1.35, size: s, font, color: isHead ? C.ivory : cells[i] === "RUNNING NOW" ? C.emerald : C.blue })); x += ws[i]!; });
      y -= h;
    };
    ensure(60); drawRow(head, true, false); rows.forEach((r, i) => drawRow(r, false, i % 2 === 1)); y -= 14;
  }
  function cards(items: [string, string][], cols = 2) {
    const cw = (CW - (cols - 1) * 10) / cols, ch = 46;
    for (let i = 0; i < items.length; i += cols) {
      ensure(ch + 10);
      items.slice(i, i + cols).forEach(([label, value], j) => {
        const x = M + j * (cw + 10);
        page.drawRectangle({ x, y: y - ch, width: cw, height: ch, color: C.mist, borderColor: C.emerald, borderWidth: 0.7 });
        page.drawRectangle({ x, y: y - ch, width: 3, height: ch, color: C.gold });
        page.drawText(label.toUpperCase(), { x: x + 12, y: y - 16, size: 7.5, font, color: C.emerald });
        const vs = Math.min(12, (cw - 20) / Math.max(1, tw(value, 1)));
        page.drawText(value, { x: x + 12, y: y - 34, size: vs, font, color: C.blue });
      });
      y -= ch + 10;
    }
    y -= 6;
  }
  const c = d.client, n = d.numerology, g = d.gemstone;
  const dob = c.birthDate.split("-").reverse().join("/"), issued = report.created_at.slice(0, 10).split("-").reverse().join("/");
  const ref = `NR-${report.created_at.slice(0, 10).replace(/-/g, "")}-${(report.id ?? "").slice(0, 5).toUpperCase()}`;

  // Cover + summary
  decorate();
  page.drawRectangle({ x: M, y: 610, width: CW, height: 118, color: C.blue });
  page.drawRectangle({ x: M + 5, y: 615, width: CW - 10, height: 108, borderColor: C.gold, borderWidth: 0.8 });
  const t1 = "VEDIC ASTROLOGY & GEMSTONE DOSSIER"; page.drawText(t1, { x: (W - tw(t1, 9)) / 2, y: 704, size: 9, font, color: C.gold });
  page.drawText(report.client_name, { x: (W - tw(report.client_name, 24)) / 2, y: 668, size: 24, font, color: C.ivory });
  const meta = `${dob}  |  ${c.birthTime}  |  ${c.birthPlace}`; page.drawText(meta, { x: (W - tw(meta, 10.5)) / 2, y: 640, size: 10.5, font, color: C.lilac });
  y = 588; heading("Report Summary");
  cards([["Report", "Complete Dossier with Remedies"], ["Reference", ref], ["Lagna (Ascendant)", d.core.lagna], ["Rashi (Moon sign)", d.core.rashi], ["Nakshatra", `${d.core.nakshatra} (Pada ${d.core.pada})`], ["Mulank / Bhagyank", `${n.mulank} / ${n.bhagyank}`], ["Lucky gemstone", `${g.name.split(" (")[0]} — ${g.weight.split(" (")[0]}`], ["Issued on", issued]]);
  text(d.summary, 11, C.blue, 0, 10);

  heading("1. Birth Details Summary");
  table(["Particular", "Detail"], [["Full Name", report.client_name], ["Gender", c.gender === "male" ? "Male" : "Female"], ["Date of Birth", dob], ["Time of Birth", c.birthTime], ["Place of Birth", c.birthPlace], ["Latitude / Longitude", `${c.lat} / ${c.lon}`], ["Time Zone", `GMT ${c.tz >= 0 ? "+" : ""}${c.tz}`], ["Ayanamsa (Lahiri)", c.ayanamsa], ["Sun Sign (Sidereal)", d.core.sunSign], ["Nakshatra Lord", d.core.nakshatraLord], ["Rashi Lord", d.core.rashiLord], ["Lagna Lord", d.core.lagnaLord]], [1, 1.6]);

  heading("2. Kundli Chart & Planetary Positions");
  // North-Indian diamond chart
  ensure(250); const S = 230, cx = M + S / 2, top = y, mid = top - S / 2;
  const P = { tl: [M, top], tr: [M + S, top], bl: [M, top - S], br: [M + S, top - S], t: [cx, top], b: [cx, top - S], l: [M, mid], r: [M + S, mid] } as const;
  page.drawRectangle({ x: M, y: top - S, width: S, height: S, color: C.cream, borderColor: C.gold, borderWidth: 1.2 });
  const line = (a: readonly number[], b: readonly number[]) => page.drawLine({ start: { x: a[0]!, y: a[1]! }, end: { x: b[0]!, y: b[1]! }, color: C.gold, thickness: 1 });
  line(P.tl, P.br); line(P.tr, P.bl); line(P.t, P.l); line(P.l, P.b); line(P.b, P.r); line(P.r, P.t);
  const q = S / 4, centres: [number, number][] = [[cx, mid + q], [cx - q, top - q / 2.2], [M + q / 2.2, mid + q], [cx - q, mid], [M + q / 2.2, mid - q], [cx - q, top - S + q / 2.2], [cx, mid - q], [cx + q, top - S + q / 2.2], [M + S - q / 2.2, mid - q], [cx + q, mid], [M + S - q / 2.2, mid + q], [cx + q, top - q / 2.2]];
  d.houses.forEach((h, i) => {
    const [hx, hy] = centres[i]!; const signNo = String(((["Mesha", "Vrishabha", "Mithuna", "Karka", "Simha", "Kanya", "Tula", "Vrischika", "Dhanu", "Makara", "Kumbha", "Meena"].indexOf(h.sign.split(" ")[0]!)) + 1));
    page.drawText(signNo, { x: hx - tw(signNo, 7) / 2, y: hy + 9, size: 7, font, color: C.gold });
    h.planets.forEach((p, j) => page.drawText(p, { x: hx - tw(p, 8.5) / 2, y: hy - 3 - j * 10, size: 8.5, font, color: i === 0 ? C.emerald : C.blue }));
  });
  page.drawText("Asc", { x: cx - tw("Asc", 7) / 2, y: mid + q + 22, size: 7, font, color: C.emerald });
  const sx = M + S + 22; let sy = top - 10;
  for (const [k, v] of [["Lagna", d.core.lagna], ["Lagna degree", `${d.core.lagnaDegree}°`], ["Rashi", d.core.rashi], ["Nakshatra", `${d.core.nakshatra} · Pada ${d.core.pada}`], ["Chart style", "North Indian, whole-sign houses"], ["Numbers in houses", "Sign numbers (1 = Mesha)"]] as const) {
    page.drawText(k.toUpperCase(), { x: sx, y: sy, size: 7.5, font, color: C.emerald }); page.drawText(v, { x: sx, y: sy - 13, size: 10.5, font, color: C.blue }); sy -= 36;
  }
  y = top - S - 22;
  sub("Planetary Table (Sidereal / Lahiri)");
  table(["Planet", "Sign", "Deg", "House", "Nakshatra", "Motion"], d.planets.map(p => [p.name, p.sign.split(" ")[0]!, p.degree, String(p.house), `${p.nakshatra} (${p.pada})`, p.motion]), [1, 1.2, 0.7, 0.7, 1.9, 0.8]);
  sub("Yogas Detected"); bullets(d.yogas);
  sub("Vimshottari Mahadasha Timeline");
  table(["Mahadasha", "Years", "From", "To", "Status"], d.dasha.map(x => [x.planet, String(x.years), x.from, x.to, x.running ? "RUNNING NOW" : ""]), [1.1, 0.6, 1.1, 1.1, 1.1]);

  heading("3. Numerology & Lo Shu Grid");
  cards([["Driver / Mulank", String(n.mulank)], ["Conductor / Bhagyank", String(n.bhagyank)], ["Name number", `${n.nameNumber} (compound ${n.nameCompound})`], ["Kua number", String(n.kua)], ["Ruling planet", n.rulingPlanet], ["Lucky days", n.luckyDays], ["Lucky numbers", n.luckyNumbers], ["Lucky colours", n.luckyColours]]);
  text(n.driver); text(n.conductor); text(n.name);
  sub("Lo Shu Grid (3 x 3)"); ensure(170);
  const cell = 52, gx = M, gTop = y;
  loShuLayout.forEach((row, r) => row.forEach((num, col) => {
    const x = gx + col * cell, by = gTop - (r + 1) * cell, cnt = d.grid.counts[num] ?? 0;
    page.drawRectangle({ x, y: by, width: cell, height: cell, color: cnt ? C.mist : C.white, borderColor: C.gold, borderWidth: 0.8 });
    page.drawText(String(num), { x: x + 5, y: by + cell - 11, size: 7, font, color: C.gold });
    const v = cnt ? String(num).repeat(Math.min(cnt, 5)) : "—"; page.drawText(v, { x: x + (cell - tw(v, 15)) / 2, y: by + 17, size: 15, font, color: C.blue });
  }));
  const nx = gx + cell * 3 + 20; let ny = gTop - 14;
  for (const l of wrap(`Numbers present: ${d.grid.present.join(", ")}. Missing numbers: ${d.grid.missing.join(", ") || "none"}. Missing numbers indicate karmic lessons that the gemstone and mantra remedies below are designed to balance.`, 10.5, CW - cell * 3 - 20)) { page.drawText(l, { x: nx, y: ny, size: 10.5, font, color: C.blue }); ny -= 16; }
  y = gTop - cell * 3 - 20;
  sub("Analysis of the 8 Planes");
  table(["Plane", "Numbers", "Status", "Meaning"], d.planes.map(p => [p.plane, p.numbers, p.status, p.meaning]), [1.3, 0.7, 0.7, 2.4]);

  heading("4. Gemstone Prescription");
  ensure(150);
  page.drawRectangle({ x: M, y: y - 44, width: CW, height: 44, color: C.blue });
  page.drawText("PRIMARY LUCKY NAVRATNA", { x: M + 14, y: y - 16, size: 8, font, color: C.gold });
  page.drawText(g.name, { x: M + 14, y: y - 35, size: 17, font, color: C.ivory }); y -= 54;
  cards([["Planet", g.planet], ["Weight", g.weight], ["Metal", g.metal[0]!.toUpperCase() + g.metal.slice(1)], ["Finger", g.finger[0]!.toUpperCase() + g.finger.slice(1)], ["Day", g.day], ["Time", g.time]], 3);
  text(`Why this stone: ${g.why} Your Mulank ${n.mulank} (${n.rulingPlanet}) adds its own support to this energy.`);
  text(`Activation Beej Mantra: ${g.mantra} — recite ${g.japa} times before first wear, then 108 times daily.`, 11, C.emerald);
  text("Shop certified gemstones: noorratna.com/store", 9.5);
  sub("Secondary Uparatna Support");
  table(["Stone", "Planet", "Weight", "Metal", "Finger", "Day"], [[d.support.name, d.support.planet, d.support.weight ?? "", d.support.metal, d.support.finger, d.support.day]], [1.4, 0.8, 1.1, 1.1, 1, 0.8]);
  text(`${d.support.why} Mantra: ${d.support.mantra}`);
  if (d.avoid.length) { sub("Stones To Avoid"); bullets(d.avoid); }

  heading("5. Remedies — Complete Dossier");
  sub("Beej Mantras"); bullets(d.remedies.mantras);
  sub("Fasting (Vrat) Discipline"); bullets(d.remedies.fasting);
  sub("Charity (Daan)"); bullets(d.remedies.charity);

  heading("6. Rudraksha Prescription");
  table(["Mukhi", "Bead", "Benefit"], d.rudraksha.map(r => [String(r.mukhi), `${r.mukhi} Mukhi Rudraksha`, r.benefit]), [0.5, 1.4, 2.6]);
  bullets(d.rudraksha.map(r => `${r.mukhi} Mukhi Rudraksha: energise with 108 japa on ${r.day}; wear in red thread or silver capping.`));
  sub("Yantra Guidelines"); bullets(d.yantra);
  sub("Vastu Directional Alignment"); bullets(d.vastu);

  heading("7. Dosha Analysis & Parihar");
  table(["Dosha", "Status", "Observation"], d.doshas.map(x => [x.name, x.present ? "Present" : "Not present", x.note]), [1.4, 0.8, 2.6]);
  bullets(d.doshas.map(x => `${x.name} parihar: ${x.parihar}`));

  heading("8. Lal Kitab Remedy Checklist");
  text("Perform each remedy for 43 continuous days without a break. If broken, restart the cycle from day one.", 10.5, C.emerald);
  for (const r of d.lalKitab) { ensure(18); page.drawRectangle({ x: M + 1, y: y - 1, width: 9, height: 9, borderColor: C.emerald, borderWidth: 0.8 }); text(r, 10.5, C.blue, 18, 3); }
  y -= 6;
  heading("9. Gemstone Energization Ritual"); bullets(d.ritual);

  // Closing consultation page
  newPage();
  page.drawText("PRIVATE CONSULTATION", { x: M, y, size: 9, font, color: C.gold }); y -= 26;
  page.drawText("Consultation & Certified Purchase", { x: M, y, size: 20, font, color: C.emerald }); y -= 18;
  const iw = CW * 0.8, ih = iw * consult.height / consult.width, ix = M + (CW - iw) / 2;
  page.drawRectangle({ x: ix - 6, y: y - ih - 6, width: iw + 12, height: ih + 12, color: C.blue, borderColor: C.gold, borderWidth: 2 });
  page.drawImage(consult, { x: ix, y: y - ih, width: iw, height: ih }); y -= ih + 30;
  text("This dossier is computed from your exact birth coordinates using the Lahiri ayanamsa. For a personal consultation, gemstone selection or energised delivery, connect with Parina Agravval.", 11);
  bullets([`WhatsApp / Call: ${PHONE_DISPLAY}`, "Website: noorratna.com", "Gemstones · Numerology · Tarot · Reiki & Healing"], 11);
  text(REPORT_DISCLAIMER, 8.5, C.emerald);

  doc.getPages().forEach((p, i) => {
    p.drawLine({ start: { x: M + 62, y: 48 }, end: { x: W - M, y: 48 }, color: C.gold, thickness: 0.5 });
    const lw = 54, lh = lw * logo.height / logo.width; p.drawImage(logo, { x: M, y: 54 - lh / 2 - 22, width: lw, height: lh });
    p.drawText(BRAND, { x: M + lw + 8, y: 32, size: 8, font, color: C.emerald });
    const f = `${ref} · ${i + 1} / ${doc.getPageCount()}`; p.drawText(f, { x: W - M - tw(f, 8), y: 32, size: 8, font, color: C.emerald });
  });
  return doc.save();
}
