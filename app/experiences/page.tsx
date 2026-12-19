import { meta } from "@/lib/seo";
import { Browse } from "../ui/interactive";
import { Hero } from "../ui/basics";
import { Escape } from "../ui/escape";
const sub = "A few hours or a few days, woven into your own private tour.";
export const metadata = meta(
  "/experiences",
  "Signature experiences",
  sub,
  "tea",
);
export default function Page() {
  return (
    <>
      <Hero
        title="Signature|experiences"
        kind="experiences"
        category="Experiences"
        id="tea"
        mobileId="mobileExperience"
        imageAlt="A tea worker harvesting leaves in Sri Lanka’s hill country"
        sub={sub}
      />
      <Browse kind="experiences" />
      <Escape />
    </>
  );
}
