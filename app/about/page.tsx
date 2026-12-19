import { meta } from "@/lib/seo";
import { aboutFAQ } from "@/lib/faq";
import { Hero, Pic, Questions } from "../ui/basics";
import { Escape } from "../ui/escape";
const sub = "Meet the people who help turn your ideas into a private journey.";
export const metadata = meta("/about", "Behind Seren Isle", sub, "lane");
export default function Page() {
  return (
    <>
      <Hero
        id="lane"
        mobileId="mobileAboutGalle"
        imageAlt="Historic Galle Fort on Sri Lanka’s southern coast"
        title="Behind|Seren Isle"
        category="About"
        kind="feature"
        sub={sub}
      />
      <div className="wrap about section">
        <div className="two">
          <div>
            <small>Our story</small>
            <h2>
              Based in <em>Sri Lanka</em>
            </h2>
          </div>
          <p>
            Seren Isle began with a simple question. What would we show a friend
            on their first visit? We plan each journey around the answer,
            whether that means a dawn safari or a week by the sea.
          </p>
        </div>
        <div className="split">
          <Pic id="tea" />
          <div>
            <h2>
              Your <em>team</em>
            </h2>
            {[
              [
                "Travel designers",
                "Match your dates and interests to a route with time to breathe.",
              ],
              [
                "Private drivers",
                "Connect each stay and adapt the day around your plans.",
              ],
              [
                "Local guides",
                "Share the stories behind a carving, a tea estate or a forest trail.",
              ],
            ].map(([title, copy]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <section className="sage section">
        <div className="wrap">
          <h2>
            What matters <em>to us</em>
          </h2>
          <div className="three principles">
            {[
              [
                "Time to explore",
                "We leave space between visits for a conversation or an unplanned stop.",
              ],
              [
                "A clear quote",
                "Review the route, stays and exclusions before you decide.",
              ],
              [
                "Local knowledge",
                "We pair each stop with people who know the area and its rhythms.",
              ],
            ].map(([a, b], i) => (
              <div key={a}>
                <small>0{i + 1}</small>
                <h3>{a}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Questions items={aboutFAQ} />
      <Escape />
    </>
  );
}
