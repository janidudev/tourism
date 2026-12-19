"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Calendar,
  Clock,
  Users,
} from "lucide-react";
import { tours, experiences } from "@/lib/journeys";
import { Pic } from "./basics";
import { MonthOptions } from "./month-options";
import { range } from "@/lib/planning";
function Arrows({
  change,
  object,
}: {
  change: (d: number) => void;
  object: string;
}) {
  return (
    <>
      <button
        className="circle"
        aria-label={"Previous " + object}
        onClick={() => change(-1)}
      >
        <ArrowLeft />
      </button>
      <button
        className="circle"
        aria-label={"Next " + object}
        onClick={() => change(1)}
      >
        <ArrowRight />
      </button>
    </>
  );
}
const slides = [
  ["panorama", "mobileSigiriya", "Sigiriya", "Sigiriya Rock in Sri Lanka"],
  [
    "hills",
    "mobileTeaHills",
    "Tea country",
    "Tea-covered hills in Nuwara Eliya",
  ],
  [
    "coast",
    "mobileTangalle",
    "Tangalle",
    "Silent Beach and the sea at Tangalle",
  ],
] as const;
export function Scenic() {
  const [slide, set] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!motion.matches && !document.hidden) {
        set((current) => (current + 1) % slides.length);
      }
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);
  const [photo, mobilePhoto, location, alt] = slides[slide];
  return (
    <section className="scenic shade" aria-label="Sri Lanka highlights">
      <Pic id={photo} mobileId={mobilePhoto} alt={alt} hero />
      <h1>
        Sri Lanka, at
        <br />
        <em>your own pace.</em>
      </h1>
      <div className="scenicCopy">
        Private tours shaped around you, from the tea hills to the Indian Ocean.
        <div className="actions">
          <Link className="btn white" href="/plan-my-trip">
            Plan My Trip <ArrowUpRight />
          </Link>
          <Link className="btn outline" href="/tours">
            Explore Tours <ArrowDown />
          </Link>
        </div>
      </div>
      <div className="slideBar spread">
        <span>
          <MapPin size={21} />
          {location}, Sri Lanka
        </span>
      </div>
    </section>
  );
}
export function Fan() {
  const [active, set] = useState(0);
  const order = [1, 2, 0, 3, 4];
  return (
    <section className="collection">
      <small>The collection</small>
      <h2>
        Discover our{" "}
        <em>
          most
          <br />
          popular
        </em>{" "}
        tours
      </h2>
      <div className="fan">
        {order.map((t, i) => {
          const spot = ((i - active + 5) % 5) - 2;
          const tour = tours[t];
          return (
            <Link
              key={t}
              href={"/tours/" + tour.slug}
              className="shade"
              data-pos={spot}
              tabIndex={spot === 0 ? 0 : -1}
            >
              <Pic
                id={(["home0", "home1", "home2", "home3", "home4"] as const)[t]}
                sizes="(max-width:740px) 75vw, 27vw"
              />
              <h3>{tour.title}</h3>
              <div>
                {tour.days} days ·{" "}
                {
                  [
                    "Kandy, Ella & Galle",
                    "Beaches & heritage",
                    "Wildlife & nature",
                    "Anuradhapura & Polonnaruwa",
                    "Luxury & relaxation",
                  ][t]
                }
              </div>
              {spot === 0 && <div>Price on request</div>}
              <span className={spot === 0 ? "btn white" : ""}>
                View tour <ArrowUpRight />
              </span>
            </Link>
          );
        })}
      </div>
      <div className="fanBar">
        <Arrows object="tour" change={(d) => set((active + d + 5) % 5)} />
        <Link href="/tours">View all tours</Link>
      </div>
    </section>
  );
}
export function Signature() {
  const [current, set] = useState(0);
  const item = experiences[Math.max(0, current)];
  return (
    <section className="signature wrap split">
      <Link className="shade" href={"/experiences/" + item.slug}>
        <Pic id={current > 0 ? item.photo : "home9"} />
        <span className="spread">
          {
            [
              "Minneriya National Park",
              "Ancient Cities",
              "Ella",
              "South Coast",
              "Tangalle",
            ][Math.max(0, current)]
          }
          <ArrowRight className="circle" />
        </span>
      </Link>
      <div>
        <small>Signature experiences</small>
        <h2>
          Closer to <em>the wild</em>
        </h2>
        {experiences.slice(0, 5).map((e, i) => (
          <div className="sigItem" key={e.slug}>
            <button
              className="spread"
              aria-expanded={i === current}
              onClick={() => set(i === current ? -1 : i)}
            >
              {e.title}
              <span aria-hidden="true">{i === current ? "−" : "+"}</span>
            </button>
            {i === current && (
              <div>
                {
                  [
                    "Watch elephants cross the grasslands with a local naturalist.",
                    "Walk the courtyards of a former capital.",
                    "Taste estate teas and travel by train into Ella.",
                    "Follow the coast from fishing boats to palm groves.",
                    "Choose a courtyard suite or an ocean-facing villa.",
                  ][i]
                }
                <Link href={"/experiences/" + e.slug}>
                  Explore {i ? "experience" : "safaris"} ↗
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
export function QuickPlan() {
  return (
    <section className="quick shade">
      <Pic id="hills" sizes="100vw" />
      <small>Tailor-made holidays</small>
      <h2>
        Plan <em>your journey</em>
      </h2>
      <div>
        Choose your dates and interests. Review a suggested route before you
        enquire.
      </div>
      <form action="/plan-my-trip/style">
        {(
          [
            ["Travel dates", "month", [], Calendar],
            ["Duration", "days", range(2, 30).map((d) => d + " days"), Clock],
            [
              "Travellers",
              "adults",
              range(1, 16).map((d) => d + (d === 1 ? " adult" : " adults")),
              Users,
            ],
          ] as const
        ).map(([label, name, values, Icon], i) => (
          <label key={i}>
            <Icon />
            <span>
              {label as string}
              <select
                name={name as string}
                defaultValue={["Flexible dates", "10 days", "2 adults"][i]}
              >
                {name === "month" ? (
                  <MonthOptions />
                ) : (
                  values.map((v) => <option key={v}>{v}</option>)
                )}
              </select>
            </span>
          </label>
        ))}
        <button className="btn">Continue ↗</button>
      </form>
      <span>Availability and pricing are confirmed after enquiry.</span>
    </section>
  );
}
