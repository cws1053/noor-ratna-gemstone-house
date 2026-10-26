import ruby from "@/assets/ruby.jpg";
import pearl from "@/assets/pearl.jpg";
import coral from "@/assets/coral.jpg";
import emerald from "@/assets/emerald.jpg";
import yellow from "@/assets/yellow-sapphire.jpg";
import diamond from "@/assets/diamond.jpg";
import blue from "@/assets/blue-sapphire.jpg";
import hessonite from "@/assets/hessonite.jpg";
import catseye from "@/assets/cats-eye.jpg";

export type Gem = {
  slug: string; name: string; hindi: string; local: string; planet: string;
  tagline: string; price: number; image: string; benefits: string[];
  day: string; finger: string; metal: string;
};

export const gemGuides: Record<string, { identity: string; care: string; buying: string }> = {
  "ruby-manik": { identity: "Ruby is the red variety of corundum. Its colour can range from pinkish red to deep red; colour, clarity and treatments affect value.", care: "Use lukewarm water and a soft cloth. Ask about treatments before using ultrasonic or steam cleaning.", buying: "Ask whether the ruby is natural or laboratory-grown, whether it has been heated or filled, and for a matching laboratory report." },
  "pearl-moti": { identity: "Pearls form within molluscs and may be natural or cultured. Lustre, surface quality, shape and size help distinguish their appearance and value.", care: "Wipe gently after wear. Keep away from perfume, chemicals and prolonged soaking; store separately from harder gems.", buying: "Confirm whether it is natural or cultured, its type and any colour treatment. Do not infer origin from appearance alone." },
  "red-coral-moonga": { identity: "Precious coral is an organic gem, usually polished into smooth cabochons. Colour and texture vary, and imitation or dyed materials are also sold.", care: "Clean with a damp soft cloth. Avoid acids, harsh cleaners, heat and impacts.", buying: "Ask about material identification, dyeing and lawful sourcing. Species and trade restrictions can differ by location." },
  "emerald-panna": { identity: "Emerald is the green variety of beryl. Visible inclusions are common, and clarity enhancement with oils or resins should be disclosed.", care: "Use gentle hand cleaning with lukewarm water. Avoid steam, ultrasonic cleaning and sudden temperature changes.", buying: "Confirm the extent and type of clarity enhancement. Request stone-specific weight and identification, not a generic certificate." },
  "yellow-sapphire-pukhraj": { identity: "Yellow sapphire is a yellow variety of corundum. Tone and saturation vary; heating and other colour treatments can influence its value.", care: "Clean gently with a soft brush and mild soapy water. Ask about treatment before mechanical cleaning.", buying: "Ask for natural or laboratory-grown status, treatment disclosure and an independent identification report." },
  "diamond-heera": { identity: "Diamond is crystalline carbon. Cut, colour, clarity and carat weight are important, alongside natural or laboratory-grown status.", care: "Use mild soapy water and a soft brush. Protect settings from knocks and have loose fittings checked.", buying: "Confirm natural or laboratory-grown status and match the grading report to the actual stone. Carat alone does not determine price." },
  "blue-sapphire-neelam": { identity: "Blue sapphire is blue corundum. Its hue, tone, clarity and treatment history affect appearance and value.", care: "Gentle soapy-water cleaning is suitable for many stones. Confirm treatments before steam or ultrasonic cleaning.", buying: "Ask specifically about heating, diffusion treatments and laboratory-grown status. Traditional beliefs are not guaranteed outcomes." },
  "hessonite-gomed": { identity: "Hessonite is a variety of grossular garnet, often honey-yellow to orange-brown. Colour, clarity and cut influence its appearance.", care: "Use mild soap, lukewarm water and a soft cloth. Avoid thermal shock, impacts and harsh cleaners.", buying: "Confirm the gem species and variety rather than relying on colour or its trade name. Request weight and any treatment disclosure." },
  "cats-eye-lahsuniya": { identity: "Cat’s-eye describes an optical band of light called chatoyancy. Chrysoberyl cat’s-eye is distinct from other gems with a similar effect.", care: "Use a soft cloth and gentle cleaning; care depends on the actual gem species. Avoid impacts and harsh chemicals.", buying: "Ask which mineral the stone is, how clearly its eye moves under light, and whether it is natural or treated." },
};

