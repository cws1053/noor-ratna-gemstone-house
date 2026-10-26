import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { gems } from "@/lib/gems";
import parina from "@/assets/parina-portrait-cutout.png";

export function RotatingGems() {
  const [paused, setPaused] = useState(false);
  return <div className={`hero-brand-scene ${paused ? "motion-paused" : ""}`}>
    <img src={parina} alt="Parina Agarwal beside the Navratna gemstones" width={896} height={1200} fetchPriority="high" className="hero-parina" />
    <div className="gem-orbit" aria-label="Navratna gemstones">{gems.map((g) => <Link key={g.slug} to="/navratna/$slug" params={{ slug: g.slug }} className="orbit-position" aria-label={`Explore ${g.name}`} title={g.name}><img src={g.image} alt="" width={80} height={80} className="orbit-gem" /></Link>)}</div>
    <Button variant="outline" size="icon" className="orbit-control" onClick={() => setPaused(!paused)} aria-label={paused ? "Resume gemstone rotation" : "Pause gemstone rotation"} title={paused ? "Resume animation" : "Pause animation"}>{paused ? <Play size={16} /> : <Pause size={16} />}</Button>
  </div>;
}