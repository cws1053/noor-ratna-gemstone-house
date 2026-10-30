import { PDFDocument, rgb, degrees } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import fontBase64 from "@/assets/fonts/report-sans.base64.txt?raw";
import consultBase64 from "@/assets/parina-consult-aura.base64.txt?raw";
import logoBase64 from "@/assets/report-logo.base64.txt?raw";
import { BRAND, REPORT_DISCLAIMER } from "./services";
import { studioServices, loShuLayout } from "./studio";
import { PHONE_DISPLAY } from "./gems";

const palette = { blue: rgb(0.06, 0.16, 0.3), emerald: rgb(0.06, 0.36, 0.27), gold: rgb(0.73, 0.56, 0.16), ivory: rgb(0.99, 0.98, 0.94), cream: rgb(0.97, 0.94, 0.86), mist: rgb(0.92, 0.95, 0.93), violet: rgb(0.1, 0.05, 0.15), lilac: rgb(0.85, 0.78, 0.93) };
type StudioPDFReport = { id?: string; client_name: string; service: string; report_text: string; calculations: unknown; created_at: string; input_data?: unknown };
const bytes = (b64: string) => Uint8Array.from(atob(b64.trim()), c => c.charCodeAt(0));
export async function makeStudioPDF(report: StudioPDFReport) {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const font = await doc.embedFont(bytes(fontBase64), { subset: true });
  const title = studioServices.find(item => item.slug === report.service)?.name ?? report.service.replace(/-/g, " ");
  doc.setTitle(`${title} · ${report.client_name} · ${BRAND}`);
  doc.setAuthor(BRAND);
  doc.setSubject("Personal consultation report");
  const width = 595.28, height = 841.89, margin = 44, contentWidth = width - margin * 2;
  const consult = await doc.embedJpg(bytes(consultBase64));
  const logo = await doc.embedPng(bytes(logoBase64));
  let page = doc.addPage([width, height]);
  let y = 735;
  function decorate() {
    page.drawRectangle({ x: 0, y: 0, width, height, color: palette.ivory });
    // Draw below the report text: subtle, repeated branding never obscures the reading.
    for (const baseline of [250, 460]) {
      page.drawText(BRAND, { x: 95, y: baseline, size: 21, font, color: palette.gold, opacity: 0.08, rotate: degrees(26) });
    }
    // Header mirrors the website: deep violet bar, logo with "by Parina Agravval" beneath, uppercase menu-style labels.
    page.drawRectangle({ x: 0, y: 762, width, height: 80, color: palette.violet });
    page.drawRectangle({ x: 0, y: 760, width, height: 2, color: palette.gold });
    page.drawRectangle({ x: 0, y: 0, width: 6, height: 760, color: palette.emerald });
    const headerLogoH = 40, headerLogoW = headerLogoH * logo.width / logo.height;
    page.drawImage(logo, { x: margin, y: 790, width: headerLogoW, height: headerLogoH });
    const by = "by Parina Agravval", byW = font.widthOfTextAtSize(by, 9);
    page.drawText(by, { x: margin + (headerLogoW - byW) / 2, y: 776, size: 9, font, color: palette.lilac });
    const menu = ["GEMSTONES", "NUMEROLOGY", "TAROT", "HEALING"];
    let mx = width - margin;
    for (const item of [...menu].reverse()) { const w = font.widthOfTextAtSize(item, 8.5); mx -= w; page.drawText(item, { x: mx, y: 798, size: 8.5, font, color: palette.ivory }); mx -= 16; }
    const tag = "Private consultation report", tw = font.widthOfTextAtSize(tag, 8.5);
    page.drawText(tag, { x: width - margin - tw, y: 780, size: 8.5, font, color: palette.gold });
    y = 728;
  }
  decorate();
  function ensure(space: number) {
    if (y - space < 90) { page = doc.addPage([width, height]); decorate(); }
  }
  function wrap(raw: string, size: number, maxWidth = contentWidth) {
    const words = raw.replace(/\*\*|`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[^\S\n]+/g, " ").trim().split(/\s+/);
    const lines: string[] = []; let line = "";
    for (const word of words) {
      if (line && font.widthOfTextAtSize(`${line} ${word}`, size) > maxWidth) { lines.push(line); line = ""; }
      for (const char of `${line ? " " : ""}${word}`) {
        if (font.widthOfTextAtSize(line + char, size) > maxWidth) { lines.push(line); line = ""; }
        line += char;
      }
    }
    if (line) lines.push(line);
    return lines;
  }
  function paragraph(raw: string, size = 12, heading = false, indent = 0, maxW = contentWidth) {
    const lines = wrap(raw.replace(/^#+\s*/, ""), size, maxW - indent);
    if (!lines.length) { y -= 5; return; }
    const leading = size * 1.55;
    ensure(Math.min(lines.length * leading, 150) + (heading ? 85 : 9));
    if (heading) y -= 8;
    for (const line of lines) {
      ensure(leading);
      page.drawText(line, { x: margin + indent, y, size, font, color: heading ? palette.emerald : palette.blue });
      y -= leading;
    }
    if (heading) {
      page.drawLine({ start: { x: margin, y: y + 2 }, end: { x: margin + 55, y: y + 2 }, color: palette.gold, thickness: 1 });
    }
    y -= heading ? 10 : 7;
  }
  const contents: { title: string; page: number }[] = [];
  const record = report.calculations && typeof report.calculations === "object" ? report.calculations as Record<string, unknown> : { record: report.calculations };
  const input = report.input_data && typeof report.input_data === "object" ? report.input_data as Record<string, unknown> : {};
  let contentsPage: typeof page | undefined;
  function section(title: string, size = 16, includeInContents = true) {
    ensure(100);
    if (includeInContents) contents.push({ title: title.replace(/^#+\s*/, "").replace(/\*\*/g, ""), page: doc.getPageCount() });
    paragraph(title, size, true);
  }
  // Brief summary: key number values and the opening guidance lines, shown before the deep report.
  const label = (key: string) => key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]/g, " ").replace(/^./, char => char.toUpperCase());
  const keyFacts = Object.entries(record).flatMap(([k, v]) => typeof v === "number" ? [[label(k), String(v)] as const]
    : v && typeof v === "object" && !Array.isArray(v) ? Object.entries(v).filter(([, n]) => typeof n === "number").slice(0, 2).map(([n, val]) => [`${label(k)} · ${label(n)}`, String(val)] as const) : []).slice(0, 6);
  const highlights = report.report_text.split("\n").map(l => l.trim()).filter(l => l && !/^#/.test(l) && !/^[-*_]{3,}$/.test(l) && !/^\*\*[^*]+\*\*:?$/.test(l))
    .map(l => l.replace(/^[-*]\s+/, "").replace(/\*\*/g, "")).filter(l => l.length > 30).slice(0, 5)
    .map(l => { const s = l.split(/(?<=[.!?])\s/)[0] ?? l; return s.length > 190 ? `${s.slice(0, 187)}…` : s; });
  function summary() {
    paragraph("REPORT AT A GLANCE", 9);
    paragraph("Your summary", 22, true);
    paragraph(`${title} · Prepared for ${report.client_name} · ${report.created_at.slice(0, 10)}`, 10);
    if (input["birthDate"]) paragraph(`Birth date: ${String(input["birthDate"])}`, 9.5);
    if (report.id) paragraph(`Reference: ${report.id}`, 8);
    y -= 6;
    if (keyFacts.length) {
      const cols = 3, gap = 10, cw = (contentWidth - gap * (cols - 1)) / cols, ch = 54;
      ensure(Math.ceil(keyFacts.length / cols) * (ch + gap) + 10);
      keyFacts.forEach(([k, v], i) => {
        const cx = margin + (i % cols) * (cw + gap), cy = y - ch - Math.floor(i / cols) * (ch + gap);
        page.drawRectangle({ x: cx, y: cy, width: cw, height: ch, color: palette.cream, borderColor: palette.gold, borderWidth: 0.8 });
        page.drawRectangle({ x: cx, y: cy + ch - 3, width: cw, height: 3, color: palette.emerald });
        const val = v.length > 18 ? `${v.slice(0, 17)}…` : v;
        page.drawText(val, { x: cx + 10, y: cy + 22, size: v.length > 8 ? 12 : 18, font, color: palette.blue });
        page.drawText(wrap(k, 7.5, cw - 20)[0] ?? k, { x: cx + 10, y: cy + 9, size: 7.5, font, color: palette.emerald });
      });
      y -= Math.ceil(keyFacts.length / cols) * (ch + gap) + 12;
    }
    const gemLine = report.report_text.split("\n").find(l => l.startsWith("Suggested gemstone:"));
    if (gemLine) {
      ensure(70);
      const lines = wrap(gemLine.replace("Suggested gemstone: ", ""), 12, contentWidth - 28);
      const bh = 34 + lines.length * 17;
      page.drawRectangle({ x: margin, y: y - bh, width: contentWidth, height: bh, color: palette.mist, borderColor: palette.emerald, borderWidth: 1 });
      page.drawText("YOUR SUGGESTED GEMSTONE", { x: margin + 14, y: y - 20, size: 9, font, color: palette.emerald });
      lines.forEach((l, i) => page.drawText(l, { x: margin + 14, y: y - 38 - i * 17, size: 12, font, color: palette.blue }));
      y -= bh + 16;
    }
    if (highlights.length) {
      paragraph("Key insights", 13, true);
      const boxTop = y + 6;
      const startPage = page;
      for (const h of highlights) paragraph(`•  ${h}`, 11.5, false, 12, contentWidth - 12);
      if (page === startPage) {
        page.drawRectangle({ x: margin - 4, y: y + 2, width: 3, height: boxTop - y - 4, color: palette.gold });
      }
    }
    paragraph("The detailed report follows on the next pages.", 9);
  }
  if (report.service === "all-in-one") {
    y = 705;
    page.drawImage(logo, { x: (width - 220) / 2, y: 470, width: 220, height: 220 * logo.height / logo.width });
    y = 440;
    paragraph("PRIVATE CONSULTATION SERIES", 10);
    paragraph("Your complete consultation", 26, true);
    paragraph("Numerology · reflection · practical guidance", 11);
    y -= 14;
    paragraph(`Prepared for ${report.client_name}`, 17);
    paragraph(`Prepared on ${report.created_at.slice(0, 10)}`, 10);
    if (input["birthDate"]) paragraph(`Birth date: ${String(input["birthDate"])}`, 10);
    if (report.id) paragraph(`Reference: ${report.id}`, 8);
    paragraph("Prepared by Noor Ratna by Parina Agravval · for personal guidance and reflection.", 9);
    page = doc.addPage([width, height]); decorate();
    summary();
    contentsPage = doc.addPage([width, height]);
    page = doc.addPage([width, height]); decorate();
  } else {
    summary();
    page = doc.addPage([width, height]); decorate();
  }
  paragraph("DETAILED REPORT", 9);
  paragraph(title, 23, true);
  paragraph(`Prepared for ${report.client_name}`, 14);
  paragraph(`Date: ${report.created_at.slice(0, 10)}  ·  Private consultation`, 9);
  y -= 6;
  for (const raw of report.report_text.split("\n")) {
    const line = raw.trim();
    if (/^[-*_]{3,}$/.test(line)) continue;
    const heading = /^#{1,6}\s/.test(line) || /^\*\*[^*]+\*\*:?$/.test(line);
    if (heading) section(line, 15, /^##\s/.test(line));
    else paragraph(line.replace(/^[-*]\s+/, "• "), 12, false, /^[-*]\s+/.test(line) ? 8 : 0);
  }
  page = doc.addPage([width, height]); decorate();
  section("Your calculation record", 15);
  paragraph("Arithmetic and supplied-source records are kept separate from the interpretive guidance. Reduced totals do not retain master numbers; names use English-letter Chaldean values.", 9.5);
  const grid = record["grid"];
  if (grid && typeof grid === "object" && "counts" in grid && grid.counts && typeof grid.counts === "object") {
    paragraph("Lo Shu birth-date grid", 12, true);
    ensure(185);
    const counts = grid.counts as Record<string, unknown>;
    const cell = 49, startY = y - 145;
    loShuLayout.forEach((row, r) => row.forEach((n, c) => {
      const x = margin + c * cell, boxY = startY + (2 - r) * cell;
      page.drawRectangle({ x, y: boxY, width: cell, height: cell, borderColor: palette.gold, borderWidth: 0.7 });
      page.drawText(String(n), { x: x + 5, y: boxY + 36, size: 7, font, color: palette.emerald });
      const digits = String(n).repeat(typeof counts[String(n)] === "number" ? Math.min(8, Math.max(0, Number(counts[String(n)]))) : 0) || "—";
      const size = Math.min(16, 35 / Math.max(1, font.widthOfTextAtSize(digits, 1)));
      page.drawText(digits, { x: x + (cell - font.widthOfTextAtSize(digits, size)) / 2, y: boxY + 16, size, font, color: palette.blue });
    }));
    y = startY - 20;
  }
  function calculation(key: string, value: unknown, depth = 0) {
    if (value === null || value === undefined) return;
    if (Array.isArray(value)) {
      if (value.every(item => typeof item !== "object")) paragraph(`${label(key)}: ${value.length ? value.join(", ") : "None"}`, 11, false, depth * 10);
      else { paragraph(label(key), 12.5, true, depth * 10); value.forEach((item, index) => calculation(`Item ${index + 1}`, item, Math.min(depth + 1, 3))); }
    } else if (typeof value === "object") {
      paragraph(label(key), 12.5, true, depth * 10);
      Object.entries(value).forEach(([nested, item]) => calculation(nested, item, Math.min(depth + 1, 3)));
    } else paragraph(`${label(key)}: ${String(value)}`, 11, false, depth * 10);
  }
  Object.entries(record).forEach(([key, value]) => {
    if (key === "grid" && value && typeof value === "object") {
      Object.entries(value).filter(([nested]) => !["layout", "counts"].includes(nested)).forEach(([nested, item]) => calculation(nested, item));
    } else calculation(key, value);
  });
  section("A note from Noor Ratna", 12);
  paragraph(REPORT_DISCLAIMER, 10);
  // Closing invitation: Parina's consultation photo for private sessions.
  page = doc.addPage([width, height]); decorate();
  const lastContentPage = page;
  paragraph("PRIVATE CONSULTATION", 9);
  paragraph("Continue your journey with Parina", 22, true);
  const iw = contentWidth, ih = iw * consult.height / consult.width;
  page.drawRectangle({ x: margin - 6, y: y - ih - 6, width: iw + 12, height: ih + 12, color: palette.blue });
  page.drawImage(consult, { x: margin, y: y - ih, width: iw, height: ih });
  page.drawRectangle({ x: margin - 6, y: y - ih - 6, width: iw + 12, height: ih + 12, borderColor: palette.gold, borderWidth: 2 });
  y -= ih + 28;
  paragraph("Parina Agravval · Gemstones, numerology, tarot and healing", 13, true);
  paragraph("Book a one-to-one private session to talk through this report, choose a gemstone with care, or receive a Reiki and aura healing session.", 10.5);
  paragraph(`WhatsApp: ${PHONE_DISPLAY}`, 11);
  page = lastContentPage;
  if (contentsPage) {
    const lastPage = page;
    page = contentsPage; decorate();
    paragraph("Report contents", 23, true);
    paragraph("Your personalised consultation and calculation appendix", 10);
    for (const entry of contents) {
      const lines = wrap(entry.title, 10, contentWidth - 42);
      const rowHeight = Math.max(29, lines.length * 15 + 10);
      // The fixed integrated section contract fits one A4 contents page.
      if (y - rowHeight < 100) break;
      lines.forEach((line, index) => page.drawText(line, { x: margin, y: y - index * 15, size: 10, font, color: palette.blue }));
      const pageLabel = String(entry.page);
      page.drawText(pageLabel, { x: width - margin - font.widthOfTextAtSize(pageLabel, 10), y, size: 10, font, color: palette.emerald });
      y -= rowHeight;
      page.drawLine({ start: { x: margin, y: y + 9 }, end: { x: width - margin, y: y + 9 }, color: palette.gold, opacity: 0.3, thickness: 0.5 });
    }
    paragraph("Keep this report private. Bring your questions and source documents to your follow-up consultation.", 9);
    page = lastPage;
  }
  doc.getPages().forEach((item, index) => {
    item.drawLine({ start: { x: margin + 62, y: 48 }, end: { x: width - margin, y: 48 }, color: palette.gold, thickness: 0.5 });
    const lw = 54, lh = lw * logo.height / logo.width;
    item.drawImage(logo, { x: margin, y: 54 - lh / 2 - 22, width: lw, height: lh });
    item.drawText(BRAND, { x: margin + lw + 8, y: 32, size: 8, font, color: palette.emerald });
    const footer = `Private · ${index + 1} / ${doc.getPageCount()}`;
    item.drawText(footer, { x: width - margin - font.widthOfTextAtSize(footer, 8), y: 32, size: 8, font, color: palette.emerald });
  });
  return doc.save();
}
