// Built-in report writer: composes professional guidance from deterministic records only.
// Runs without any external AI service, so reports cost nothing to generate.
import { completeReportSections, serviceReportSections } from "./studio-report";
import { writeVedicDossierReport } from "./dossier-writer";
import type { Dossier } from "./vedic-dossier";
import { planetMantras } from "./gem-guidance";

export const GEM: Record<string, { slug: string; name: string; local: string; graha: string; day: string; finger: string; metal: string; why: string }> = {
  Sun: { slug: "ruby-manik", name: "Ruby", local: "Manik", graha: "Surya", day: "Sunday", finger: "ring finger", metal: "gold or copper", why: "strengthens the Sun's qualities of confidence, self-respect and leadership, helping you step forward with purpose" },
  Moon: { slug: "pearl-moti", name: "Pearl", local: "Moti", graha: "Chandra", day: "Monday", finger: "little finger", metal: "silver", why: "supports the Moon's calm, emotional balance and gentle intuition, helping you respond rather than react" },
  Mars: { slug: "red-coral-moonga", name: "Red Coral", local: "Moonga", graha: "Mangal", day: "Tuesday", finger: "ring finger", metal: "gold or copper", why: "supports Mars' courage, energy and steady action, helping you turn determination into results" },
  Mercury: { slug: "emerald-panna", name: "Emerald", local: "Panna", graha: "Budh", day: "Wednesday", finger: "little finger", metal: "gold", why: "supports Mercury's clear thinking, communication and business sense" },
  Jupiter: { slug: "yellow-sapphire-pukhraj", name: "Yellow Sapphire", local: "Pukhraj", graha: "Guru", day: "Thursday", finger: "index finger", metal: "gold", why: "supports Jupiter's wisdom, growth, generosity and good guidance in life decisions" },
  Venus: { slug: "diamond-heera", name: "Diamond", local: "Heera", graha: "Shukra", day: "Friday", finger: "middle finger", metal: "platinum or white gold", why: "supports Venus' harmony, beauty, creativity and warmth in relationships" },
  Saturn: { slug: "blue-sapphire-neelam", name: "Blue Sapphire", local: "Neelam", graha: "Shani", day: "Saturday", finger: "middle finger", metal: "silver or panchdhatu", why: "supports Saturn's patience, discipline and long-term stability; traditionally worn only after a careful trial period" },
  Rahu: { slug: "hessonite-gomed", name: "Hessonite", local: "Gomed", graha: "Rahu", day: "Saturday", finger: "middle finger", metal: "silver or panchdhatu", why: "supports clarity and grounded ambition under Rahu, helping steady sudden changes" },
  Ketu: { slug: "cats-eye-lahsuniya", name: "Cat's Eye", local: "Lahsuniya", graha: "Ketu", day: "Tuesday", finger: "middle finger", metal: "silver or panchdhatu", why: "supports Ketu's intuition, focus and spiritual insight" },
};
function gemSection(title: string, planet: string, lifePath: number, strengths: string) {
  const g = GEM[planet]!; const m = planetMantras[g.slug];
  return section(title,
    `Suggested gemstone: ${g.name} (${g.local}) for ${g.graha} graha, your Life Path ${lifePath} ruler.`,
    `Why this gemstone is good for you: your Life Path is ruled by ${planet}, and ${g.name} ${g.why}. It complements your natural ${strengths.split(",").slice(0, 2).join(" and")}.`,
    `Wearing details:\n${list([`Day: ${g.day}, in the morning (Shukla Paksha is traditionally preferred)`, `Finger: ${g.finger} of the working hand`, `Metal: ${g.metal}`])}`,
    `Graha ritual for wearing (dharan vidhi):\n${list([`On ${g.day} morning, bathe and sit facing east in a clean, quiet space.`, "Place the ring on a clean cloth and rinse it with raw milk mixed with Ganga jal or clean water.", `Light a diya and incense, offer a flower, and set your intention for ${m?.intention.toLowerCase() ?? "growth"}.`, m ? `Chant the ${g.graha} bija mantra 108 times: ${m.devanagari} (${m.roman}).` : "Chant the graha mantra 108 times.", "Wear the ring with gratitude, and offer a small donation linked to the graha the same day."])}`,
    `Before buying, Parina confirms suitability with your chart, plus quality, weight, treatment and lab certification.`);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Rec = any;
export const N: Record<number, { title: string; planet: string; strengths: string; watch: string; career: string; love: string; practice: string; colour: string; day: string }> = {
  1: { title: "The Leader", planet: "Sun", strengths: "initiative, confidence, originality and the courage to begin", watch: "impatience and a habit of carrying everything alone", career: "leadership roles, entrepreneurship, administration and independent projects", love: "loyal and protective; benefits from sharing decisions openly", practice: "a short morning gratitude to the rising Sun and one clear daily intention", colour: "gold, orange", day: "Sunday" },
  2: { title: "The Peacemaker", planet: "Moon", strengths: "sensitivity, diplomacy, intuition and caring cooperation", watch: "mood swings and difficulty saying no", career: "counselling, hospitality, design, healing and partnership work", love: "deeply caring; needs reassurance and calm communication", practice: "evening journaling and quiet time near water or moonlight", colour: "white, silver", day: "Monday" },
  3: { title: "The Guide", planet: "Jupiter", strengths: "wisdom, optimism, teaching ability and generosity", watch: "scattering energy across too many plans", career: "teaching, advisory work, finance, law, writing and spiritual guidance", love: "warm and expressive; thrives on shared growth", practice: "reading or learning for 15 minutes and respecting teachers and elders", colour: "yellow", day: "Thursday" },
  4: { title: "The Builder", planet: "Rahu", strengths: "discipline, practicality, innovation and hard work", watch: "sudden changes of direction and rigid thinking", career: "technology, engineering, research, systems and unconventional fields", love: "steady and dependable; benefits from flexibility", practice: "a tidy workspace and a fixed weekly plan", colour: "grey, smoky blue", day: "Saturday" },
  5: { title: "The Communicator", planet: "Mercury", strengths: "quick thinking, adaptability, business sense and charm", watch: "restlessness and unfinished commitments", career: "sales, media, trade, travel, marketing and communication", love: "lively and curious; needs variety and honest talk", practice: "one focused task at a time and a short daily walk", colour: "green", day: "Wednesday" },
  6: { title: "The Nurturer", planet: "Venus", strengths: "harmony, beauty, responsibility and devotion to family", watch: "over-giving and seeking perfection", career: "arts, fashion, beauty, hospitality, interiors and care work", love: "romantic and devoted; values comfort and respect", practice: "fresh flowers or soft music at home and a weekly act of self-care", colour: "white, pink, pastel", day: "Friday" },
  7: { title: "The Seeker", planet: "Ketu", strengths: "depth, intuition, research and spiritual insight", watch: "withdrawal and overthinking", career: "research, spirituality, analysis, healing and specialist expertise", love: "private and sincere; needs space and trust", practice: "10 minutes of silent meditation each day", colour: "light grey, multicolour", day: "Tuesday" },
  8: { title: "The Achiever", planet: "Saturn", strengths: "patience, endurance, responsibility and long-term vision", watch: "delays that feel discouraging and carrying worry", career: "management, property, law, industry and long-term enterprises", love: "committed and serious; grows through patience", practice: "service to elders or those in need and consistent routines", colour: "navy, dark blue", day: "Saturday" },
  9: { title: "The Warrior", planet: "Mars", strengths: "energy, courage, compassion and determination", watch: "anger and hasty decisions", career: "defence, sport, medicine, engineering, social causes and leadership", love: "passionate and protective; benefits from patience", practice: "regular exercise and a pause of three breaths before reacting", colour: "red, coral", day: "Tuesday" },
};
const missing: Record<number, string> = { 1: "self-expression and confidence in speaking up", 2: "patience, sensitivity and cooperation", 3: "imagination and creative planning", 4: "order, discipline and organisation", 5: "balance and emotional centre", 6: "home harmony and responsibility", 7: "reflection and learning from experience", 8: "financial discipline and attention to detail", 9: "idealism, ambition and compassion" };
const planes = [{ name: "Mental plane", nums: [4, 9, 2] }, { name: "Emotional plane", nums: [3, 5, 7] }, { name: "Practical plane", nums: [8, 1, 6] }];

function tarotMeaning(name: string, reversed: boolean) {
  const major: Record<string, string> = { "The Fool": "a fresh beginning and trust in the journey", "The Magician": "skill, focus and turning intention into action", "The High Priestess": "intuition and inner knowing", "The Empress": "abundance, nurture and creativity", "The Emperor": "structure, stability and leadership", "The Hierophant": "tradition, guidance and learning", "The Lovers": "meaningful choices and alignment of values", "The Chariot": "determination and forward movement", "Strength": "gentle courage and inner power", "The Hermit": "reflection and inner wisdom", "Wheel of Fortune": "cycles of change and new turning points", "Justice": "fairness, truth and balanced decisions", "The Hanged Man": "pause, surrender and a new perspective", "Death": "endings that make space for renewal", "Temperance": "balance, patience and healing", "The Devil": "awareness of attachments and habits", "The Tower": "sudden clarity and rebuilding on truth", "The Star": "hope, healing and renewed faith", "The Moon": "intuition through uncertainty", "The Sun": "joy, success and vitality", "Judgement": "awakening and a meaningful calling", "The World": "completion, wholeness and achievement" };
  const suit: Record<string, string> = { Wands: "energy, passion and action", Cups: "emotions, love and relationships", Swords: "thoughts, clarity and communication", Pentacles: "work, money and practical matters" };
  const s = Object.keys(suit).find(key => name.endsWith(key));
  const base = major[name] ?? (s ? `themes of ${suit[s]}` : "personal reflection");
  return reversed ? `${base}, asking for inner attention and a slower pace` : base;
}

const section = (title: string, ...lines: (string | false | undefined)[]) => `## ${title}\n\n${lines.filter(Boolean).join("\n\n")}\n`;
const list = (items: string[]) => items.map(item => `- ${item}`).join("\n");

function blocks(service: string, input: Rec, c: Rec) {
  const name = String(input.clientName ?? "the client");
  const question = typeof input.question === "string" && input.question.trim() ? input.question.trim() : "";
  const birth = c.birth, grid = c.grid, nm = c.name, mob = c.mobile;
  const lp = birth ? N[birth.lifePath] : undefined, bd = birth ? N[birth.birthDay] : undefined, nn = nm ? N[nm.number] : undefined;
  const out: Record<string, string> = {};
  out["Consultation overview"] = section("Consultation overview",
    `Dear ${name}, this personal report has been prepared by Noor Ratna by Parina Agravval to bring together your numbers and practical guidance in one place.`,
    question ? `Your question for this consultation: “${question}”` : "This report offers an overall review of your strengths, choices and next steps.",
    `Three priorities for you:\n${list([lp ? `Build on your Life Path ${birth.lifePath} gift of ${lp.strengths.split(",")[0]}.` : "Clarify your main intention for the coming month.", grid?.missing?.length ? `Gently develop ${missing[grid.missing[0]]}.` : "Maintain the balance already visible in your numbers.", "Follow the simple 30-day plan at the end of this report."])}`);
  out["Client profile and calculation method"] = section("Client profile and calculation method",
    list([`Name: ${name}`, birth && `Birth date: ${birth.birthDate}`, mob && `Mobile number: provided`, "Name values: Chaldean system using English letters", "Birth numbers: sum of date digits reduced to a single digit"].filter(Boolean) as string[]));
  if (birth) out["Birth-date numerology"] = section("Birth-date numerology",
    `Birth Day number: ${birth.birthDay} — ${bd!.title}, ruled by ${bd!.planet}. Life Path number: ${birth.lifePath} (total ${birth.compound}) — ${lp!.title}, ruled by ${lp!.planet}.`,
    `Your Life Path reflects ${lp!.strengths}. It asks you to stay mindful of ${lp!.watch}.`,
    `Your Birth Day adds ${bd!.strengths}, shaping how others first experience you.`,
    `Supportive colours: ${lp!.colour}. Favourable day: ${lp!.day}.`);
  if (nm) out["Name numerology and correction"] = section("Name numerology and correction",
    `Your name “${nm.normalized}” totals ${nm.compound}, reducing to ${nm.number} — ${nn!.title}, ruled by ${nn!.planet}.`,
    lp ? (nm.number === birth.lifePath || [birth.lifePath, birth.birthDay].includes(nm.number) ? "Your name number matches one of your birth numbers, which traditionally indicates harmony between name and nature." : `Your name number (${nm.number}) differs from your Life Path (${birth.lifePath}); traditionally a name aligned with ${birth.lifePath}, ${birth.birthDay} or a friendly number is considered supportive.`) : "",
    c.candidates?.length ? `Preferred spellings compared:\n${list(c.candidates.map((x: Rec) => `${x.name}: total ${x.calculation.compound} → ${x.calculation.number}${lp && [birth.lifePath, birth.birthDay].includes(x.calculation.number) ? " (aligned with birth numbers)" : ""}`))}` : "To explore name correction, bring two or three preferred spellings to your follow-up.");
  if (mob) { const m = N[mob.number]!; out["Mobile number numerology"] = section("Mobile number numerology", `Your mobile number totals ${mob.compound}, reducing to ${mob.number} — ${m.title}, ruled by ${m.planet}. This vibration supports ${m.strengths}.`, lp ? (mob.number === birth.lifePath ? "It matches your Life Path, a supportive combination." : `For closer alignment, numbers totalling ${birth.lifePath} or ${birth.birthDay} are traditionally preferred.`) : ""); }
  else if (["all-in-one", "complete-numerology"].includes(service)) out["Mobile number numerology"] = section("Mobile number numerology", "No mobile number was provided. Share it at your follow-up for this reading.");
  if (grid) out["Lo Shu grid analysis"] = section("Lo Shu grid analysis",
    `Present numbers: ${Object.entries(grid.counts).filter(([, v]) => Number(v) > 0).map(([k, v]) => `${k}${Number(v) > 1 ? ` (×${v})` : ""}`).join(", ")}.`,
    grid.missing.length ? `Numbers to develop: ${grid.missing.join(", ")}. Growth themes:\n${list(grid.missing.map((n: number) => `${n}: ${missing[n]}`))}` : "Every number from 1 to 9 is present — a beautifully balanced grid.",
    grid.repeated.length ? `Repeated numbers ${grid.repeated.join(", ")} show qualities that come naturally and in abundance.` : "",
    planes.map(p => `${p.name}: ${p.nums.filter(n => grid.counts[n] > 0).length === 3 ? "complete — a strong area" : `${p.nums.filter(n => grid.counts[n] > 0).length} of 3 present`}`).join(" · "));
  const core = lp ?? nn;
  if (core) {
    out["Career and learning guidance"] = section("Career and learning guidance", `Your numbers favour ${core.career}.`, list(["Choose one skill to deepen over the next three months.", `Use your natural ${core.strengths.split(",")[0]} in your daily work.`, `Watch for ${core.watch}.`]));
    out["Business and money habits"] = section("Business and money habits", list(["Review income and spending every week on a fixed day.", `Begin important decisions on ${core.day} if convenient.`, "Keep written agreements for every partnership."]));
    out["Relationships and marriage guidance"] = section("Relationships and marriage guidance", `In relationships you are ${core.love}.`, list(["Set aside one undistracted conversation each week.", "Express appreciation daily in a small way."]));
    out["Personal wellbeing and meditation"] = section("Personal wellbeing and meditation", `Suggested daily practice: ${core.practice}.`, list(["Five minutes of slow, comfortable breathing each morning.", "A short gratitude note before sleep."]));
  }
  if (service === "all-in-one" || service === "chart-interpretation") out["Kundli and Lal Kitab review"] = section("Kundli and Lal Kitab review", c.chart ? `Chart details supplied:\n\n${String(c.chart.facts ?? c.chart)}` : "A detailed Kundli and Lal Kitab review is done personally by Parina from your verified birth time and place.", "Personal remedies are given after Parina reviews the chart in consultation.");
  const tarot = c.tarot ?? (c.cards ? c : undefined);
  if (tarot?.cards?.length) {
    const subtitle = tarot.spreadName ? `${tarot.spreadName}${tarot.shuffleCount ? ` · deck shuffled ${tarot.shuffleCount} times` : ""}.` : "Six Major Arcana cards in the universal spread.";
    out["Tarot reflection"] = section("Tarot reflection", subtitle, ...tarot.cards.map((card: Rec, i: number) => `**${i + 1}. ${tarot.spread[i]} — ${card.name}${card.reversed ? " (reversed)" : ""}**: ${tarotMeaning(card.name, card.reversed)}`), "Read the spread as a snapshot of the moment — reflect rather than treat it as fixed fate.");
  }
  else if (service === "all-in-one") out["Tarot reflection"] = section("Tarot reflection", "No tarot cards were drawn for this report. A personal reading can be arranged with Parina.");
  if (service === "all-in-one") out["Gemstone and devotional guidance"] = lp ? gemSection("Gemstone and devotional guidance", lp.planet, birth.lifePath, lp.strengths) : section("Gemstone and devotional guidance", "Add a birth date to receive a personal gemstone suggestion.");
  else if (lp) out["Gemstone suggestion"] = gemSection("Gemstone suggestion", lp.planet, birth.lifePath, lp.strengths);
  if (service === "all-in-one") out["Your 30-day action plan"] = section("Your 30-day action plan", list([`Week 1: ${core?.practice ?? "daily intention"} — every morning. Review: did I start the day with clarity?`, "Week 2: one focused hour on your main goal — five days. Review: what progress did I see?", "Week 3: one meaningful conversation — twice. Review: what did I learn about others?", "Week 4: reflect and plan next month — once. Review: what will I continue?"]));
  const closing = "For a personal consultation, gemstone selection, Kundli or healing session, connect with Parina Agravval on WhatsApp at +91 99678 35669.";
  out["Next steps"] = section("Next steps", closing);
  out["Follow-up with Parina"] = section("Follow-up with Parina", closing);
  return out;
}

function writeNumerologyGemstoneReport(input: Rec, c: Rec) {
  const parts = blocks("gemstone", input, c);
  const birth = c.birth as Rec;
  const lp = N[birth.lifePath]!;
  const order = ["Consultation overview", "Client profile and calculation method", "Birth-date numerology", "Gemstone recommendation", "Next steps"] as const;
  parts["Gemstone recommendation"] = gemSection("Gemstone recommendation", lp.planet, birth.lifePath, lp.strengths);
  parts["Next steps"] = section("Next steps", "A full Kundli review with birth time and place will refine this suggestion. Connect with Parina on WhatsApp at +91 99678 35669.");
  return order.map((title) => parts[title] ?? "").join("\n");
}

export function writeStudioReport(service: string, input: Rec, calculations: Rec) {
  const c = calculations ?? {};
  if (service === "vedic-dossier") return writeVedicDossierReport(c as Dossier, "full");
  if (service === "astrology") return writeVedicDossierReport(c as Dossier, "astrology");
  if (service === "lal-kitab") return writeVedicDossierReport(c as Dossier, "lal-kitab");
  if (service === "gemstone") {
    if (c.mode === "numerology-gemstone") return writeNumerologyGemstoneReport(input, c);
    return writeVedicDossierReport(c as Dossier, "gemstone");
  }
  const calc = service === "tarot" ? { tarot: c.tarot ?? c } : c;
  const parts = blocks(service, input, calc);
  const order = service === "all-in-one" ? [...completeReportSections] : serviceReportSections[service] ?? Object.keys(parts);
  const body = order.map((title) => parts[title] ?? section(title, "This section will be covered in your personal consultation.")).join("\n");
  return `${body}\n`;
}
