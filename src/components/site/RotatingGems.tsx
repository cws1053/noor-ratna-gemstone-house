import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import parina from "@/assets/parina-hand-magic.png";
import wheel from "@/assets/navratna-luminous-wheel.png";

export function RotatingGems() {
  const [paused, setPaused] = useState(false);
  return <div className={`hero-brand-scene ${paused ? "motion-paused" : ""}`}>
    <img src={parina} alt="Parina Agarwal beside the Navratna gemstones" width={896} height={1200} fetchPriority="high" className="hero-parina" />
    <span className="hand-enchantment" aria-hidden="true" />
    <div className="gem-orbit gemstone-plate" aria-label="Navratna gemstones"><img src={wheel} alt="Nine Navratna gemstones on an ornate gold plate" width={1024} height={1024} className="w-full h-full object-contain" /></div>
    <Button variant="outline" size="icon" className="orbit-control" onClick={() => setPaused(!paused)} aria-label={paused ? "Resume gemstone rotation" : "Pause gemstone rotation"} title={paused ? "Resume animation" : "Pause animation"}>{paused ? <Play size={16} /> : <Pause size={16} />}</Button>
  </div>;
}