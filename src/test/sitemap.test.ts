import { describe, expect, it } from "vitest";
import { sitemapXML } from "../lib/sitemap";

describe("Sitemap URL rules", () => {
  it("uses the public domain, deduplicates entries and omits unauthoritative dates", () => {
    const xml = sitemapXML("https://noorratna.com", [{ path: "/" }, { path: "/guidance" }, { path: "/guidance" }]);
    expect(xml.match(/<loc>/g)).toHaveLength(2);
    expect(xml).toContain("<loc>https://noorratna.com/guidance</loc>");
    expect(xml).not.toContain("<lastmod>");
  });
  it("rejects offsite URLs and query strings", () => {
    expect(() => sitemapXML("https://noorratna.com", [{ path: "//other.example/path" }])).toThrow();
    expect(() => sitemapXML("https://noorratna.com", [{ path: "/account?token=value" }])).toThrow();
  });
});