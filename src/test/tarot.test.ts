import { describe, expect, it } from "vitest";
import { drawUniversalSpread, shuffleMajorArcana, universalSpreadPositions } from "@/lib/tarot";

describe("tarot universal spread", () => {
  it("shuffles major arcana eight times deterministically", () => {
    const a = shuffleMajorArcana("client-question", 8);
    const b = shuffleMajorArcana("client-question", 8);
    expect(a).toEqual(b);
    expect(a).toHaveLength(22);
    expect(new Set(a).size).toBe(22);
  });

  it("draws six unique major arcana positions", () => {
    const spread = drawUniversalSpread("riya-career-2026");
    expect(spread.cards).toHaveLength(6);
    expect(new Set(spread.cards.map((c) => c.name)).size).toBe(6);
    expect(spread.spread).toEqual([...universalSpreadPositions]);
    expect(spread.shuffleCount).toBe(8);
  });
});