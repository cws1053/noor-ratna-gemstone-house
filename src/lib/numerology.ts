import { z } from "zod";

const nameSchema = z.string().trim().min(1).max(120).regex(/^[A-Za-z .'-]+$/, "Use an English-letter transliteration of the name.");
const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((date) => {
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date && date >= "1800-01-01" && date <= new Date().toISOString().slice(0, 10);
}, "Enter a valid past birth date.");
const chaldean: Record<string, number> = Object.fromEntries(
  ["AIJQY", "BKR", "CGLS", "DMT", "EHNX", "UVW", "OZ", "FP"].flatMap((letters, i) => [...letters].map((letter) => [letter, i + 1])),
);
export function reduceDigits(total: number): number {
  if (!Number.isSafeInteger(total) || total < 0) throw new Error("Invalid number total");
  while (total > 9) total = [...String(total)].reduce((sum, digit) => sum + Number(digit), 0);
  return total;
}
export function nameNumber(name: string) {
  const normalized = nameSchema.parse(name).toUpperCase().replace(/[^A-Z]/g, "");
  if (!normalized) throw new Error("Name must contain letters");
  const compound = [...normalized].reduce((sum, letter) => sum + (chaldean[letter] ?? 0), 0);
  return { normalized, compound, number: reduceDigits(compound), system: "Chaldean", version: "chaldean-english-v1", masterNumbersRetained: false };
}
export function birthNumbers(date: string) {
  const birthDate = dateSchema.parse(date);
  const compound = [...birthDate.replace(/-/g, "")].reduce((sum, digit) => sum + Number(digit), 0);
  return { birthDate, birthDay: reduceDigits(Number(birthDate.slice(8))), lifePath: reduceDigits(compound), compound, version: "date-digit-sum-v1", masterNumbersRetained: false };
}
export function mobileNumber(value: string) {
  const digits = z.string().regex(/^\d{10}$/, "Enter 10 digits without a country code.").parse(value);
  const compound = [...digits].reduce((sum, digit) => sum + Number(digit), 0);
  return { compound, number: reduceDigits(compound), version: "mobile-10-digit-v1" };
}