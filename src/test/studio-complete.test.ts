import { describe, expect, it } from "vitest";
import { studioCalculations, studioInputSchema } from "../lib/studio";
import { completeReportSections, hasCompleteReportSections } from "../lib/studio-report";

describe("all-in-one consultation", () => {
  const input = { service: "all-in-one", clientName: "Parina", birthDate: "1990-01-01", consent: true };
  it("includes deterministic name, birth and Lo Shu results together", () => {
    const result = studioCalculations(studioInputSchema.parse(input));
    expect("name" in result && result.name.compound).toBe(18);
    expect("birth" in result && result.birth.lifePath).toBe(3);
    expect("grid" in result && result.grid.counts[1]).toBe(3);
  });
  it("does not manufacture missing chart or tarot readings", () => {
    const result = studioCalculations(studioInputSchema.parse(input));
    expect(result).not.toHaveProperty("chart");
    expect(result).not.toHaveProperty("tarot");
    expect(result).toHaveProperty("scope.kundli", "Verified chart source needed");
  });
  it("uses supplied mobile, candidate and three distinct tarot records", () => {
    const majors = ["The Fool", "The Sun", "The Star", "The Moon", "The World", "Judgement"] as const;
    const result = studioCalculations(studioInputSchema.parse({ ...input, mobile: "9876543210", candidates: ["Parinaa"], includeTarot: true, cards: majors.map(name => ({ name, reversed: false })) }));
    expect(result).toHaveProperty("mobile.compound", 45);
    expect(result).toHaveProperty("candidates.0.calculation.compound", 19);
    expect(result).toHaveProperty("tarot.cards.5.name", "Judgement");
    expect(result).toHaveProperty("tarot.spreadName", "Universal 6 Card Spread");
  });
  it("rejects an incomplete or duplicate optional tarot spread", () => {
    expect(() => studioCalculations(studioInputSchema.parse({ ...input, includeTarot: true, cards: [{ name: "The Sun", reversed: false }] }))).toThrow("six tarot cards");
  });
  it("rejects chart snippets without detailed source facts", () => {
    expect(() => studioCalculations(studioInputSchema.parse({ ...input, chartText: "Moon in Taurus" }))).toThrow("calculation source");
  });
  it("requires every integrated report section before completion", () => {
    const full = completeReportSections.map(title => `## ${title}\nGuidance`).join("\n");
    expect(hasCompleteReportSections(full)).toBe(true);
    expect(hasCompleteReportSections(full.replace("## Your 30-day action plan", "## Other"))).toBe(false);
  });
});