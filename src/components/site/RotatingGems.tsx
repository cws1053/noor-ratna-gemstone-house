import wheel from "@/assets/reference-navratna.jpg.asset.json";

export function RotatingGems() {
  return <div className="hero-brand-scene">
    <div className="gem-orbit gemstone-plate" aria-label="Navratna gemstones">
      <img src={wheel.url} alt="Nine Navratna gemstones in a golden mandala" width={768} height={768} className="w-full h-full rounded-full object-cover" />
      <div className="gem-illumination" aria-hidden="true">{['ruby', 'emerald', 'sapphire', 'yellow-sapphire', 'diamond', 'pearl', 'coral', 'cats-eye', 'hessonite'].map(gem => <span key={gem} className={`gem-light gem-light-${gem}`} />)}</div>
    </div>
  </div>;
}
