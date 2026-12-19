import Link from "next/link";
import {
  articles,
  places,
  tours,
  experiences,
  num,
  type Tour,
} from "@/lib/journeys";
import { itineraries, guides, chapters } from "@/lib/details";
import { tourFAQ } from "@/lib/faq";
import {
  Hero,
  Pic,
  Button,
  CardLink,
  Questions,
  Title,
  Structured,
} from "./basics";
import { Gallery, Itinerary, RouteMap, Tabs } from "./interactive";
import { Escape } from "./escape";
import { Feature } from "./feature";
import { Contents } from "./contents";
import { QuickEnquiry } from "./interactive";
function Steps({ rows }: { rows: string[] }) {
  return (
    <ol className="steps">
      {rows.map((row, i) => (
        <li key={row}>
          <small>{num(i + 1)}</small>
          {row}
        </li>
      ))}
    </ol>
  );
}
function related<T>(list: T[], i: number) {
  return [...list.slice(i + 1), ...list.slice(0, i)].slice(0, 3);
}
export function TourPage({ index }: { index: number }) {
  const t = tours[index],
    custom = "/customise-tour?tour=" + t.slug;
  return (
    <>
      <Hero
        id={t.photo}
        kind="tour"
        title={t.title.replace(" ", "|")}
        sub={
          <>
            {t.days} days　 ·　 {t.days - 1} nights
            <span className="routeText">{t.route}</span>
          </>
        }
        category={t.category}
        group="Tours"
        action={
          <Button href="#enquiry" variant="white">
            Enquire now
          </Button>
        }
      />
      <Tabs slug={t.slug} />
      <div className="wrap journey">
        <div className="spread" id="overview">
          <section>
            <small>The journey</small>
            <h2>
              At a <em>glance</em>
            </h2>
            <p>
              {t.summary} This private route links{" "}
              {new Intl.ListFormat("en-GB")
                .formatToParts(t.stops)
                .map((part, i) =>
                  part.type === "element" ? (
                    <Link
                      key={i}
                      href={
                        "/destinations/" +
                        places.find((item) => item.title === part.value)!.slug
                      }
                    >
                      {part.value}
                    </Link>
                  ) : (
                    part.value
                  ),
                )}
              . Choose extra nights or swap a stop to suit your pace.
            </p>
          </section>
          <aside className="sage">
            <small>Your private departure</small>
            <h3>Price on request</h3>
            <Button href={custom}>Customise tour</Button>
          </aside>
        </div>
        <section id="itinerary">
          <Itinerary days={itineraries[t.slug]} />
          <RouteMap stops={t.stops} />
        </section>
        <div className="two" id="stays">
          <div>
            <h2>
              Stays & <em>travel</em>
            </h2>
            <p>{t.stay}</p>
            <p>{t.travel}</p>
          </div>
          <Pic id={index === 2 ? "herd" : "villa"} />
        </div>
        <div className="two" id="inclusions">
          <div>
            <h3>Included</h3>
            <ul>
              <li>Private driver and airport transfers</li>
              <li>{t.days - 1} nights with breakfast</li>
              <li>Visits listed in your agreed itinerary</li>
            </ul>
          </div>
          <div>
            <h3>Excluded</h3>
            <ul>
              <li>International flights and visas</li>
              <li>Travel insurance and personal expenses</li>
              <li>Optional activities and extra meals</li>
            </ul>
          </div>
        </div>
      </div>
      <Gallery images={t.gallery} />
      <div id="questions">
        <Questions items={tourFAQ} />
      </div>
      <section className="wrap related">
        <h2>
          More <em>private tours</em>
        </h2>
        <div className="three">
          {related(tours, index).map((item) => (
            <CardLink
              key={item.slug}
              item={item}
              base="tours"
              sub={item.days + " days　 ·　 Price on request"}
            />
          ))}
        </div>
      </section>
      <div id="enquiry" className="sage">
        <div className="wrap split">
          <div>
            <small>Private tour enquiry</small>
            <h2>
              Enquire about
              <br />
              <em>{t.title}</em>
            </h2>
            <p>
              Ask for a personal quote. Your dates and price are subject to
              confirmation.
            </p>
          </div>
          <QuickEnquiry slug={t.slug} />
        </div>
      </div>
      <Structured
        type="TouristTrip"
        title={t.title}
        description={t.summary}
        id={t.photo}
      />
    </>
  );
}
export function PlacePage({ index }: { index: number }) {
  const p = places[index],
    g = guides[index],
    t = tours[g.tour],
    e = experiences[g.experience];
  return (
    <>
      <Hero
        id={p.photo}
        kind="place"
        title={"|" + p.title}
        category={p.category}
        group="Destinations"
        sub={"Sri Lanka　 /　 " + p.category}
        action={
          <Button href={"/plan-my-trip/style?place=" + p.slug} variant="white">
            Add to my trip
          </Button>
        }
      />
      <div className="wrap placeDetail">
        <div className="two">
          <div>
            <small>Destination guide</small>
            <h2>
              A closer <em>look</em>
            </h2>
          </div>
          <p>{g.summary}</p>
        </div>
        <div className="split">
          <Pic id={g.aside} />
          <section>
            <h2>
              Things to <em>do</em>
            </h2>
            <Steps rows={g.steps} />
          </section>
        </div>
      </div>
      <div className="sage practical">
        <div className="wrap two">
          <div>
            <small>Best time to visit</small>
            <h3>{g.time}</h3>
          </div>
          <div>
            <small>Travel information</small>
            <p>{g.tip}</p>
          </div>
        </div>
      </div>
      <Gallery images={g.gallery} />
      <section className="related wrap pairs">
        <h2>
          Plan a <em>visit</em>
        </h2>
        <div className="two">
          <CardLink
            item={t}
            large
            tag="Recommended tour"
            base="tours"
            sub={t.days + " days　 ·　 Price on request"}
          />
          <CardLink
            item={
              g.experience === 1 && index !== 2 && index !== 4
                ? { ...e, photo: "buddha" }
                : g.experience === 2
                  ? { ...e, photo: "tea" }
                  : e
            }
            large
            tag="Recommended experience"
            base="experiences"
            sub={e.duration}
          />
        </div>
      </section>
      <Escape />
      <Structured
        type="TouristDestination"
        id={p.photo}
        title={p.title}
        description={g.summary}
      />
    </>
  );
}
function Pair({ tour, tag }: { tour: Tour; tag: string }) {
  return (
    <div className="wrap pairing">
      <Feature item={tour} tag={tag} />
    </div>
  );
}
export function ExperiencePage({ index }: { index: number }) {
  const e = experiences[index];
  return (
    <>
      <Hero
        id={e.photo}
        kind={"feature " + (index === 4 ? "long" : "")}
        title={e.title.replace(" ", "|")}
        category={e.category}
        group="Experiences"
        sub={e.area + "　　 /　　 " + e.duration}
      />
      <div className="wrap split overview">
        <div>
          <small>Overview</small>
          <h2>
            The <em>experience</em>
          </h2>
          <p>{e.summary}</p>
          <Button href={"/contact?experience=" + e.slug}>
            Enquire about this
          </Button>
        </div>
        <Pic id={e.gallery[1]} />
      </div>
      <section className="sage expect">
        <div className="wrap two">
          <div>
            <h2>
              What to <em>expect</em>
            </h2>
            <p>{e.expect}</p>
          </div>
          <Steps rows={e.steps} />
        </div>
      </section>
      <Gallery images={e.gallery} />
      <Pair tour={tours[e.tour]} tag="Pair with a private tour" />
      <section className="wrap related">
        <h2>
          Related <em>experiences</em>
        </h2>
        <div className="three">
          {related(experiences, index).map((item) => (
            <CardLink
              key={item.slug}
              item={item}
              base="experiences"
              sub={item.duration}
            />
          ))}
        </div>
      </section>
      <Escape />
      <Structured
        type="TouristAttraction"
        id={e.photo}
        title={e.title}
        description={e.summary}
      />
    </>
  );
}
export function ArticlePage({ index }: { index: number }) {
  const a = articles[index],
    rows = chapters[index];
  return (
    <>
      <article className="wrap article">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/travel-guide">Travel guide</Link>　 /　 {a.category}
        </nav>
        <h1>
          <Title
            text={
              [
                "When to visit|Sri Lanka",
                "A slow train|to Ella",
                "A day in|Galle Fort",
              ][index]
            }
          />
        </h1>
        <p>{a.summary}</p>
        <p>
          Seren Isle Journal　　 ·　　{" "}
          <time dateTime="2026-12-19">19 December 2026</time>　　 ·　　 2 min
          read
        </p>
        <Pic id={a.photo} hero />
        <div className="reading">
          <Contents rows={rows} />
          <div>
            {rows.map(([title, text], i) => (
              <section key={title} id={"chapter-" + i}>
                <h2>{title}</h2>
                <p>{text}</p>
                {!i && (
                  <Pic id={(["hills", "tea", "lighthouse"] as const)[index]} />
                )}
              </section>
            ))}
          </div>
        </div>
      </article>
      <Pair tour={tours[index === 2 ? 1 : 0]} tag="Recommended tour" />
      <section className="wrap related pairs">
        <h2>
          Keep <em>reading</em>
        </h2>
        <div className="two">
          {articles
            .filter((item) => item !== a)
            .map((item) => (
              <CardLink
                key={item.slug}
                large
                item={item}
                base="travel-guide"
                tag={item.category}
              />
            ))}
        </div>
      </section>
      <Escape />
      <Structured
        type="Article"
        title={a.title}
        description={a.summary}
        id={a.photo}
      />
    </>
  );
}
