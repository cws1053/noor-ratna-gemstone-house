// Assembles the Vedic Astrology & Gemstone Dossier from the computed chart and deterministic numerology.
// Remedies come from fixed traditional lists per planet — nothing is invented per client.
import { vedicChart, SIGNS, NAKSHATRAS, type Planet } from "./vedic";
import { birthNumbers, nameNumber, reduceDigits } from "./numerology";
import { loShuGrid } from "./studio";
import { planetMantras } from "./gem-guidance";
import { GEM, N } from "./studio-writer";

export type DossierInput = { clientName: string; gender: "male" | "female"; birthDate: string; birthTime: string; birthPlace: string; lat: number; lon: number; tz: number };

const WEIGHT: Record<string, string> = { Sun: "5 Ratti (4.57 ct)", Moon: "6 Ratti (5.49 ct)", Mars: "6 Ratti (5.49 ct)", Mercury: "5 Ratti (4.57 ct)", Jupiter: "6 Ratti (5.49 ct)", Venus: "0.5 ct or above", Saturn: "5 Ratti (4.57 ct)", Rahu: "6 Ratti (5.49 ct)", Ketu: "5 Ratti (4.57 ct)" };
const JAPA: Record<string, number> = { Sun: 7000, Moon: 11000, Mars: 10000, Mercury: 9000, Jupiter: 19000, Venus: 16000, Saturn: 23000, Rahu: 18000, Ketu: 17000 };
const FAST: Record<string, string> = { Sun: "Fast on Sundays — one meal before sunset, offer water to the rising Sun.", Moon: "Fast on Mondays — milk, fruit and white foods; worship Shiva.", Mars: "Fast on Tuesdays — avoid salt, recite Hanuman Chalisa.", Mercury: "Fast on Wednesdays — green moong and fruit; worship Ganesha.", Jupiter: "Fast on Thursdays — yellow food only, no salt; worship Guru / Vishnu.", Venus: "Fast on Fridays — white sweets and kheer; worship Lakshmi.", Saturn: "Fast on Saturdays — black sesame and simple food; worship Shani Dev.", Rahu: "Observe Saturday fasts; worship Durga Maa.", Ketu: "Observe Tuesday fasts; worship Ganesha." };
const DAAN: Record<string, string> = { Sun: "Donate wheat, jaggery and copper on Sunday; respect your father.", Moon: "Donate rice, milk and white cloth on Monday; serve your mother.", Mars: "Donate red lentils (masoor), red cloth and jaggery on Tuesday.", Mercury: "Donate green moong, green cloth and books to students on Wednesday.", Jupiter: "Donate chana dal, turmeric and yellow cloth on Thursday; serve teachers.", Venus: "Donate rice, sugar, curd and white clothes to women on Friday.", Saturn: "Donate black sesame, mustard oil and blankets to the needy on Saturday.", Rahu: "Donate black blankets and coconut on Saturday.", Ketu: "Donate a multicoloured blanket and feed stray dogs." };
const RUDRAKSHA: Record<string, [number, string]> = { Sun: [1, "Leadership, confidence and spiritual focus."], Moon: [2, "Emotional harmony and relationships."], Mars: [3, "Burns past karma, removes guilt, boosts courage."], Mercury: [4, "Intellect, memory and communication."], Jupiter: [5, "Health, peace and guru blessings."], Venus: [6, "Love, charm and creative expression."], Saturn: [7, "Wealth stability and relief from delays."], Rahu: [8, "Removes obstacles and confusion."], Ketu: [9, "Inner strength and protection."] };
const LAL_KITAB: Record<string, string[]> = {
  Sun: ["Offer water mixed with jaggery to the rising Sun daily.", "Throw a copper coin into flowing water on a Sunday.", "Avoid accepting gifts from others without returning the favour."],
  Moon: ["Keep a silver glass for drinking water and milk.", "Take your mother's blessings by touching her feet.", "Keep a bowl of water near your head while sleeping and pour it on a plant each morning."],
  Mars: ["Keep a solid silver square in your pocket to stabilise Mars.", "Offer sweet boondi at a Hanuman temple on Tuesdays.", "Keep a red handkerchief with you."],
  Mercury: ["Feed green fodder to cows on Wednesday.", "Wear a copper coin with a hole in a thread.", "Keep your nose clean and avoid harsh words."],
  Jupiter: ["Apply a saffron or turmeric tilak on the forehead.", "Feed jaggery-and-chana to cows on Thursdays to clear Pitra rin.", "Respect teachers, elders and priests."],
  Venus: ["Donate cow ghee, curd and camphor at a temple.", "Keep yourself and your clothes clean and lightly perfumed.", "Feed white cows on Fridays."],
  Saturn: ["Never accept free items of iron, oil or leather — they carry Shani rin.", "Pour mustard oil on a Saturday and donate it.", "Feed crows and serve labourers."],
  Rahu: ["Keep a solid silver ball in your pocket.", "Float coconut in running water.", "Do not keep broken electronics or dead clocks at home."],
  Ketu: ["Feed chapati to a black-and-white dog.", "Wear a gold earring or keep saffron with you.", "Help your maternal uncles when possible."],
};
const LUCKY: Record<number, { numbers: string; colours: string; days: string }> = {
  1: { numbers: "1, 2, 4", colours: "Gold, Orange, Yellow", days: "Sunday, Monday" }, 2: { numbers: "2, 1, 7", colours: "White, Cream, Silver", days: "Monday, Sunday" },
  3: { numbers: "3, 6, 9", colours: "Yellow, Saffron, Pink", days: "Thursday, Tuesday" }, 4: { numbers: "4, 1, 8", colours: "Electric Blue, Grey", days: "Saturday, Sunday" },
  5: { numbers: "5, 1, 6", colours: "Green, Light Grey", days: "Wednesday, Friday" }, 6: { numbers: "6, 3, 9", colours: "White, Pink, Light Blue", days: "Friday, Tuesday" },
  7: { numbers: "7, 2, 1", colours: "Light Green, White", days: "Monday, Sunday" }, 8: { numbers: "8, 4, 6", colours: "Dark Blue, Black, Purple", days: "Saturday, Friday" },
  9: { numbers: "9, 3, 6", colours: "Coral Red, Maroon, Crimson", days: "Tuesday, Thursday" },
};
const CONDUCTOR: Record<number, string> = { 1: "Destiny unfolds through leadership, independence and original ideas.", 2: "Destiny unfolds through partnerships, diplomacy and care for others.", 3: "Destiny unfolds through knowledge, teaching and wise counsel.", 4: "Destiny unfolds through systems, technology and hard work.", 5: "Destiny unfolds through trade, travel and communication.", 6: "Destiny unfolds through family, beauty, arts and service.", 7: "Destiny unfolds through research, spirituality and inner wisdom.", 8: "Destiny unfolds through patience, discipline and long-term building.", 9: "Destiny unfolds through courage, service, defence, land and leadership in crisis." };
const KUA_DIR: Record<number, string> = { 1: "North", 2: "South-West", 3: "East", 4: "South-East", 6: "North-West", 7: "West", 8: "North-East", 9: "South" };
const YANTRA: Record<string, string> = { Sun: "Surya", Moon: "Chandra", Mars: "Mangal", Mercury: "Budh", Jupiter: "Guru (Jupiter)", Venus: "Shukra", Saturn: "Shani", Rahu: "Rahu", Ketu: "Ketu" };
const PLANES = [
  ["Mental Plane", [4, 9, 2], "Sharp intellect, planning power and analytical clarity."], ["Emotional Plane", [3, 5, 7], "Balanced emotions, artistic feeling and resilience."],
  ["Practical Plane", [8, 1, 6], "Execution power, material grounding and organisation."], ["Thought Plane", [4, 3, 8], "Deep thinking, memory and strategic imagination."],
  ["Will Plane", [9, 5, 1], "Iron determination, focus and self-drive."], ["Action Plane", [2, 7, 6], "Ability to convert plans into visible results."],
  ["Golden Yoga (4-5-6)", [4, 5, 6], "Great success yoga — fame, wealth and recognition."], ["Raj Yoga (2-5-8)", [2, 5, 8], "Royal yoga — leadership, prosperity and social status."],
] as const;

