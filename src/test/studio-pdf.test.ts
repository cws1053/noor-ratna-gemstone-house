import { it, expect } from "vitest";
import { mkdir, writeFile } from "node:fs/promises";
import { PDFDocument } from "pdf-lib";
import { makeStudioPDF } from "../lib/studio-pdf.server";

it("produces a valid multipage downloadable report", async () => {
  const bytes = await makeStudioPDF({ id: "7bfde5ce-a8e4-4796-8545-50a4e07f1342", client_name: "Report verification", service: "complete-numerology", created_at: "2026-10-28T00:00:00Z", calculations: { name: { compound: 19, number: 1 }, grid: { counts: { 1: 2, 2: 1, 3: 0, 4: 1, 5: 0, 6: 0, 7: 0, 8: 0, 9: 2 }, missing: [3, 5, 6, 7, 8], convention: "DOB digits only; zeros excluded" } }, report_text: Array.from({ length: 12 }, (_, index) => `## Reflection ${index + 1}\nA compound total of 19 reduces to 1. Parina Agravval encourages thoughtful consideration and practical choices.\n- Keep a journal of your intentions and progress.\n- Review important decisions with patience and clarity.`).join("\n\n") });
  const doc = await PDFDocument.load(bytes);
  expect(doc.getPageCount()).toBeGreaterThan(1);
  expect(bytes.length).toBeGreaterThan(1000);
  await mkdir("/tmp/browser/studio", { recursive: true });
  await writeFile("/tmp/browser/studio/report-check.pdf", bytes);
});