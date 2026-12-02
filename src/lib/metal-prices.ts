// Approximate live-market rates (INR per gram). Update from goldapi / MCX feed as needed.
export type MetalKey = "gold22" | "gold18" | "silver" | "panchdhatu";

export const METAL_RATES: Record<MetalKey, { label: string; pricePerGram: number; note: string }> = {
  gold22: { label: "22K Gold", pricePerGram: 7480, note: "Market rate today" },
  gold18: { label: "18K Gold", pricePerGram: 6120, note: "Market rate today" },
  silver: { label: "Silver 92.5", pricePerGram: 105, note: "Market rate today" },
  panchdhatu: { label: "Panchdhatu", pricePerGram: 480, note: "Vedic 5-metal alloy" },
};

export type SettingKey = "loose" | "ring" | "pendant";

export const SETTING_WEIGHTS: Record<SettingKey, number> = {
  loose: 0,
  ring: 4.5,
  pendant: 3.2,
};

export const SETTING_LABELS: Record<SettingKey, string> = {
  loose: "Loose Gemstone",
  ring: "Ring",
  pendant: "Pendant",
};

export const RING_SIZES: { size: string; mmDiameter: number; mmCircumference: number }[] = [
  { size: "14", mmDiameter: 16.8, mmCircumference: 52.8 },
  { size: "16", mmDiameter: 17.5, mmCircumference: 55.0 },
  { size: "18", mmDiameter: 18.2, mmCircumference: 57.2 },
  { size: "20", mmDiameter: 18.9, mmCircumference: 59.4 },
];

export function metalCost(setting: SettingKey, metal: MetalKey, extraGrams = 0): number {
  if (setting === "loose") return 0;
  const grams = SETTING_WEIGHTS[setting] + extraGrams;
  return Math.round(grams * METAL_RATES[metal].pricePerGram);
}

export type RudrakshaFormKey = "bead" | "pendant" | "bracelet" | "mala";
export type RudrakshaStringKey = "thread" | "silver" | "panchdhatu" | "gold22";

export const RUDRAKSHA_FORMS: Record<RudrakshaFormKey, { label: string; capGrams: number; note: string }> = {
  bead: { label: "Loose Bead", capGrams: 0, note: "Raw energised bead" },
  pendant: { label: "Pendant", capGrams: 1.2, note: "Capped pendant on chain-loop" },
  bracelet: { label: "Bracelet", capGrams: 2.5, note: "Elastic / metal-cap strung" },
  mala: { label: "Mala (108 + 1)", capGrams: 5.0, note: "Full japa mala, hand-knotted" },
};

export const RUDRAKSHA_STRINGS: Record<RudrakshaStringKey, { label: string; pricePerGram: number; addFlat: number }> = {
  thread: { label: "Red Mauli Thread", pricePerGram: 0, addFlat: 51 },
  silver: { label: "Silver 92.5 Cap", pricePerGram: 105, addFlat: 250 },
  panchdhatu: { label: "Panchdhatu Cap", pricePerGram: 480, addFlat: 350 },
  gold22: { label: "22K Gold Cap", pricePerGram: 7480, addFlat: 600 },
};

export function rudrakshaCost(form: RudrakshaFormKey, string: RudrakshaStringKey): number {
  const cap = RUDRAKSHA_FORMS[form].capGrams;
  const s = RUDRAKSHA_STRINGS[string];
  return Math.round(cap * s.pricePerGram + s.addFlat);
}