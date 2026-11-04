// Real product photographs imported from the Noor Ratna WordPress store.
// Absolute URLs so they also load on hosts that don't serve the Lovable CDN path.
import r1 from "@/assets/real/ruby-manik-photo-1.webp.asset.json";
import r2 from "@/assets/real/ruby-manik-photo-2.webp.asset.json";
import r3 from "@/assets/real/ruby-manik-photo-3.webp.asset.json";
import r4 from "@/assets/real/ruby-manik-photo-4.webp.asset.json";
import r5 from "@/assets/real/ruby-manik-photo-5.webp.asset.json";
import r6 from "@/assets/real/ruby-manik-photo-6.webp.asset.json";

const ORIGIN = "https://noor-ratna-gemstone-house.lovable.app";
const abs = (a: { url: string }) => new URL(a.url, ORIGIN).href;

export const gemRealPhotos: Record<string, string[]> = {
  "ruby-manik": [r1, r2, r3, r4, r5, r6].map(abs),
};
