export const BRAND = "Noor Ratna by Parina Agravval";
export const services = [
  { slug: "gemstone", name: "Gemstone recommendation", category: "Astrology", description: "Birth-chart-based gemstone guidance with traditional associations.", engine: "astrology" },
  { slug: "astrology", name: "Complete astrology report", category: "Astrology", description: "A personalized birth-chart interpretation and life themes.", engine: "astrology" },
  { slug: "lal-kitab", name: "Lal Kitab & remedies", category: "Astrology", description: "Traditional guidance and non-harmful remedies from a reviewed ruleset.", engine: "astrology" },
  { slug: "name-numerology", name: "Name numerology", category: "Numerology", description: "Chaldean name numbers with a personalized interpretation.", engine: "numerology" },
  { slug: "mobile-numerology", name: "Mobile number numerology", category: "Numerology", description: "Digit totals and traditional number symbolism for your mobile number.", engine: "numerology" },
  { slug: "complete-numerology", name: "Complete numerology report", category: "Numerology", description: "Name, birth-day and life-path numbers in one report.", engine: "numerology" },
  { slug: "name-change", name: "Name-change suggestions", category: "Numerology", description: "Candidate names checked against deterministic numerology calculations.", engine: "numerology" },
  { slug: "tarot", name: "Personalized tarot reading", category: "Tarot", description: "Select your cards for a reflective reading of your question.", engine: "tarot" },
  ...["career", "marriage", "business", "life"].map((topic) => ({ slug: topic, name: `${topic === "life" ? "General life" : topic.charAt(0).toUpperCase() + topic.slice(1)} guidance`, category: "Guidance", description: "Birth-chart-based reflections for your personal question.", engine: "astrology" })),
] as const;
export const REPORT_DISCLAIMER = "Astrology, numerology and tarot are traditional belief-based practices, not scientifically validated predictions. Guidance is for reflection only, with no guaranteed outcomes. It does not replace medical, legal, financial or mental-health advice.";
export const GEM_PRICE_NOTE = "Larger-carat and special gemstones are available on request. Prices depend on quality, weight, certification and availability. Premium/special gemstones: ₹1,00,000–₹2,00,000, quoted individually.";
export function gemPriceFloor(slug: string, premium = false) {
  return premium ? 100000 : slug === "yellow-sapphire-pukhraj" ? 12000 : 10000;
}