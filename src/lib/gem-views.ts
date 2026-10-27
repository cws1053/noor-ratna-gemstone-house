import ruby from "@/assets/ruby-views.jpg";
import pearl from "@/assets/pearl-views.jpg";
import coral from "@/assets/coral-views.jpg";
import emerald from "@/assets/emerald-views.jpg";
import yellow from "@/assets/yellow-sapphire-views.jpg";
import diamond from "@/assets/diamond-views.jpg";
import blue from "@/assets/blue-sapphire-views.jpg";
import hessonite from "@/assets/hessonite-views.jpg";
import catseye from "@/assets/cats-eye-views.jpg";
import rubyAngles from "@/assets/ruby-angles.jpg";
import pearlAngles from "@/assets/pearl-angles.jpg";
import coralAngles from "@/assets/coral-angles.jpg";
import emeraldAngles from "@/assets/emerald-angles.jpg";
import yellowAngles from "@/assets/yellow-sapphire-angles.jpg";
import diamondAngles from "@/assets/diamond-angles.jpg";
import blueAngles from "@/assets/blue-sapphire-angles.jpg";
import hessoniteAngles from "@/assets/hessonite-angles.jpg";
import catseyeAngles from "@/assets/cats-eye-angles.jpg";

export const gemViewImages: Record<string, string> = {
  "ruby-manik": ruby, "pearl-moti": pearl, "red-coral-moonga": coral,
  "emerald-panna": emerald, "yellow-sapphire-pukhraj": yellow,
  "diamond-heera": diamond, "blue-sapphire-neelam": blue,
  "hessonite-gomed": hessonite, "cats-eye-lahsuniya": catseye,
};
export const gemAngleImages: Record<string, string> = {
  "ruby-manik": rubyAngles, "pearl-moti": pearlAngles, "red-coral-moonga": coralAngles,
  "emerald-panna": emeraldAngles, "yellow-sapphire-pukhraj": yellowAngles,
  "diamond-heera": diamondAngles, "blue-sapphire-neelam": blueAngles,
  "hessonite-gomed": hessoniteAngles, "cats-eye-lahsuniya": catseyeAngles,
};
export const gemViews = ["Stone", "Tilted view", "Side angle", "Reverse view", "Ring", "Pendant"] as const;
export type GemView = typeof gemViews[number];