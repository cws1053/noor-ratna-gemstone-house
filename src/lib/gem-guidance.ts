export const PHONE_GEM_PREVIEW = 4;
export function previewGems<T>(items: T[]) { return items.slice(0, PHONE_GEM_PREVIEW); }

export const planetMantras: Record<string, { devanagari: string; roman: string; intention: string }> = {
  "ruby-manik": { devanagari: "ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः", roman: "Oṃ hrāṃ hrīṃ hrauṃ saḥ sūryāya namaḥ", intention: "Confidence, self-respect and purposeful leadership" },
  "pearl-moti": { devanagari: "ॐ श्रां श्रीं श्रौं सः चन्द्राय नमः", roman: "Oṃ śrāṃ śrīṃ śrauṃ saḥ candrāya namaḥ", intention: "Calm reflection, emotional awareness and kindness" },
  "red-coral-moonga": { devanagari: "ॐ क्रां क्रीं क्रौं सः भौमाय नमः", roman: "Oṃ krāṃ krīṃ krauṃ saḥ bhaumāya namaḥ", intention: "Courage, constructive action and steady effort" },
  "emerald-panna": { devanagari: "ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः", roman: "Oṃ brāṃ brīṃ brauṃ saḥ budhāya namaḥ", intention: "Clear communication, learning and thoughtful decisions" },
  "yellow-sapphire-pukhraj": { devanagari: "ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः", roman: "Oṃ grāṃ grīṃ grauṃ saḥ gurave namaḥ", intention: "Wisdom, generosity and a considered life direction" },
  "diamond-heera": { devanagari: "ॐ द्रां द्रीं द्रौं सः शुक्राय नमः", roman: "Oṃ drāṃ drīṃ drauṃ saḥ śukrāya namaḥ", intention: "Beauty, creativity and appreciation in relationships" },
  "blue-sapphire-neelam": { devanagari: "ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः", roman: "Oṃ prāṃ prīṃ prauṃ saḥ śanaiścarāya namaḥ", intention: "Patience, responsibility and consistent effort" },
  "hessonite-gomed": { devanagari: "ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः", roman: "Oṃ bhrāṃ bhrīṃ bhrauṃ saḥ rāhave namaḥ", intention: "Perspective, discernment and mindful ambition" },
  "cats-eye-lahsuniya": { devanagari: "ॐ स्रां स्रीं स्रौं सः केतवे नमः", roman: "Oṃ srāṃ srīṃ srauṃ saḥ ketave namaḥ", intention: "Inner reflection, simplicity and spiritual enquiry" },
};

export const ritualSteps = [
  { title: "Begin with a personal choice", text: "For jewellery, choose a colour and setting you enjoy. For planetary practice, discuss your birth details, intentions and existing gemstones with Parina before deciding." },
  { title: "Prepare a quiet space", text: "Place the stone or jewellery on a clean, soft cloth. Wash your hands and sit comfortably. Flowers are optional; a simple, uncluttered space is enough." },
  { title: "Set a thoughtful intention", text: "Take a few natural breaths and name the quality you wish to cultivate. The traditional day listed for each gemstone can be a meaningful starting point, rather than a fixed requirement." },
  { title: "Recite with attention", text: "Read the planetary mantra slowly. Choose a comfortable number of repetitions; 108 is customary in some traditions, not compulsory. Follow your teacher’s pronunciation and practice for formal bija-mantra rites." },
  { title: "Close and care", text: "Finish with gratitude or a moment of silence. If wearing the stone, use a well-fitted setting. Keep devotional preparation separate from cleaning: pearls, coral and treated stones need gentle, material-specific care." },
];