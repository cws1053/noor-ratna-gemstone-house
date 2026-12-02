import { z } from "zod";
import { birthNumbers, mobileNumber, nameNumber } from "./numerology";
import { buildDossier } from "./vedic-dossier";
import { assertUniversalSpread, drawUniversalSpread, tarotDeck } from "./tarot";

export { majorArcana, tarotDeck } from "./tarot";

export const studioServices = [
  { slug: "vedic-dossier", name: "Vedic Astrology & Gemstone Dossier", group: "Complete consultation" },
  { slug: "all-in-one", name: "All-in-one consultation report", group: "Complete consultation" },
  { slug: "astrology", name: "Complete astrology report", group: "Astrology" },
  { slug: "gemstone", name: "Gemstone recommendation", group: "Astrology" },
  { slug: "lal-kitab", name: "Lal Kitab & remedies", group: "Astrology" },
  { slug: "complete-numerology", name: "Complete numerology", group: "Numerology" },
  { slug: "name-numerology", name: "Name numerology", group: "Numerology" },
  { slug: "mobile-numerology", name: "Mobile numerology", group: "Numerology" },
  { slug: "lo-shu", name: "Lo Shu grid", group: "Numerology" },
  { slug: "name-change", name: "Name correction", group: "Numerology" },
  { slug: "tarot", name: "Tarot reading", group: "Tarot" },
  { slug: "career", name: "Career guidance", group: "Guidance" },
  { slug: "marriage", name: "Relationship guidance", group: "Guidance" },
  { slug: "business", name: "Business guidance", group: "Guidance" },
  { slug: "life", name: "Life guidance", group: "Guidance" },
  { slug: "chart-interpretation", name: "Supplied chart interpretation", group: "Astrology" },
] as const;

export const loShuLayout = [[4, 9, 2], [3, 5, 7], [8, 1, 6]];
export function loShuGrid(date: string) {
  const birth = birthNumbers(date);
  const digits = [...birth.birthDate.replace(/-/g, "")].map(Number).filter(digit => digit !== 0);
  const counts = Object.fromEntries(Array.from({ length: 9 }, (_, index) => [index + 1, digits.filter(digit => digit === index + 1).length]));
  return { layout: loShuLayout, counts, missing: Object.keys(counts).map(Number).filter(n => (counts[n] ?? 0) === 0), repeated: Object.keys(counts).map(Number).filter(n => (counts[n] ?? 0) > 1), convention: "DOB digits only; zeros excluded; no derived numbers added", version: "lo-shu-dob-v1" };
}

export const studioInputSchema = z.object({
  service: z.string().refine(value => studioServices.some(service => service.slug === value), "Choose a supported service."),
  clientName: z.string().trim().min(1).max(120),
  birthDate: z.string().max(10).default(""),
  mobile: z.string().max(10).default(""),
  question: z.string().trim().max(3000).default(""),
  candidates: z.array(z.string().trim().min(1).max(120)).max(12).default([]),
  cards: z.array(z.object({ name: z.enum(tarotDeck as [string, ...string[]]), reversed: z.boolean() })).max(6).default([]),
  chartText: z.string().trim().max(18000).default(""),
  gender: z.enum(["male", "female"]).default("male"),
  birthTime: z.string().regex(/^(\d{2}:\d{2})?$/, "Use HH:MM birth time.").default(""),
  birthPlace: z.string().trim().max(160).default(""),
  lat: z.number().min(-90).max(90).optional(),
  lon: z.number().min(-180).max(180).optional(),
  tz: z.number().min(-12).max(14).default(5.5),
  includeTarot: z.boolean().default(false),
  consent: z.literal(true, { errorMap: () => ({ message: "Client consent is required." }) }),
});
export type StudioInput = z.infer<typeof studioInputSchema>;

function vedicDossierInput(input: StudioInput) {
  if (!input.birthDate || !input.birthTime) throw new Error("Birth date and birth time are required for this chart report.");
  if (input.lat === undefined || input.lon === undefined) throw new Error("Birth place could not be located. Enter latitude and longitude.");
  return buildDossier({ clientName: input.clientName, gender: input.gender, birthDate: input.birthDate, birthTime: input.birthTime, birthPlace: input.birthPlace, lat: input.lat, lon: input.lon, tz: input.tz });
}

function hasVedicChartInput(input: StudioInput) {
  return Boolean(input.birthDate && input.birthTime && input.lat !== undefined && input.lon !== undefined);
}

function tarotSpread(input: StudioInput) {
  if (input.cards.length === 6) return assertUniversalSpread(input.cards);
  if (input.cards.length === 0) return drawUniversalSpread(`${input.clientName}|${input.question}|${input.birthDate}`);
  throw new Error("Choose six tarot cards, or leave the spread empty for an automatic draw.");
}

export function studioCalculations(input: StudioInput) {
  if (input.service === "vedic-dossier" || input.service === "astrology" || input.service === "lal-kitab") {
    return vedicDossierInput(input);
  }
  if (input.service === "gemstone") {
    if (hasVedicChartInput(input)) return vedicDossierInput(input);
    if (!input.birthDate) throw new Error("Birth date is required for a gemstone recommendation.");
    const birth = birthNumbers(input.birthDate);
    const name = nameNumber(input.clientName);
    const grid = loShuGrid(input.birthDate);
    return { mode: "numerology-gemstone", birth, name, grid, basis: "Life-path gemstone from birth numerology; full chart review recommended" };
  }
  if (input.service === "tarot") {
    return { tarot: tarotSpread(input) };
  }
  if (input.service === "chart-interpretation") {
    if (input.chartText.length < 80) throw new Error("Provide a detailed existing chart and its calculation source.");
    return { basis: "Practitioner-supplied chart; not independently verified", chart: input.chartText };
  }
  if (input.service === "mobile-numerology") return { mobile: mobileNumber(input.mobile), basis: "Deterministic digit totals" };
  if (input.service === "name-numerology") return { name: nameNumber(input.clientName), basis: "Deterministic Chaldean English-letter totals" };
  const birth = birthNumbers(input.birthDate);
  const grid = loShuGrid(input.birthDate);
  if (input.service === "lo-shu") return { birth, grid, basis: "Deterministic birth-date digits" };
  const name = nameNumber(input.clientName);
  const candidates = input.candidates.map(candidate => ({ name: candidate, calculation: nameNumber(candidate) }));
  if (input.service === "all-in-one") {
    if (input.chartText && input.chartText.length < 80) throw new Error("Provide a detailed existing chart and its calculation source, or leave it empty.");
    return { name, birth, grid, candidates, ...(input.mobile ? { mobile: mobileNumber(input.mobile) } : {}),
      ...(input.includeTarot || input.cards.length > 0 ? { tarot: tarotSpread(input) } : {}),
      ...(input.chartText ? { chart: { basis: "Practitioner-supplied; not independently verified", facts: input.chartText } } : {}),
      scope: { mobile: input.mobile ? "Calculated" : "Not supplied", nameCorrection: candidates.length ? "Candidate totals calculated" : "Candidate spellings needed", tarot: input.cards.length ? "Selected cards supplied" : "Cards not supplied", kundli: input.chartText ? "Supplied chart interpretation only" : "Verified chart source needed", lalKitab: "Reviewed chart and remedy source needed; automatic remedies inactive" },
      basis: "Deterministic numerology; optional supplied chart and cards; no automatic astrology calculation", version: "integrated-consultation-v1" };
  }
  return { name, birth, grid, ...(input.mobile ? { mobile: mobileNumber(input.mobile) } : {}), candidates, basis: "Deterministic calculations; interpretations are belief-based" };
}