// Permission-approved source photographs and product-linked videos.
// Resolve CDN media against the published Lovable host for external deployments.
import asset0 from "@/assets/real/blue-sapphire-neelam-view-1.webp.asset.json";
import asset1 from "@/assets/real/blue-sapphire-neelam-view-2.webp.asset.json";
import asset2 from "@/assets/real/blue-sapphire-neelam-view-3.webp.asset.json";
import asset3 from "@/assets/real/blue-sapphire-neelam.mp4.asset.json";
import asset4 from "@/assets/real/cats-eye-lahsuniya-view-1.webp.asset.json";
import asset5 from "@/assets/real/cats-eye-lahsuniya-view-2.webp.asset.json";
import asset6 from "@/assets/real/cats-eye-lahsuniya-view-3.webp.asset.json";
import asset7 from "@/assets/real/cats-eye-lahsuniya-view-4.webp.asset.json";
import asset8 from "@/assets/real/cats-eye-lahsuniya.mp4.asset.json";
import asset9 from "@/assets/real/emerald-panna-view-2.webp.asset.json";
import asset10 from "@/assets/real/emerald-panna-view-3.webp.asset.json";
import asset11 from "@/assets/real/emerald-panna-view-4.webp.asset.json";
import asset12 from "@/assets/real/emerald-panna.mp4.asset.json";
import asset13 from "@/assets/real/pearl-moti-view-1.webp.asset.json";
import asset14 from "@/assets/real/pearl-moti-view-2.webp.asset.json";
import asset15 from "@/assets/real/pearl-moti-view-3.webp.asset.json";
import asset16 from "@/assets/real/pearl-moti.mp4.asset.json";
import asset17 from "@/assets/real/hessonite-gomed-view-1.webp.asset.json";
import asset18 from "@/assets/real/hessonite-gomed-view-2.webp.asset.json";
import asset19 from "@/assets/real/hessonite-gomed-view-3.webp.asset.json";
import asset20 from "@/assets/real/hessonite-gomed.mp4.asset.json";
import asset21 from "@/assets/real/red-coral-moonga-view-1.webp.asset.json";
import asset22 from "@/assets/real/red-coral-moonga-view-2.webp.asset.json";
import asset23 from "@/assets/real/red-coral-moonga-view-3.webp.asset.json";
import asset24 from "@/assets/real/red-coral-moonga-view-4.webp.asset.json";
import asset25 from "@/assets/real/red-coral-moonga.mp4.asset.json";
import asset26 from "@/assets/real/ruby-manik-view-1.webp.asset.json";
import asset27 from "@/assets/real/ruby-manik-view-2.webp.asset.json";
import asset28 from "@/assets/real/ruby-manik-view-3.webp.asset.json";
import asset29 from "@/assets/real/ruby-manik-view-4.webp.asset.json";
import asset30 from "@/assets/real/ruby-manik.mp4.asset.json";
import asset31 from "@/assets/real/yellow-sapphire-pukhraj-view-1.webp.asset.json";
import asset32 from "@/assets/real/yellow-sapphire-pukhraj-view-2.webp.asset.json";
import asset33 from "@/assets/real/yellow-sapphire-pukhraj-view-3.webp.asset.json";
import asset34 from "@/assets/real/yellow-sapphire-pukhraj.mp4.asset.json";
import asset35 from "@/assets/real/rudraksha-8.webp.asset.json";
import asset36 from "@/assets/real/rudraksha-3.webp.asset.json";
import asset37 from "@/assets/real/rudraksha-7.webp.asset.json";
import asset38 from "@/assets/real/rudraksha-12.webp.asset.json";
import asset39 from "@/assets/real/rudraksha-4.webp.asset.json";
import asset40 from "@/assets/real/rudraksha-10.webp.asset.json";
import asset41 from "@/assets/real/rudraksha-1.webp.asset.json";
import asset42 from "@/assets/real/rudraksha-6.webp.asset.json";
import asset43 from "@/assets/real/rudraksha-5.webp.asset.json";
import asset44 from "@/assets/real/blue-sapphire-neelam-poster.jpg.asset.json";
import asset45 from "@/assets/real/cats-eye-lahsuniya-poster.jpg.asset.json";
import asset46 from "@/assets/real/emerald-panna-poster.jpg.asset.json";
import asset47 from "@/assets/real/pearl-moti-poster.jpg.asset.json";
import asset48 from "@/assets/real/hessonite-gomed-poster.jpg.asset.json";
import asset49 from "@/assets/real/red-coral-moonga-poster.jpg.asset.json";
import asset50 from "@/assets/real/ruby-manik-poster.jpg.asset.json";
import asset51 from "@/assets/real/yellow-sapphire-pukhraj-poster.jpg.asset.json";

const ORIGIN = "https://noor-ratna-gemstone-house.lovable.app";
const abs = (a: { url: string }) => new URL(a.url, ORIGIN).href;

export const gemRealPhotos: Record<string, string[]> = {
  "blue-sapphire-neelam": [asset0, asset1, asset2].map(abs),
  "cats-eye-lahsuniya": [asset4, asset5, asset6, asset7].map(abs),
  "emerald-panna": [asset9, asset10, asset11].map(abs),
  "pearl-moti": [asset13, asset14, asset15].map(abs),
  "hessonite-gomed": [asset17, asset18, asset19].map(abs),
  "red-coral-moonga": [asset21, asset22, asset23, asset24].map(abs),
  "ruby-manik": [asset26, asset27, asset28, asset29].map(abs),
  "yellow-sapphire-pukhraj": [asset31, asset32, asset33].map(abs),
};

export const gemRealVideos: Record<string, { url: string; poster: string }> = {
  "blue-sapphire-neelam": { url: abs(asset3), poster: abs(asset44) },
  "cats-eye-lahsuniya": { url: abs(asset8), poster: abs(asset45) },
  "emerald-panna": { url: abs(asset12), poster: abs(asset46) },
  "pearl-moti": { url: abs(asset16), poster: abs(asset47) },
  "hessonite-gomed": { url: abs(asset20), poster: abs(asset48) },
  "red-coral-moonga": { url: abs(asset25), poster: abs(asset49) },
  "ruby-manik": { url: abs(asset30), poster: abs(asset50) },
  "yellow-sapphire-pukhraj": { url: abs(asset34), poster: abs(asset51) },
};

export const rudrakshaRealPhotos: Record<number, string> = {
  8: abs(asset35),
  3: abs(asset36),
  7: abs(asset37),
  12: abs(asset38),
  4: abs(asset39),
  10: abs(asset40),
  1: abs(asset41),
  6: abs(asset42),
  5: abs(asset43),
};
