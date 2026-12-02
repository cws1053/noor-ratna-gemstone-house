import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { drawUniversalSpread, shuffleMajorArcana, universalSpreadPositions, type TarotCardPick } from "@/lib/tarot";

type Props = { value: TarotCardPick[]; onChange: (cards: TarotCardPick[]) => void; clientSeed: string; disabled?: boolean };

export function TarotSpreadPicker({ value, onChange, clientSeed, disabled }: Props) {
  const [deck, setDeck] = useState(() => shuffleMajorArcana(clientSeed, 8));
  const remaining = useMemo(() => deck.filter((name) => !value.some((c) => c.name === name)), [deck, value]);

  function reshuffle() {
    setDeck(shuffleMajorArcana(`${clientSeed}-${Date.now()}`, 8));
    onChange([]);
  }

  function pick(name: string) {
    if (disabled || value.length >= 6 || value.some((c) => c.name === name)) return;
    onChange([...value, { name, reversed: false }]);
  }

  function toggleReversed(index: number) {
    onChange(value.map((card, i) => (i === index ? { ...card, reversed: !card.reversed } : card)));
  }

  function drawAutomatic() {
    onChange(drawUniversalSpread(`${clientSeed}-${Date.now()}`).cards);
  }

  return (
    <div className="space-y-4 border rounded-lg p-4 bg-secondary/30">
      <div>
        <p className="text-sm text-primary font-medium">Universal 6 Card Spread · Major Arcana</p>
        <p className="text-xs text-muted-foreground mt-1">
          Take a calm breath, focus on your question, then pick six cards from the deck below — or let the deck choose after eight shuffles (same flow as classic online spreads).
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={reshuffle}>
          Shuffle again (×8)
        </Button>
        <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={drawAutomatic}>
          Draw six cards for me
        </Button>
      </div>
      {value.length < 6 && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2" role="list" aria-label="Tarot deck — choose six cards">
          {remaining.map((name) => (
            <button
              key={name}
              type="button"
              disabled={disabled}
              onClick={() => pick(name)}
              className="tarot-card-back aspect-[2/3] rounded border border-gold/40 text-[10px] text-muted-foreground hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              title={`Select ${name}`}
            >
              <span className="sr-only">{name}</span>
            </button>
          ))}
        </div>
      )}
      <ol className="space-y-3 text-sm">
        {universalSpreadPositions.map((position, index) => {
          const card = value[index];
          return (
            <li key={position} className="border-b pb-2">
              <span className="text-xs text-muted-foreground">{index + 1}. {position}</span>
              {card ? (
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <strong className="text-primary">{card.name}</strong>
                  <label className="flex items-center gap-2 text-xs">
                    <input type="checkbox" checked={card.reversed} disabled={disabled} onChange={() => toggleReversed(index)} />
                    Reversed
                  </label>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground mt-1">— pick a card —</p>
              )}
            </li>
          );
        })}
      </ol>
      <p className="text-xs text-muted-foreground">{value.length} of 6 cards selected{value.length === 6 ? " · ready to generate" : ""}.</p>
    </div>
  );
}