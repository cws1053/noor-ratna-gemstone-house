import parina from "@/assets/parina-hand-magic.png";
import { gems } from "@/lib/gems";

const scatteredOrder = ["emerald-panna", "diamond-heera", "ruby-manik", "pearl-moti", "blue-sapphire-neelam", "red-coral-moonga", "yellow-sapphire-pukhraj", "cats-eye-lahsuniya", "hessonite-gomed"];

export function RotatingGems() {
  return <div className="hero-brand-scene">
    <img src={parina} alt="Parina Agarwal beside the Navratna gemstones" width={896} height={1200} fetchPriority="high" className="hero-parina" />
    <span className="hand-enchantment" aria-hidden="true" />
    <div className="scattered-gems" aria-label="Nine Navratna gemstones">
      {scatteredOrder.map(slug => {
        const gem = gems.find(item => item.slug === slug);
        if (!gem) return null;
        return <div key={slug} className={`scattered-gem scattered-gem-${slug}`}><img src={gem.image} alt={gem.name} width={96} height={96} /></div>;
      })}
    </div>
  </div>;
}