import { Hero, Pic, Button } from "../ui/basics";
import { meta } from "@/lib/seo";
const sub =
  "Build a suggested route with a few simple choices. No account needed.";
export const metadata = meta("/plan-my-trip", "Plan my trip", sub, "hills");
export default function Page() {
  return (
    <>
      <Hero
        id="hills"
        title="Your trip,|your way"
        category="Plan My Trip"
        kind="feature"
        sub={sub}
        action={
          <Button href="/plan-my-trip/style" variant="white">
            Start planning
          </Button>
        }
      />
      <section className="section wrap intro">
        <h2>
          How it <em>works</em>
        </h2>
        <div className="three principles">
          {[
            [
              "Share your ideas",
              "Choose dates, places, interests and the kind of stay you love.",
            ],
            [
              "Preview a route",
              "Adjust the suggested stops and the number of nights.",
            ],
            [
              "Request a quote",
              "Send your plan for a personal availability and price check.",
            ],
          ].map(([a, b], i) => (
            <div key={a}>
              <small>0{i + 1}</small>
              <h3>{a}</h3>
              <p>{b}</p>
            </div>
          ))}
        </div>
        <div className="split">
          <Pic id="rail" />
          <div>
            <small>Already found a tour?</small>
            <h2>
              Make it <em>yours</em>
            </h2>
            <p>
              Start with Hills to Coast and add a night in Ella, change your
              stay or finish with a quiet beach break.
            </p>
            <Button
              href="/customise-tour?tour=hills-to-coast"
              variant="outline"
            >
              Customise tour
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
