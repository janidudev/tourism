import { site } from "@/lib/site";
import { collections } from "@/lib/journeys";
export default function sitemap() {
  return [
    "/",
    "/about",
    "/plan-my-trip",
    "/contact",
    "/reviews",
    "/privacy",
    "/terms",
    "/photo-credits",
    "/faqs",
    ...Object.entries(collections).flatMap(([root, items]) => [
      "/" + root,
      ...items.map((i) => "/" + root + "/" + i.slug),
    ]),
  ].map((path) => ({ url: new URL(path, site.origin).href }));
}
