import { REPORT_DISCLAIMER } from "./services";
import { loShuLayout } from "./studio";
import type { Dossier } from "./vedic-dossier";

const h = (title: string, ...lines: string[]) => `## ${title}\n\n${lines.filter(Boolean).join("\n\n")}\n`;
const bullets = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

export function writeVedicDossierReport(d: Dossier, focus: "full" | "astrology" | "gemstone" | "lal-kitab" = "full") {
  const n = d.numerology;
  const parts: string[] = [];
  parts.push(
    h(
      "Consultation overview",
      d.summary,
      `This report uses ${d.basis}.`,
    ),
  );
  if (focus !== "gemstone") {
    parts.push(
      h(
        "Birth details and chart method",
        bullets([
          `Name: ${d.client.clientName}`,
          `Date of birth: ${d.client.birthDate}`,
          `Time: ${d.client.birthTime}`,
          `Place: ${d.client.birthPlace}`,
          `Coordinates: ${d.client.lat}, ${d.client.lon}`,
          `Time zone: GMT ${d.client.tz >= 0 ? "+" : ""}${d.client.tz}`,
          `Ayanamsa (Lahiri): ${d.client.ayanamsa}°`,
        ]),
      ),
      h(
        "Kundli summary",
        bullets([
          `Lagna (ascendant): ${d.core.lagna} at ${d.core.lagnaDegree}°`,
          `Moon sign (Rashi): ${d.core.rashi}`,
          `Sidereal Sun sign: ${d.core.sunSign}`,
          `Birth nakshatra: ${d.core.nakshatra}, pada ${d.core.pada}`,
          `Nakshatra lord: ${d.core.nakshatraLord}`,
          `Lagna lord: ${d.core.lagnaLord}`,
        ]),
        d.yogas.length ? `Yogas noted:\n${bullets(d.yogas)}` : "",
      ),
      h(
        "Planetary positions",
        bullets(d.planets.map((p) => `${p.name}: ${p.sign} ${p.degree}° · house ${p.house} · ${p.nakshatra} pada ${p.pada} · ${p.motion}`)),
      ),
      h(
        "Vimshottari dasha",
        bullets(
          d.dasha.map((row) =>
            `${row.planet} · ${row.from} – ${row.to}${row.running ? " (running now)" : ""}`,
          ),
        ),
      ),
    );
  }
  if (focus === "full" || focus === "astrology") {
    parts.push(
      h(
        "Life themes from your chart",
        `Mulank ${n.mulank} and Bhagyank ${n.bhagyank}: ${n.driver}`,
        n.conductor,
        n.name,
        `Lucky numbers: ${n.luckyNumbers}. Colours: ${n.luckyColours}. Favourable days: ${n.luckyDays}.`,
      ),
    );
  }
  if (focus === "full" || focus === "astrology") {
    const grid = d.grid;
    parts.push(
      h(
        "Lo Shu grid",
        `Present digits: ${grid.present.join(", ") || "none"}.`,
        grid.missing.length ? `Development themes for missing digits: ${grid.missing.join(", ")}.` : "All digits 1–9 appear in the birth date grid.",
        bullets(d.planes.map((p) => `${p.plane} (${p.numbers}): ${p.status} — ${p.meaning}`)),
      ),
    );
  }
  if (focus === "full" || focus === "gemstone") {
    parts.push(
      h(
        "Gemstone recommendation",
        `Primary life-stone: ${d.gemstone.name} — ${d.gemstone.weight} set in ${d.gemstone.metal}.`,
        d.gemstone.why,
        bullets([
          `Finger: ${d.gemstone.finger}`,
          `Day and time: ${d.gemstone.day} at ${d.gemstone.time}`,
          `Recommended japa before wearing: ${d.gemstone.japa}`,
          `Mantra: ${d.gemstone.mantra}`,
          `Devanāgarī: ${d.gemstone.devanagari}`,
        ]),
      ),
      h(
        "Supporting gemstone",
        `${d.support.name} — ${d.support.why}`,
        bullets([`Wear on ${d.support.finger}, ${d.support.metal}, ${d.support.day}. Mantra: ${d.support.mantra}`]),
      ),
      d.avoid.length
        ? h("Stones to avoid without chart review", bullets(d.avoid))
        : "",
      h(
        "Wearing ritual",
        bullets(d.ritual),
      ),
    );
  }
  if (focus === "full" || focus === "lal-kitab") {
    parts.push(
      h(
        "Lal Kitab remedies",
        bullets(d.lalKitab),
      ),
      h(
        "Mantras, fasting and charity",
        bullets([...d.remedies.mantras, ...d.remedies.fasting, ...d.remedies.charity]),
      ),
      d.doshas.length
        ? h(
            "Dosha notes",
            bullets(d.doshas.map((x) => `${x.name}: ${x.present ? "present" : "not detected"} — ${x.parihar}`)),
          )
        : "",
    );
  }
  if (focus === "full") {
    parts.push(
      h("Rudraksha", bullets(d.rudraksha.map((r) => `${r.mukhi}-mukhi (${r.planet}): ${r.benefit} · ${r.day}`))),
      h("Yantra and vastu", bullets([...d.yantra, ...d.vastu])),
      h(
        "Lo Shu layout reference",
        loShuLayout.map((row) => row.join(" · ")).join("\n"),
      ),
    );
  }
  parts.push(
    h(
      "Next steps",
      "For suitability testing, certification and a personal review of this chart, connect with Parina Agravval on WhatsApp at +91 99678 35669.",
      REPORT_DISCLAIMER,
    ),
  );
  return parts.join("\n");
}