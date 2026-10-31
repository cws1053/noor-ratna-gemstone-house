export type RudrakshaVariety = {
  mukhi: number;
  deity: string;
  focus: string;
  note: string;
};

// Traditional deity names and qualities follow widely circulated Shaiva devotional
// lists. They are not claims about a particular bead, and traditions differ.
export const rudraksha: RudrakshaVariety[] = [
  { mukhi: 1, deity: "Shiva (Paramashiva)", focus: "Pure awareness and meditation", note: "Often placed as the guru bead at the head of a mala." },
  { mukhi: 2, deity: "Devi Gauri", focus: "Harmony and tenderness in relationships", note: "A common choice for married life and family peace." },
  { mukhi: 3, deity: "Agni", focus: "Warmth, energy and release of guilt", note: "Named for the fire deva in devotional lists." },
  { mukhi: 4, deity: "Brahma", focus: "Learning, memory and creative expression", note: "Some traditions also link it with Mercury." },
  { mukhi: 5, deity: "Sadashiva", focus: "Steady peace and daily practice", note: "The most widely worn mukhi for everyday prayer and japa." },
  { mukhi: 6, deity: "Kartikeya", focus: "Focus, speech and self-discipline", note: "Often chosen by students and speakers." },
  { mukhi: 7, deity: "Mahalakshmi", focus: "Prosperity and abundance", note: "Commonly kept where household finances are discussed." },
  { mukhi: 8, deity: "Ganesha", focus: "Removing obstacles and new beginnings", note: "Often worn before new work, travel or a venture." },
  { mukhi: 9, deity: "Durga", focus: "Courage and protection", note: "Frequently chosen for fearlessness and grounding." },
  { mukhi: 10, deity: "Vishnu", focus: "Protection of the household", note: "Described in some lists as holding the ten guardian forms." },
  { mukhi: 11, deity: "Ekadasha Rudra", focus: "Strength, discipline and focus", note: "Sometimes linked with Hanuman worship." },
  { mukhi: 12, deity: "Surya (Aditya)", focus: "Vitality, confidence and leadership", note: "Associated with the sun's traditional qualities." },
  { mukhi: 13, deity: "Kamadeva", focus: "Desire, attraction and fulfilment", note: "Some traditions name Indra or Lakshmi instead." },
  { mukhi: 14, deity: "Shiva (Deva Dhaneshvara)", focus: "Meditation and combined qualities", note: "Held by some traditions to carry the virtue of all mukhi counts." },
  { mukhi: 15, deity: "Pasupati Shiva", focus: "Devotion and inner stillness", note: "Kept mainly for prayer and meditation." },
  { mukhi: 16, deity: "Ishani Shiva", focus: "Contentment and satisfaction", note: "Less commonly seen; ask for clear photographs." },
  { mukhi: 17, deity: "Narayana", focus: "Steadiness of mind and confidence", note: "Used by some traditions for contemplative practice." },
  { mukhi: 18, deity: "Bhumi (Bhama)", focus: "Groundedness and prosperity", note: "Sometimes described as the bead of the earth." },
  { mukhi: 19, deity: "Narayana", focus: "Wisdom and liberation", note: "Rare; mostly referenced in meditation traditions." },
  { mukhi: 20, deity: "Brahma", focus: "Creativity and self-expression", note: "Rare; confirm the mukhi count from clear photographs." },
  { mukhi: 21, deity: "Kubera", focus: "Wealth and abundance", note: "Rare; asked for in traditional wealth practices." },
];

// The six beads most often asked for day to day. The full one-to-twenty-one
// list stays on the Rudraksha guide page.
export const RUDRAKSHA_FEATURED_MUKHI = [1, 5, 7, 9, 11, 14];
export const rudrakshaFeatured = rudraksha.filter((r) => RUDRAKSHA_FEATURED_MUKHI.includes(r.mukhi));

export const rudrakshaFormats = [
  { name: "Single bead pendant", text: "One bead in a thread or metal setting, worn close to the body." },
  { name: "Mala of 108 beads", text: "A full strand for counting mantra repetitions, closed by a guru bead." },
  { name: "Bracelet", text: "Smaller beads on a strong thread for daily wear; ask about size and thread." },
  { name: "Worship bead", text: "A bead kept on the altar or in a clean cloth pouch for prayer." },
];

export const RUDRAKSHA_NOTE = "Mukhi means the natural faces or lines marked on a bead. The deities and qualities above follow widely circulated devotional traditions, which differ from one another, and are not claims about any particular bead. Actual photographs, bead size, mukhi count, any treatment and price are confirmed for the bead Parina offers you.";

export function rudrakshaEnquiry(mukhi: number) {
  return `Namaste Parina, I would like guidance on a ${mukhi}-mukhi Rudraksha bead. Please share available options, actual photographs and prices.`;
}
