import { BRAND } from "./services";
export function siteMeta(title: string, description: string) {
  const fullTitle = `${title} — ${BRAND}`;
  return { meta: [{ title: fullTitle }, { name: "description", content: description }, { property: "og:title", content: fullTitle }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
}