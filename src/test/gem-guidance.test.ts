import { describe, expect, it } from "vitest";
import { previewGems } from "../lib/gem-guidance";

describe("Phone gemstone preview", () => {
  it("limits the initial selection to four gemstones for two rows of two", () => {
    const items = Array.from({ length: 9 }, (_, i) => i);
    expect(previewGems(items)).toEqual([0, 1, 2, 3]);
    expect(items).toHaveLength(9);
  });
});