export const PHONE = "919967835669";
export const PHONE_DISPLAY = "+91 99678 35669";
export const WHATSAPP = `https://wa.me/${PHONE}`;

export const gems: Gem[] = [
  { slug: "ruby-manik", name: "Ruby", hindi: "माणिक", local: "Manik", planet: "Sun · Surya", tagline: "The King of Gems — authority, vitality & leadership.", price: 10000, image: ruby, benefits: ["Boosts confidence & leadership", "Improves health & vitality", "Brings recognition from authority"], day: "Sunday", finger: "Ring finger", metal: "Gold or copper" },
  { slug: "pearl-moti", name: "Pearl", hindi: "मोती", local: "Moti", planet: "Moon · Chandra", tagline: "The Ocean's Teardrop — calm, intuition & emotional harmony.", price: 10000, image: pearl, benefits: ["Calms the mind", "Improves sleep & emotional balance", "Strengthens relationships"], day: "Monday", finger: "Little finger", metal: "Silver" },
  { slug: "red-coral-moonga", name: "Red Coral", hindi: "मूंगा", local: "Moonga", planet: "Mars · Mangal", tagline: "The Warrior's Stone — courage, energy & protection.", price: 10000, image: coral, benefits: ["Builds courage & stamina", "Reduces Mangal dosha", "Helps in property matters"], day: "Tuesday", finger: "Ring finger", metal: "Gold or copper" },
  { slug: "emerald-panna", name: "Emerald", hindi: "पन्ना", local: "Panna", planet: "Mercury · Budh", tagline: "The Scholar's Gem — intellect, speech & business.", price: 10000, image: emerald, benefits: ["Sharpens intellect & memory", "Improves communication", "Brings success in business"], day: "Wednesday", finger: "Little finger", metal: "Gold" },
  { slug: "yellow-sapphire-pukhraj", name: "Yellow Sapphire", hindi: "पुखराज", local: "Pukhraj", planet: "Jupiter · Guru", tagline: "The Guru's Blessing — wisdom, wealth & marriage.", price: 12000, image: yellow, benefits: ["Attracts wealth & prosperity", "Blesses marriage", "Brings wisdom & good fortune"], day: "Thursday", finger: "Index finger", metal: "Gold" },
  { slug: "diamond-heera", name: "Diamond", hindi: "हीरा", local: "Heera", planet: "Venus · Shukra", tagline: "The Eternal Stone — love, luxury & artistic brilliance.", price: 25000, image: diamond, benefits: ["Enhances love & charm", "Brings luxury & comfort", "Boosts creativity"], day: "Friday", finger: "Middle finger", metal: "Platinum or white gold" },
  { slug: "blue-sapphire-neelam", name: "Blue Sapphire", hindi: "नीलम", local: "Neelam", planet: "Saturn · Shani", tagline: "The Most Powerful Navratna — discipline & karmic justice.", price: 12000, image: blue, benefits: ["Fast results in career", "Protects from Sade Sati", "Brings focus & discipline"], day: "Saturday", finger: "Middle finger", metal: "Silver or panchdhatu" },
  { slug: "hessonite-gomed", name: "Hessonite", hindi: "गोमेद", local: "Gomed", planet: "Rahu · North Node", tagline: "Taming the Shadow — career, fame, foreign fortune.", price: 10000, image: hessonite, benefits: ["Removes Rahu's confusion", "Success in politics & foreign lands", "Protects from hidden enemies"], day: "Saturday", finger: "Middle finger", metal: "Silver" },
  { slug: "cats-eye-lahsuniya", name: "Cat's Eye", hindi: "लहसुनिया", local: "Lahsuniya", planet: "Ketu · South Node", tagline: "The Mystical Eye — protection, sudden wealth, mokṣa.", price: 10000, image: catseye, benefits: ["Shields from evil eye", "Brings sudden gains", "Deepens spiritual growth"], day: "Tuesday", finger: "Little finger", metal: "Silver" },
];

export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;
