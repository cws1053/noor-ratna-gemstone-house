// Vedic (sidereal, Lahiri) chart engine built on astronomy-engine ephemeris calculations.
// Deterministic: same birth data always yields the same chart. Whole-sign houses from the lagna.
import * as A from "astronomy-engine";

export const SIGNS = ["Mesha (Aries)", "Vrishabha (Taurus)", "Mithuna (Gemini)", "Karka (Cancer)", "Simha (Leo)", "Kanya (Virgo)", "Tula (Libra)", "Vrischika (Scorpio)", "Dhanu (Sagittarius)", "Makara (Capricorn)", "Kumbha (Aquarius)", "Meena (Pisces)"];
export const SIGN_LORD = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
export const NAKSHATRAS = ["Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha", "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"];
export const DASHA_ORDER = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"] as const;
export const DASHA_YEARS: Record<string, number> = { Ketu: 7, Venus: 20, Sun: 6, Moon: 10, Mars: 7, Rahu: 18, Jupiter: 16, Saturn: 19, Mercury: 17 };
export const PLANETS = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Rahu", "Ketu"] as const;
export type Planet = (typeof PLANETS)[number];

const norm = (d: number) => ((d % 360) + 360) % 360;
const rad = Math.PI / 180;
export function lahiriAyanamsa(date: Date) {
  // Lahiri (Chitrapaksha): 23°51'26" at J2000.0 with general precession of ~50.29"/year.
  const years = (date.getTime() - Date.UTC(2000, 0, 1, 12)) / (365.25 * 86400000);
  return 23.85722 + (50.2888 / 3600) * years + (0.000222 / 3600) * years * years;
}
function tropical(body: Planet, time: A.AstroTime) {
  if (body === "Rahu" || body === "Ketu") {
    const T = time.tt / 36525;
    const node = norm(125.04452 - 1934.136261 * T + 0.0020708 * T * T + T * T * T / 450000);
    return body === "Rahu" ? node : norm(node + 180);
  }
  if (body === "Moon") return A.EclipticGeoMoon(time).lon;
  const vec = A.GeoVector(body as A.Body, time, true);
  const ect = A.RotateVector(A.Rotation_EQJ_ECT(time), vec);
  return A.SphereFromVector(ect).lon;
}
function obliquity(time: A.AstroTime) { return A.e_tilt(time).tobl; }
function ascendant(time: A.AstroTime, lat: number, lon: number) {
  const ramc = norm(A.SiderealTime(time) * 15 + lon) * rad, eps = obliquity(time) * rad;
  return norm(Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(lat * rad) * Math.sin(eps))) / rad);
}

export type BirthInput = { date: string; time: string; lat: number; lon: number; tz: number };
export function birthInstant({ date, time, tz }: BirthInput) {
  const [y, m, d] = date.split("-").map(Number); const [h, min] = (time || "12:00").split(":").map(Number);
  return new Date(Date.UTC(y!, m! - 1, d!, h!, min!) - tz * 3600000);
}
export function siderealPositions(when: Date, lat?: number, lon?: number) {
  const time = A.MakeTime(when), ayan = lahiriAyanamsa(when);
  const later = A.MakeTime(new Date(when.getTime() + 43200000)), earlier = A.MakeTime(new Date(when.getTime() - 43200000));
  const planets = PLANETS.map(name => {
    const lonSid = norm(tropical(name, time) - ayan);
    let delta = tropical(name, later) - tropical(name, earlier); if (delta > 180) delta -= 360; if (delta < -180) delta += 360;
    const retro = name === "Rahu" || name === "Ketu" ? true : name === "Sun" || name === "Moon" ? false : delta < 0;
    return { name, longitude: lonSid, sign: Math.floor(lonSid / 30), degree: lonSid % 30, nakshatra: Math.floor(lonSid / (360 / 27)), pada: Math.floor((lonSid % (360 / 27)) / (360 / 108)) + 1, retro };
  });
  const asc = lat !== undefined && lon !== undefined ? norm(ascendant(time, lat, lon) - ayan) : undefined;
  return { ayanamsa: ayan, planets, ascendant: asc };
}
const fmtDate = (d: Date) => d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });

export function vimshottari(moonLongitude: number, birth: Date, now = new Date()) {
  const span = 360 / 27, nak = Math.floor(moonLongitude / span), fraction = (moonLongitude % span) / span;
  const startIndex = nak % 9, lord = DASHA_ORDER[startIndex]!;
  const yearMs = 365.25 * 86400000;
  let start = new Date(birth.getTime() - fraction * DASHA_YEARS[lord]! * yearMs);
  return Array.from({ length: 9 }, (_, i) => {
    const planet = DASHA_ORDER[(startIndex + i) % 9]!, years = DASHA_YEARS[planet]!;
    const end = new Date(start.getTime() + years * yearMs);
    const row = { planet, years, from: fmtDate(start), to: fmtDate(end), running: now >= start && now < end };
    start = end; return row;
  });
}

