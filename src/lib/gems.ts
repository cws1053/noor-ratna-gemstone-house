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
