import Link from "next/link";
import { Calendar, Users, Mail, Car, Leaf, ArrowRight } from "lucide-react";
import { articles, places } from "@/lib/journeys";
import { homeFAQ } from "@/lib/faq";
import { meta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Questions, Button, Pic, Structured } from "./ui/basics";
import { Escape } from "./ui/escape";
import { Scenic, Fan, Signature, QuickPlan } from "./ui/interactive";
import "./home.css";
export const metadata = meta("/", site.title, site.description);
export default function Home() {
  return (
    <>
      <Scenic />
      <div className="promises wrap">
        <span>
          <Users />
          Private departures
        </span>
        <span>
          <Calendar />
          Flexible itineraries
        </span>
        <span>
          <Mail />
          Direct enquiries
        </span>
      </div>
      <Fan />
      <section className="wrap explore">
        <small>Destinations</small>
        <div className="spread">
          <h2>
            Explore <em>Sri Lanka</em>
          </h2>
          <Link href="/destinations">All destinations ↗</Link>
        </div>
        <div className="portraits">
          {places.slice(0, 4).map((item, i) => (
            <Link
              className="shade"
              href={"/destinations/" + item.slug}
              key={item.slug}
            >
              <Pic
                id={(["home5", "home6", "home7", "home8"] as const)[i]}
                sizes="(max-width:740px) 45vw, 23vw"
              />
              {item.title}
              <ArrowRight className="circle" />
            </Link>
          ))}
        </div>
      </section>
      <Signature />
      <QuickPlan />
      <section className="why wrap split">
        <div>
          <h2>
            Why <em>Seren Isle?</em>
          </h2>
          <div>
            <Leaf />
            Local insight
          </div>
          <div>
            <Car />A private car and driver
          </div>
          <div>
            <Calendar />
            An itinerary you can change
          </div>
          <Button href="/about" variant="outline">
            About us
          </Button>
        </div>
        <figure>
          <Pic id="home10" />
          <figcaption>Hill country stays</figcaption>
        </figure>
      </section>
      <div className="reviews">
        <Link href="/reviews" className="wrap">
          <span>“</span>
          <h2>Traveller reviews</h2>No published reviews yet.
        </Link>
      </div>
      <section className="journal wrap">
        <small>Travel guide</small>
        <div className="spread">
          <h2>
            Island <em>notes</em>
          </h2>
          <Button href="/travel-guide" variant="outline">
            All articles
          </Button>
        </div>
        <div className="three">
          {articles.map((item, i) => (
            <Link key={item.slug} href={"/travel-guide/" + item.slug}>
              <Pic
                id={(["home11", "home12", "home13"] as const)[i]}
                sizes="(max-width:740px) 90vw, 30vw"
              />
              {item.title} →
            </Link>
          ))}
        </div>
      </section>
      <Questions title="Frequently asked|questions" items={homeFAQ} />
      <Escape home />
      <Structured
        type="TravelAgency"
        id="panorama"
        title="Seren Isle"
        description={site.description}
      />
    </>
  );
}
