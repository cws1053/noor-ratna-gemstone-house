import { it, expect } from "vitest";
import { writeFile } from "node:fs/promises";
import { PDFDocument } from "pdf-lib";
import { makeStudioPDF } from "../lib/studio-pdf.server";

it("produces a valid multipage downloadable report", async () => {
  const bytes = await makeStudioPDF({ client_name: "Report verification", service: "complete-numerology", created_at: "2026-10-26T00:00:00Z", calculations: { name: { compound: 19, number: 1 }, grid: [[4, 9, 2], [3, 5, 7], [8, 1, 6]] }, report_text: Array.from({ length: 40 }, (_, index) => `## Reflection ${index + 1}\nA compound total of 19 reduces to 1. This is traditional symbolic reflection, not a guaranteed outcome. Parina Agravval encourages thoughtful consideration and practical choices.`).join("\n\n") });
  const doc = await PDFDocument.load(bytes);
  expect(doc.getPageCount()).toBeGreaterThan(1);
  expect(bytes.length).toBeGreaterThan(1000);
  await writeFile("/tmp/browser/studio/report-check.pdf", bytes);
});