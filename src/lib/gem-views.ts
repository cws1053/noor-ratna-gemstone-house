import ruby from "@/assets/ruby-views.jpg";
import pearl from "@/assets/pearl-views.jpg";
import coral from "@/assets/coral-views.jpg";
import emerald from "@/assets/emerald-views.jpg";
import yellow from "@/assets/yellow-sapphire-views.jpg";
import diamond from "@/assets/diamond-views.jpg";
import blue from "@/assets/blue-sapphire-views.jpg";
import hessonite from "@/assets/hessonite-views.jpg";
import catseye from "@/assets/cats-eye-views.jpg";

export const gemViewImages: Record<string, string> = {
  "ruby-manik": ruby, "pearl-moti": pearl, "red-coral-moonga": coral,
  "emerald-panna": emerald, "yellow-sapphire-pukhraj": yellow,
  "diamond-heera": diamond, "blue-sapphire-neelam": blue,
  "hessonite-gomed": hessonite, "cats-eye-lahsuniya": catseye,
};
export const gemViews = ["Stone", "Side angle", "Ring", "Pendant"] as const;
export type GemView = typeof gemViews[number];