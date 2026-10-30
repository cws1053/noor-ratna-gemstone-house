import { expect, test } from "vitest";
import { writeStudioReport } from "@/lib/studio-writer";
import { studioCalculations, studioInputSchema } from "@/lib/studio";
import { hasCompleteReportSections } from "@/lib/studio-report";

test("built-in writer produces every all-in-one section from real numbers", () => {
  const input = studioInputSchema.parse({ service: "all-in-one", clientName: "Riya Sharma", birthDate: "1992-08-14", consent: true });
  const text = writeStudioReport("all-in-one", input, studioCalculations(input) as never);
  expect(hasCompleteReportSections(text)).toBe(true);
  expect(text).toContain("Life Path number: 7 (total 34)");
});
