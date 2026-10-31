import { describe, expect, it } from "vitest";
import { reportGroups } from "../components/site/ReportSection";
import { services } from "../lib/services";

describe("Home report section", () => {
  it("shows between four and six report groups", () => {
    expect(reportGroups.length).toBeGreaterThanOrEqual(4);
    expect(reportGroups.length).toBeLessThanOrEqual(6);
  });

  it("lists only services that exist in the catalogue", () => {
    for (const g of reportGroups) {
      expect(g.slugs.length).toBeGreaterThan(0);
      for (const slug of g.slugs) expect(services.some((s) => s.slug === slug)).toBe(true);
    }
  });
});
