import { describe, expect, it } from "vitest";
import { loShuGrid, studioCalculations, studioInputSchema, tarotDeck } from "../lib/studio";

describe("private report calculations", () => {
  it("places DOB digits in the Lo Shu grid and excludes zeros", () => {
    const grid = loShuGrid("2000-01-02");
    expect(grid.layout).toEqual([[4, 9, 2], [3, 5, 7], [8, 1, 6]]);
    expect(grid.counts[2]).toBe(2);
    expect(grid.counts[1]).toBe(1);
    expect(grid.missing).toEqual([3, 4, 5, 6, 7, 8, 9]);
  });
  it("checks proposed name spellings using the existing Chaldean calculation", () => {
    const input = studioInputSchema.parse({ service: "name-change", clientName: "Parina", birthDate: "1990-01-01", candidates: ["Parinaa"], consent: true });
    const result = studioCalculations(input);
    expect("candidates" in result && result.candidates[0]?.calculation.compound).toBe(19);
  });
  it("requires consent before using client details", () => {
    expect(studioInputSchema.safeParse({ service: "tarot", clientName: "Client", consent: false }).success).toBe(false);
  });
  it("uses a full 78-card deck and rejects repeated cards", () => {
    expect(tarotDeck.length).toBe(78);
    expect(new Set(tarotDeck).size).toBe(78);
    const input = studioInputSchema.parse({ service: "tarot", clientName: "Client", consent: true, cards: Array.from({ length: 3 }, () => ({ name: "The Sun", reversed: false })) });
    expect(() => studioCalculations(input)).toThrow("six tarot cards");
  });
  it("accepts individual astrology report types", () => {
    expect(studioInputSchema.safeParse({ service: "lal-kitab", clientName: "Client", birthDate: "1990-01-01", birthTime: "10:00", birthPlace: "Surat", lat: 21.17, lon: 72.83, consent: true }).success).toBe(true);
    expect(studioInputSchema.safeParse({ service: "kundli", clientName: "Client", consent: true }).success).toBe(false);
  });
});