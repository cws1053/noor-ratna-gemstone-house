import parina from "@/assets/parina-hand-magic.png";
import wheel from "@/assets/reference-navratna.jpg.asset.json";

export function RotatingGems() {
  return <div className="hero-brand-scene">
    <img src={parina} alt="Parina Agarwal beside the Navratna gemstones" width={896} height={1200} fetchPriority="high" className="hero-parina" />
    <span className="hand-enchantment" aria-hidden="true" />
    <div className="gem-orbit gemstone-plate" aria-label="Navratna gemstones"><img src={wheel.url} alt="Nine luminous Navratna gemstones in a golden mandala" width={768} height={768} className="w-full h-full rounded-full object-cover" />
      <div className="gem-illumination" aria-hidden="true">
        {['ruby', 'emerald', 'sapphire', 'yellow-sapphire', 'diamond', 'pearl', 'coral', 'cats-eye', 'hessonite'].map(gem => <span key={gem} className={`gem-light gem-light-${gem}`} />)}
      </div>
    </div>
  </div>;
}