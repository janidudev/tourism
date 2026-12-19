export const dynamic = "force-dynamic";
import { site } from "@/lib/site";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/", "/Images/", "/Seren-Isle-Desktop-UI/"],
    },
    sitemap: new URL("/sitemap.xml", site.origin).href,
  };
}
