import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Gem } from "@/lib/gems";
import { gemRealPhotos } from "@/lib/gem-photos";
import { gemViewImages, gemAngleImages, gemViews, type GemView } from "@/lib/gem-views";

export function GemViewImage({ gem, view, priority = false }: { gem: Gem; view: GemView; priority?: boolean }) {
  const isAngle = view === "Tilted view" || view === "Side angle" || view === "Reverse view";
  const composite = isAngle ? gemAngleImages[gem.slug] : gemViewImages[gem.slug];
  const isStone = view === "Stone" || !composite;
  return <div className="gem-view-image" data-view={isStone ? "Stone" : view}>
    <img src={isStone ? gem.image : composite} alt={`${gem.name} · ${view}${isStone ? "" : " design illustration"}`} width={isStone ? 816 : 1536} height={isStone ? 816 : 512} loading={priority ? "eager" : "lazy"} />
  </div>;
}

function RealPhotoGallery({ gem, photos, priority }: { gem: Gem; photos: string[]; priority: boolean }) {
  const [i, setI] = useState(0);
  const move = (d: number) => setI((i + d + photos.length) % photos.length);
  return <div className="min-w-0" aria-label={`${gem.name} photo gallery`}>
    <div className="gem-gallery-stage relative overflow-hidden border rounded-lg">
      <div className="aspect-square bg-card"><img src={photos[i]} alt={`${gem.name} photo ${i + 1}`} loading={priority ? "eager" : "lazy"} className="h-full w-full object-contain" /></div>
      <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
        <Button variant="outline" size="icon" onClick={() => move(-1)} aria-label="Previous photo"><ChevronLeft /></Button>
        <span className="gem-gallery-caption text-xs px-3 py-2 rounded-full" aria-live="polite">{gem.name} · {i + 1}/{photos.length}</span>
        <Button variant="outline" size="icon" onClick={() => move(1)} aria-label="Next photo"><ChevronRight /></Button>
      </div>
    </div>
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-3" role="group" aria-label="Photos">
      {photos.map((src, n) => <Button key={src} variant="outline" className="h-auto p-1 min-w-0 overflow-hidden" onClick={() => setI(n)} aria-label={`Show photo ${n + 1}`} aria-pressed={i === n}>
        <img src={src} alt="" loading="lazy" className="aspect-square w-full object-cover" />
      </Button>)}
    </div>
    <p className="text-xs text-muted-foreground mt-3 leading-relaxed">Photos from the Noor Ratna collection. Ask for current stock, weight and certificate details.</p>
  </div>;
}

export function GemGallery({ gem, priority = false }: { gem: Gem; priority?: boolean }) {
  const photos = gemRealPhotos[gem.slug];
  if (photos?.length) return <RealPhotoGallery gem={gem} photos={photos} priority={priority} />;
  return <IllustratedGallery gem={gem} priority={priority} />;
}

function IllustratedGallery({ gem, priority = false }: { gem: Gem; priority?: boolean }) {
  const [selected, setSelected] = useState<GemView>("Stone");
  function move(direction: number) {
    const index = (gemViews.indexOf(selected) + direction + gemViews.length) % gemViews.length;
    const view = gemViews[index];
    if (view) setSelected(view);
  }
  return <div className="min-w-0" aria-label={`${gem.name} image gallery`}>
    <div className="gem-gallery-stage relative overflow-hidden border rounded-lg">
      <GemViewImage gem={gem} view={selected} priority={priority} />
      <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
        <Button variant="outline" size="icon" onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft /></Button>
        <span className="gem-gallery-caption text-xs px-3 py-2 rounded-full" aria-live="polite">{gem.name} · {selected}</span>
        <Button variant="outline" size="icon" onClick={() => move(1)} aria-label="Next image"><ChevronRight /></Button>
      </div>
    </div>
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-3" role="group" aria-label="Gemstone views">
      {gemViews.map(view => <Button key={view} variant="outline" className="gem-gallery-thumb flex-col h-auto p-1 gap-1 min-w-0" onClick={() => setSelected(view)} aria-label={`View ${gem.name} ${view.toLowerCase()}`} aria-pressed={selected === view}>
        <GemViewImage gem={gem} view={view} />
        <span className="text-xs py-1">{view}</span>
      </Button>)}
    </div>
    <p className="text-xs text-muted-foreground mt-3 leading-relaxed">Illustrative images and jewellery designs, not available-stock photographs. Ask for actual stone and setting details.</p>
  </div>;
}