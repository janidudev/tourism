import { meta } from "@/lib/seo";
import { articles } from "@/lib/journeys";
import { guideFAQ } from "@/lib/faq";
import { Browse } from "../ui/interactive";
import { Button, Pic, Questions } from "../ui/basics";
import { Escape } from "../ui/escape";
const sub = "Practical advice and stories from across Sri Lanka.";
export const metadata = meta("/travel-guide", "Island notes", sub, "beach");
export default function Page() {
  return (
    <>
      <div className="wrap guide">
        <small>Travel guide</small>
        <div className="spread">
          <h1>
            Island <em>notes</em>
          </h1>
          <div>{sub}</div>
        </div>
        <section className="shade">
          <Pic
            hero
            id="beach"
            mobileId="aboutGalle"
            alt="Sri Lanka’s southern coast"
          />
          <small>Featured　 /　 Planning</small>
          <h2>
            When to visit <em>Sri Lanka</em>
          </h2>
          <Button href={"/travel-guide/" + articles[0].slug} variant="white">
            Read article
          </Button>
        </section>
      </div>
      <Browse kind="travel-guide" />
      <Questions items={guideFAQ} />
      <Escape />
    </>
  );
}