export function kuaNumber(year: number, gender: "male" | "female") {
  const y = reduceDigits([...String(year)].reduce((s, d) => s + Number(d), 0));
  let k = gender === "male" ? 11 - y : y + 4; k = reduceDigits(k);
  if (k === 5) k = gender === "male" ? 2 : 8;
  return k;
}
const short = (sign: number) => SIGNS[sign]!;
const ab: Record<string, string> = { Sun: "Su", Moon: "Mo", Mars: "Ma", Mercury: "Me", Jupiter: "Ju", Venus: "Ve", Saturn: "Sa", Rahu: "Ra", Ketu: "Ke" };

export function buildDossier(input: DossierInput, now = new Date()) {
  const chart = vedicChart({ date: input.birthDate, time: input.birthTime, lat: input.lat, lon: input.lon, tz: input.tz }, now);
  const birth = birthNumbers(input.birthDate), name = nameNumber(input.clientName), grid = loShuGrid(input.birthDate);
  const mulank = birth.birthDay, bhagyank = birth.lifePath, kua = kuaNumber(Number(input.birthDate.slice(0, 4)), input.gender);
  const primaryPlanet = chart.lagnaLord, g = GEM[primaryPlanet]!;
  const support = [chart.ninthLord, chart.fifthLord].find(p => p !== primaryPlanet) ?? chart.fifthLord, sg = GEM[support]!;
  const friendly = new Set([primaryPlanet, chart.fifthLord, chart.ninthLord]);
  const avoid = [...new Set(chart.dusthanaLords)].filter(p => !friendly.has(p)).map(p => ({ planet: p, stone: `${GEM[p]!.name} (${GEM[p]!.local})`, houses: [6, 8, 12].filter(h => chart.dusthanaLords[[6, 8, 12].indexOf(h)] === p) }));
  const running = chart.dasha.find(d => d.running);
  const houses = Array.from({ length: 12 }, (_, i) => ({ house: i + 1, sign: (chart.lagna + i) % 12, planets: chart.planets.filter(p => p.house === i + 1).map(p => `${ab[p.name]}${p.retro && p.name !== "Rahu" && p.name !== "Ketu" ? "(R)" : ""}`) }));
  const mantra = (p: Planet | string) => planetMantras[GEM[p]!.slug]!;
  const remedyPlanets = [...new Set([primaryPlanet, support, ...(running ? [running.planet] : [])])];
  const rudra = [...new Set([primaryPlanet, support])].map(p => ({ mukhi: RUDRAKSHA[p]![0], benefit: RUDRAKSHA[p]![1], planet: p, day: GEM[p]!.day }));
  const lucky = LUCKY[mulank]!;
  const summary = `${input.clientName}, born under ${NAKSHATRAS[chart.nakshatra]} nakshatra with ${short(chart.moonSign)} Moon and ${short(chart.lagna)} ascendant, carries a Mulank ${mulank} / Bhagyank ${bhagyank} vibration — ${N[mulank]!.title.toLowerCase()} energy of ${N[mulank]!.strengths}. ${running ? `You are currently running the ${running.planet} Mahadasha (${running.from} – ${running.to}). ` : ""}Your prescribed life-stone is ${g.name} (${g.local}) of ${WEIGHT[primaryPlanet]} in ${g.metal}, supported by ${sg.name} (${sg.local}).`;
  return {
    version: "vedic-dossier-v1",
    basis: "Sidereal positions (Lahiri ayanamsa) from astronomy-engine ephemeris; whole-sign houses; mean lunar node; Vimshottari dasha from Moon's nakshatra; Chaldean name numerology.",
    client: { ...input, ayanamsa: chart.ayanamsa.toFixed(3) },
    summary,
    core: { lagna: short(chart.lagna), lagnaDegree: chart.lagnaDegree.toFixed(2), rashi: short(chart.moonSign), sunSign: short(chart.sunSign), nakshatra: NAKSHATRAS[chart.nakshatra], pada: chart.pada, nakshatraLord: chart.nakshatraLord, rashiLord: chart.rashiLord, lagnaLord: chart.lagnaLord },
    houses: houses.map(h => ({ ...h, sign: short(h.sign) })),
    planets: chart.planets.map(p => ({ name: p.name, sign: short(p.sign), degree: p.degree.toFixed(2), house: p.house, nakshatra: NAKSHATRAS[p.nakshatra], pada: p.pada, motion: p.retro ? "Retro" : "Direct" })),
    yogas: chart.yogas.length ? chart.yogas : ["No major classical yoga detected among the rules checked."],
    dasha: chart.dasha,
    numerology: { mulank, bhagyank, nameNumber: name.number, nameCompound: name.compound, kua, rulingPlanet: `${N[mulank]!.planet} (${GEM[N[mulank]!.planet]!.graha})`, luckyDays: lucky.days, luckyNumbers: lucky.numbers, luckyColours: lucky.colours,
      driver: `Driver (Mulank ${mulank}): ${N[mulank]!.title} — ${N[mulank]!.strengths}.`, conductor: `Conductor (Bhagyank ${bhagyank}): ${CONDUCTOR[bhagyank]}`, name: `Name Number ${name.number}: ${N[name.number]!.title} — your name projects ${N[name.number]!.strengths.split(",").slice(0, 2).join(" and")}.` },
    grid: { counts: grid.counts, missing: grid.missing, present: Object.keys(grid.counts).map(Number).filter(n => grid.counts[n]! > 0) },
    planes: PLANES.map(([plane, nums, meaning]) => ({ plane, numbers: nums.join("-"), status: nums.every(n => grid.counts[n]! > 0) ? "Complete" : `${nums.filter(n => grid.counts[n]! > 0).length} of 3`, meaning })),
    gemstone: { planet: primaryPlanet, name: `${g.name} (${g.local})`, weight: WEIGHT[primaryPlanet] ?? "", metal: g.metal, finger: g.finger, day: g.day, time: "Sunrise", japa: JAPA[primaryPlanet], mantra: mantra(primaryPlanet).roman, devanagari: mantra(primaryPlanet).devanagari,
      why: `${primaryPlanet} rules your ${short(chart.lagna)} ascendant, making ${g.name} your life-stone. It ${g.why}, and strengthens vitality, confidence and the significations of your 1st house.` },
    support: { planet: support, name: `${sg.name} (${sg.local})`, weight: WEIGHT[support] ?? "", metal: sg.metal, finger: sg.finger, day: sg.day, mantra: mantra(support).roman,
      why: `${support} rules a trikona (fortune) house — the ${support === chart.ninthLord ? "9th" : "5th"} — in your chart. ${sg.name} acts as a supporting stone for luck, learning and dharma.` },
    avoid: avoid.map(a => `${a.stone} — ${a.planet} rules the ${a.houses.map(h => `${h}th`).join(" & ")} house (a dusthana) for your lagna.`),
    remedies: {
      mantras: remedyPlanets.map((p, i) => `${p} Beej Mantra${i === 0 ? " (primary)" : ""}: ${mantra(p).roman} — ${i === 0 ? `${JAPA[p]} japa before wearing, then 108 daily` : `108 times on ${GEM[p]!.day}`}`).concat("Maha Mrityunjaya (universal shield): Om Tryambakam Yajamahe Sugandhim Pushtivardhanam, Urvarukamiva Bandhanan Mrityor Mukshiya Maamritat — 11 or 108 daily"),
      fasting: remedyPlanets.slice(0, 2).map(p => FAST[p]!),
      charity: remedyPlanets.slice(0, 2).map(p => DAAN[p]!).concat(`Feed cows on your birth-nakshatra (${NAKSHATRAS[chart.nakshatra]}) day each month.`),
    },
    rudraksha: rudra,
    yantra: [`Install the ${YANTRA[primaryPlanet]} Yantra in copper, energised on ${g.day} at sunrise.`, "Shree Yantra in the North-East for wealth flow; offer kumkum every Friday.", `Keep the ${mulank}-number Numero Yantra in your wallet or workspace.`],
    vastu: [`${KUA_DIR[kua]} is your best direction (Kua ${kua}) — face it while doing important work or negotiations.`, "Sleep with your head towards East or South for restorative energy.", "Keep the North-East corner free of storage, dustbins and shoe racks.", "Light a diya in the South-East each evening; avoid clutter in this zone."],
    doshas: chart.doshas.map(d => ({ ...d, parihar: d.name.startsWith("Manglik") ? (d.present ? "Recite Hanuman Chalisa daily and offer red flowers on Tuesdays; check compatibility before marriage." : "Maintain Tuesday Hanuman worship as a preventive measure.") : d.name.startsWith("Kaal") ? (d.present ? "Perform Kaal Sarp shanti puja at a Shiva temple; chant Om Namah Shivaya 108 times daily." : "Chant Om Namah Shivaya 108 times on Mondays for continued protection.") : (d.present ? "Light a mustard-oil diya under a peepal tree on Saturdays and recite Shani Chalisa." : "Continue Saturday charity to keep Shani favourable.") })),
    lalKitab: [...new Set([...LAL_KITAB[primaryPlanet]!, ...LAL_KITAB[running?.planet ?? support]!, "Do not keep broken mirrors, dead clocks or dried plants inside the home."])],
    ritual: [`Soak the ${g.name} overnight in raw cow's milk, then rinse in Ganga jal.`, `Place it on a ${g.day} morning over the ${YANTRA[primaryPlanet]} yantra with flowers, dhoop and a ghee lamp.`, `Chant the beej mantra ${mantra(primaryPlanet).roman} — ${JAPA[primaryPlanet]} times (or 108 daily over several days).`, `Wear on the ${g.finger} of the right hand at sunrise during Shukla Paksha.`, "Re-energise with 108 japa on the same weekday every month; cleanse quarterly in Ganga jal.", "Have the stone lab-certified and set in an open-back setting so it touches the skin."],
  };
}
export type Dossier = ReturnType<typeof buildDossier>;