export function vedicChart(input: BirthInput, now = new Date()) {
  const when = birthInstant(input);
  const pos = siderealPositions(when, input.lat, input.lon);
  const lagna = Math.floor(pos.ascendant! / 30);
  const planets = pos.planets.map(p => ({ ...p, house: ((p.sign - lagna + 12) % 12) + 1 }));
  const moon = planets.find(p => p.name === "Moon")!, sun = planets.find(p => p.name === "Sun")!;
  const house = (n: Planet) => planets.find(p => p.name === n)!.house;
  const lordOf = (h: number) => SIGN_LORD[(lagna + h - 1) % 12]!;
  // Yogas — classical rule checks only.
  const yogas: string[] = [];
  const jupFromMoon = ((planets.find(p => p.name === "Jupiter")!.sign - moon.sign + 12) % 12) + 1;
  if ([1, 4, 7, 10].includes(jupFromMoon)) yogas.push("Gajakesari Yoga — Jupiter in a kendra from the Moon: wisdom, respect and protection.");
  if ([1, 4, 7, 10].includes(house("Jupiter"))) yogas.push("Jupiter in a kendra from the lagna — guidance, ethics and support from elders.");
  if (sun.sign === planets.find(p => p.name === "Mercury")!.sign) yogas.push("Budhaditya Yoga — Sun with Mercury: intelligence, communication and recognition.");
  if (moon.sign === planets.find(p => p.name === "Mars")!.sign) yogas.push("Chandra-Mangal Yoga — Moon with Mars: drive and earning ability.");
  // Doshas
  const marsH = house("Mars"), marsFromMoon = ((planets.find(p => p.name === "Mars")!.sign - moon.sign + 12) % 12) + 1;
  const manglikHouses = [1, 2, 4, 7, 8, 12];
  const manglik = manglikHouses.includes(marsH) || manglikHouses.includes(marsFromMoon);
  const rahu = planets.find(p => p.name === "Rahu")!.longitude;
  const sides = planets.filter(p => p.name !== "Rahu" && p.name !== "Ketu").map(p => norm(p.longitude - rahu) < 180);
  const kaalSarp = sides.every(Boolean) || sides.every(s => !s);
  const saturnNow = siderealPositions(now).planets.find(p => p.name === "Saturn")!;
  const satFromMoon = ((saturnNow.sign - moon.sign + 12) % 12) + 1;
  const sadeSati = [12, 1, 2].includes(satFromMoon), dhaiya = [4, 8].includes(satFromMoon);
  return {
    ayanamsa: pos.ayanamsa, lagna, lagnaDegree: pos.ascendant! % 30, planets,
    moonSign: moon.sign, sunSign: sun.sign, nakshatra: moon.nakshatra, pada: moon.pada,
    nakshatraLord: DASHA_ORDER[moon.nakshatra % 9]!, rashiLord: SIGN_LORD[moon.sign]!,
    lagnaLord: SIGN_LORD[lagna]!, fifthLord: lordOf(5), ninthLord: lordOf(9),
    dusthanaLords: [6, 8, 12].map(lordOf),
    dasha: vimshottari(moon.longitude, when, now), yogas,
    doshas: [
      { name: "Manglik Dosha (Mangal Dosha)", present: manglik, note: manglik ? `Mars occupies house ${marsH} from the lagna (house ${marsFromMoon} from the Moon), a classical Manglik placement.` : "Mars is outside the Manglik houses from both the lagna and the Moon." },
      { name: "Kaal Sarp Dosha", present: kaalSarp, note: kaalSarp ? "All seven planets fall on one side of the Rahu-Ketu axis." : "Planets fall on both sides of the Rahu-Ketu axis; Kaal Sarp yoga is not formed." },
      { name: "Shani Sade Sati / Dhaiya", present: sadeSati || dhaiya, note: `Saturn currently transits ${SIGNS[saturnNow.sign]}, house ${satFromMoon} from your Moon — ${sadeSati ? "within the Sade Sati window" : dhaiya ? "a Dhaiya (small panoti) period" : "outside the Sade Sati and Dhaiya windows"}.` },
    ],
  };
}
export type VedicChart = ReturnType<typeof vedicChart>;
