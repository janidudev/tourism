import { meta } from "@/lib/seo";
import { Browse } from "../ui/interactive";
import { Hero } from "../ui/basics";
import { Escape } from "../ui/escape";
const sub =
  "From the highlands to the shore, find a place to build your trip around.";
export const metadata = meta(
  "/destinations",
  "Explore Sri Lanka",
  sub,
  "coast",
);
export default function Page() {
  return (
    <>
      <Hero
        title="Explore|Sri Lanka"
        kind="places"
        category="Destinations"
        id="coast"
        mobileId="mobileTangalle"
        sub={sub}
      />
      <Browse kind="destinations" />
      <Escape />
    </>
  );
}
