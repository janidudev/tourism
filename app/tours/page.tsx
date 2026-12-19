import { meta } from "@/lib/seo";
import { Catalogue } from "../ui/interactive";
import { Hero } from "../ui/basics";
import { Escape } from "../ui/escape";
const sub = "Five ways to see Sri Lanka. Choose a route and make it your own.";
export const metadata = meta("/tours", "Private tours", sub, "hills");
export default function Page() {
  return (
    <>
      <Hero
        title="Private|tours"
        category="Tours"
        id="hills"
        mobileId="mobileTrain"
        imageAlt="Scenery in Sri Lanka’s hill country"
        sub={sub}
      />
      <Catalogue>
        <Escape />
      </Catalogue>
    </>
  );
}
