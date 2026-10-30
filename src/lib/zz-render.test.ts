import { test } from "vitest";
import { writeFileSync } from "fs";
import { makeStudioPDF } from "@/lib/studio-pdf.server";
import { writeStudioReport } from "@/lib/studio-writer";
import * as S from "@/lib/studio";
test("r", async () => {
  const input = { clientName: "Asha Sharma", birthDate: "1990-08-14", fullName: "Asha Sharma" };
  const calc: any = (S as any).calculateStudio ? (S as any).calculateStudio("all-in-one", input) : {};
  const text = writeStudioReport("all-in-one", input, calc);
  writeFileSync("/tmp/pdfchk/t.md", text);
  writeFileSync("/tmp/pdfchk/r.pdf", await makeStudioPDF({ client_name: "Asha Sharma", service: "all-in-one", report_text: text, calculations: calc, created_at: new Date().toISOString(), input_data: input }));
});
