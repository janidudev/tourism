import { offers } from "@/lib/site";
import { meta } from "@/lib/seo";
import { CardLink, Hero } from "../ui/basics";
import { Escape } from "../ui/escape";
const sub =
  "From an individual experience to a private journey across Sri Lanka.";
export const metadata = meta(
  "/services",
  "Travel services",
  sub,
  "hills",
  true,
);
export default function Services() {
  return (
    <>
      <Hero id="hills" category="Services" title="Travel|services" sub={sub} />
      <div className="wrap three section">
        {offers.map((o, i) => (
          <CardLink
            key={o.slug}
            base="services"
            item={{ ...o, photo: (["tea", "rail", "jeep"] as const)[i] }}
            tag={o.category}
            sub={o.description}
          />
        ))}
      </div>
      <Escape />
    </>
  );
}
