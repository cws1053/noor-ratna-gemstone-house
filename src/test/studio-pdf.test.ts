import { it, expect } from "vitest";
import { mkdir, writeFile } from "node:fs/promises";
import { PDFDocument } from "pdf-lib";
import { makeStudioPDF } from "../lib/studio-pdf.server";
import { studioInputSchema, studioCalculations } from "../lib/studio";
import { completeReportSections } from "../lib/studio-report";

it("produces a valid multipage downloadable report", async () => {
  const bytes = await makeStudioPDF({ id: "7bfde5ce-a8e4-4796-8545-50a4e07f1342", client_name: "Report verification", service: "complete-numerology", created_at: "2026-10-28T00:00:00Z", calculations: { name: { compound: 19, number: 1 }, grid: { counts: { 1: 2, 2: 1, 3: 0, 4: 1, 5: 0, 6: 0, 7: 0, 8: 0, 9: 2 }, missing: [3, 5, 6, 7, 8], convention: "DOB digits only; zeros excluded" } }, report_text: Array.from({ length: 12 }, (_, index) => `## Reflection ${index + 1}\nA compound total of 19 reduces to 1. Parina Agravval encourages thoughtful consideration and practical choices.\n- Keep a journal of your intentions and progress.\n- Review important decisions with patience and clarity.`).join("\n\n") });
  const doc = await PDFDocument.load(bytes);
  expect(doc.getPageCount()).toBeGreaterThan(1);
  expect(bytes.length).toBeGreaterThan(1000);
  await mkdir("/tmp/browser/studio", { recursive: true });
  await writeFile("/tmp/browser/studio/report-check.pdf", bytes);
});

it("exports the integrated consultation with a calculation appendix", async () => {
  const input = studioInputSchema.parse({ service: "all-in-one", clientName: "Consultation verification", birthDate: "1990-01-01", mobile: "9876543210", candidates: ["Parinaa"], consent: true, question: "I would like clarity about career choices, communication and a consistent daily meditation practice." });
  const bytes = await makeStudioPDF({ id: "7bfde5ce-a8e4-4796-8545-50a4e07f1342", client_name: input.clientName, service: input.service, input_data: input, created_at: "2026-10-30T00:00:00Z", calculations: studioCalculations(input), report_text: completeReportSections.map(title => `## ${title}\n${Array.from({ length: 3 }, () => "Use the supplied calculation record as a starting point for reflection. Notice which choices support your goals, ask specific questions and review the result with your practitioner before changing a personal routine.").join("\n")}\n- Choose one achievable practice and review it weekly.\n- Record one observation and one question for your follow-up.`).join("\n\n") });
  const doc = await PDFDocument.load(bytes);
  expect(doc.getPageCount()).toBeGreaterThan(4);
  expect(doc.getAuthor()).toBe("Noor Ratna by Parina Agravval");
  await mkdir("/tmp/browser/studio-complete", { recursive: true });
  await writeFile("/tmp/browser/studio-complete/layout-check.pdf", bytes);
}, 20_000);