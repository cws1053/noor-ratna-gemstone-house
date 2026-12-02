export const majorArcana = [
  "The Fool", "The Magician", "The High Priestess", "The Empress", "The Emperor", "The Hierophant", "The Lovers", "The Chariot", "Strength", "The Hermit",
  "Wheel of Fortune", "Justice", "The Hanged Man", "Death", "Temperance", "The Devil", "The Tower", "The Star", "The Moon", "The Sun", "Judgement", "The World",
] as const;

export const tarotDeck = [
  ...majorArcana,
  ...["Wands", "Cups", "Swords", "Pentacles"].flatMap((suit) =>
    ["Ace", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Page", "Knight", "Queen", "King"].map((rank) => `${rank} of ${suit}`),
  ),
];

/** Lotus-style universal six-card spread (Major Arcana only). */
export const universalSpreadPositions = [
  "How you feel about yourself now",
  "What you most want at this moment",
  "Your fears",
  "What is going for you",
  "What is going against you",
  "The outcome according to your current situation or the question you asked",
] as const;

export type TarotCardPick = { name: string; reversed: boolean };

function hashSeed(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function nextRand(state: number) {
  return (Math.imul(1664525, state) + 1013904223) >>> 0;
}

/** Fisher–Yates shuffle repeated `times` (default 8) with a deterministic seed. */
export function shuffleMajorArcana(seed: string, times = 8) {
  let deck = [...majorArcana];
  let state = hashSeed(seed || "noor-ratna");
  for (let round = 0; round < times; round++) {
    for (let i = deck.length - 1; i > 0; i--) {
      state = nextRand(state);
      const j = state % (i + 1);
      [deck[i], deck[j]] = [deck[j]!, deck[i]!];
    }
  }
  return deck;
}

export function drawUniversalSpread(seed: string) {
  const order = shuffleMajorArcana(seed, 8);
  let state = hashSeed(`${seed}:reversed`);
  const cards: TarotCardPick[] = universalSpreadPositions.map((_, index) => {
    state = nextRand(state);
    return { name: order[index]!, reversed: (state & 1) === 1 };
  });
  return {
    basis: "Major Arcana universal spread — deck shuffled eight times, six cards drawn in order",
    spreadName: "Universal 6 Card Spread",
    spread: [...universalSpreadPositions],
    shuffleCount: 8,
    cards,
  };
}

export function assertUniversalSpread(cards: TarotCardPick[]) {
  if (cards.length !== 6) throw new Error("Choose six tarot cards for the universal spread.");
  if (new Set(cards.map((c) => c.name)).size !== 6) throw new Error("Choose six different tarot cards.");
  if (!cards.every((c) => (majorArcana as readonly string[]).includes(c.name))) {
    throw new Error("The universal spread uses Major Arcana cards only.");
  }
  return {
    basis: "Client-selected Major Arcana — six positions",
    spreadName: "Universal 6 Card Spread",
    spread: [...universalSpreadPositions],
    shuffleCount: 8,
    cards,
  };
}