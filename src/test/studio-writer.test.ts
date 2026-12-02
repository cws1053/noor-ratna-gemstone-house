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

test("tarot report includes six universal spread positions", () => {
  const input = studioInputSchema.parse({ service: "tarot", clientName: "Riya", question: "Career direction", consent: true });
  const text = writeStudioReport("tarot", input, studioCalculations(input) as never);
  expect(text).toContain("Universal 6 Card Spread");
  expect(text).toContain("What you most want at this moment");
});

test("astrology report includes kundli sections from dossier calculations", () => {
  const input = studioInputSchema.parse({ service: "astrology", clientName: "Saurabh Agarwal", gender: "male", birthDate: "1987-11-09", birthTime: "10:02", birthPlace: "Surat", lat: 21.1702, lon: 72.8311, tz: 5.5, consent: true });
  const text = writeStudioReport("astrology", input, studioCalculations(input) as never);
  expect(text).toContain("Kundli summary");
  expect(text).toContain("Planetary positions");
});
