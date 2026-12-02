const STONES = [
  "ruby-manik",
  "emerald-panna",
  "yellow-sapphire-pukhraj",
  "blue-sapphire-neelam",
  "diamond-heera",
  "pearl-moti",
  "red-coral-moonga",
  "hessonite-gomed",
  "cats-eye-lahsuniya",
  "rudraksha",
] as const;

export type AiStone = (typeof STONES)[number];

export type AiLook = {
  front: string;
  ringFemale: string;
  ringMale: string;
  pendantFemale: string;
  pendantMale: string;
};

export function aiStoneSlug(navratnaSlug?: string, categorySlug?: string): AiStone | undefined {
  if (navratnaSlug && (STONES as readonly string[]).includes(navratnaSlug)) return navratnaSlug as AiStone;
  if (categorySlug === "rudraksha") return "rudraksha";
  return undefined;
}

export function aiLook(slug: string | undefined): AiLook | undefined {
  if (!slug || !(STONES as readonly string[]).includes(slug)) return undefined;
  const base = `/catalog/ai/${slug}`;
  return {
    front: `${base}-front.jpg`,
    ringFemale: `${base}-ring-female.jpg`,
    ringMale: `${base}-ring-male.jpg`,
    pendantFemale: `${base}-pendant-female.jpg`,
    pendantMale: `${base}-pendant-male.jpg`,
  };
}