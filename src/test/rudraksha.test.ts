import { describe, expect, it } from "vitest";
import { rudraksha, rudrakshaFeatured, RUDRAKSHA_FEATURED_MUKHI, rudrakshaFormats, RUDRAKSHA_NOTE, rudrakshaEnquiry } from "../lib/rudraksha";

describe("Rudraksha catalogue", () => {
  it("lists every mukhi variety from one to twenty-one", () => {
    expect(rudraksha.map((r) => r.mukhi)).toEqual(Array.from({ length: 21 }, (_, i) => i + 1));
  });

  it("keeps the home page preview to six commonly kept beads", () => {
    expect(RUDRAKSHA_FEATURED_MUKHI).toEqual([1, 5, 7, 9, 11, 14]);
    expect(rudrakshaFeatured.map((r) => r.mukhi)).toEqual([1, 5, 7, 9, 11, 14]);
  });

  it("names a traditional deity and a focus for every variety", () => {
    for (const r of rudraksha) {
      expect(r.deity.trim().length).toBeGreaterThan(1);
      expect(r.focus.trim().length).toBeGreaterThan(3);
      expect(r.note.trim().length).toBeGreaterThan(3);
    }
  });

  it("keeps prices and stock claims out of the catalogue", () => {
    for (const r of rudraksha) expect(Object.keys(r)).toEqual(["mukhi", "deity", "focus", "note"]);
    expect(RUDRAKSHA_NOTE).toContain("price are confirmed");
  });

  it("asks for the exact mukhi count in the enquiry message", () => {
    expect(rudrakshaEnquiry(7)).toContain("7-mukhi Rudraksha");
    expect(rudrakshaEnquiry(7)).toContain("actual photographs");
  });

  it("describes four ways a bead is kept", () => {
    expect(rudrakshaFormats).toHaveLength(4);
    expect(rudrakshaFormats.map((f) => f.name)).toContain("Mala of 108 beads");
  });
});
