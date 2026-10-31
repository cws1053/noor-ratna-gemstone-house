import { describe, expect, it } from "vitest";
import { mkdirSync, writeFileSync } from "node:fs";
import { studioCalculations, studioInputSchema } from "@/lib/studio";
import { makeDossierPDF } from "@/lib/dossier-pdf.server";

const input = studioInputSchema.parse({ service: "vedic-dossier", clientName: "Saurabh Agarwal", gender: "male", birthDate: "1987-11-09", birthTime: "10:02", birthPlace: "Surat, Gujarat", lat: 21.1702, lon: 72.8311, tz: 5.5, consent: true });
describe("vedic dossier", () => {
  it("matches the reference chart for 9 Nov 1987 10:02 Surat", () => {
    const d = studioCalculations(input) as any;
    expect(d.core.lagna).toBe("Dhanu (Sagittarius)");
    expect(d.core.rashi).toBe("Mithuna (Gemini)");
    expect(d.core.nakshatra).toBe("Mrigashira");
    expect(d.core.pada).toBe(4);
    expect(d.gemstone.name).toBe("Yellow Sapphire (Pukhraj)");
    expect(d.numerology.mulank).toBe(9);
    expect(d.numerology.kua).toBe(4);
    expect(d.dasha.find((x: any) => x.planet === "Saturn").from).toMatch(/Apr 2023/);
  });
  it("renders a PDF", async () => {
    const pdf = await makeDossierPDF({ id: "abcdef12-0000-0000-0000-000000000000", client_name: "Saurabh Agarwal", calculations: studioCalculations(input), created_at: "2026-10-30T10:00:00Z" });
    mkdirSync("/tmp/dossier", { recursive: true });
    writeFileSync("/tmp/dossier/out.pdf", pdf);
    expect(pdf.length).toBeGreaterThan(10000);
  });
});
