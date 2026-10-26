import { PDFDocument, rgb } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import fontBase64 from "@/assets/fonts/report-sans.base64.txt?raw";
import { BRAND, REPORT_DISCLAIMER } from "./services";

const reportPalette = { blue: rgb(0.06, 0.16, 0.3), emerald: rgb(0.06, 0.36, 0.27), gold: rgb(0.73, 0.56, 0.16), ivory: rgb(0.99, 0.98, 0.94) };
export async function makeStudioPDF(report: { client_name: string; service: string; report_text: string; calculations: unknown; created_at: string }) {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const font = await doc.embedFont(Uint8Array.from(atob(fontBase64.trim()), c => c.charCodeAt(0)), { subset: true });
  doc.setTitle(`${report.client_name} · ${report.service}`);
  doc.setAuthor(BRAND);
  let page = doc.addPage([595.28, 841.89]);
  let y = 735;
  const newPage = () => {
    page.drawRectangle({ x: 0, y: 0, width: 595.28, height: 841.89, color: reportPalette.ivory });
    page.drawRectangle({ x: 0, y: 771, width: 595.28, height: 71, color: reportPalette.blue });
    page.drawText(BRAND, { x: 42, y: 799, size: 14, font, color: reportPalette.ivory });
    page.drawLine({ start: { x: 42, y: 765 }, end: { x: 553, y: 765 }, color: reportPalette.gold, thickness: 2 });
    y = 735;
  };
  newPage();
  function paragraph(raw: string, size = 10.5) {
    const clean = raw.replace(/\*\*/g, "").replace(/^#+\s*/, "").replace(/[^\S\n]+/g, " ");
    let line = "";
    const lines: string[] = [];
    const draw = () => { lines.push(line); };
    for (const word of clean.split(" ")) {
      if (font.widthOfTextAtSize(`${line} ${word}`, size) > 510 && line) { draw(); line = ""; }
      if (font.widthOfTextAtSize(word, size) > 510) {
        for (const char of word) { if (font.widthOfTextAtSize(line + char, size) > 510) { draw(); line = ""; } line += char; }
      } else line += `${line ? " " : ""}${word}`;
    }
    if (line) draw();
    const requiredHeight = lines.length * size * 1.6 + (size >= 13 ? 65 : 9);
    if (requiredHeight < 650 && y - requiredHeight < 65) { page = doc.addPage([595.28, 841.89]); newPage(); }
    for (const item of lines) {
      if (y < 65) { page = doc.addPage([595.28, 841.89]); newPage(); }
      page.drawText(item, { x: 42, y, size, font, color: reportPalette.blue });
      y -= size * 1.6;
    }
    y -= 9;
  }
  paragraph(`${report.client_name} · ${report.service.replace(/-/g, " ")}`, 18);
  paragraph(`Prepared ${report.created_at.slice(0, 10)} · Private consultation report`, 9);
  for (const line of report.report_text.split("\n")) paragraph(line, line.startsWith("#") ? 13 : 10.5);
  paragraph("Calculation record", 14);
  const record = report.calculations && typeof report.calculations === "object" ? report.calculations : { record: report.calculations };
  for (const [key, value] of Object.entries(record)) paragraph(`${key}: ${typeof value === "string" ? value : JSON.stringify(value)}`, 9);
  paragraph(REPORT_DISCLAIMER, 9);
  doc.getPages().forEach((item, index) => {
    item.drawLine({ start: { x: 42, y: 45 }, end: { x: 553, y: 45 }, color: reportPalette.gold, thickness: 0.5 });
    item.drawText(`Noor Ratna · Private · ${index + 1} / ${doc.getPageCount()}`, { x: 42, y: 29, size: 8, font, color: reportPalette.emerald });
  });
  return doc.save();
}