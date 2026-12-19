"use client";
import { useState } from "react";
import {
  places,
  regions,
  articles,
  tours,
  experiences,
  type Tour,
} from "@/lib/journeys";
import { CardLink, Button, Pic } from "./basics";
import Link from "next/link";
import { Feature } from "./feature";
export function Browse({
  kind,
}: {
  kind: "destinations" | "experiences" | "travel-guide";
}) {
  const [selected, set] = useState(0);
  const isPlace = kind === "destinations",
    guide = kind === "travel-guide";
  const labels = isPlace
    ? ["All places", ...regions]
    : guide
      ? ["All stories", "Rail journeys", "Culture"]
      : [
          "All experiences",
          "Luxury",
          "Wildlife",
          "Culture",
          "Adventure",
          "Coast",
          "Wellness",
        ];
  const rows: (
    | (typeof places)[number]
    | (typeof experiences)[number]
    | (typeof articles)[number]
  )[] = (isPlace ? places : guide ? articles.slice(1) : experiences).filter(
    (item) => !selected || item.category === labels[selected],
  );
  return (
    <section className={"wrap browse " + kind}>
      <div className="spread">
        {guide && (
          <h2>
            More <em>stories</em>
          </h2>
        )}
        <div className="actions">
          {labels.map((label, i) => (
            <button
              key={label}
              className={
                guide ? "topic" : "btn " + (i === selected ? "" : "outline")
              }
              aria-label={label}
              aria-pressed={i === selected}
              onClick={() => set(i)}
            >
              {label}
            </button>
          ))}
        </div>
        {isPlace && <span aria-live="polite">{rows.length} destinations</span>}
      </div>
      <div className={isPlace ? "placeGrid" : guide ? "two" : "featureList"}>
        {rows.map((row, i) =>
          "duration" in row ? (
            <Feature
              key={row.slug}
              item={{
                ...row,
                summary: String("summary" in row ? row.summary : ""),
              }}
              tag={row.category + "　 /　 " + row.duration}
              base={kind}
            />
          ) : (
            <CardLink
              key={row.slug}
              item={row}
              base={kind}
              tag={row.category}
              large={guide || i < 2}
              sub={"summary" in row ? String(row.summary) : undefined}
            />
          ),
        )}
      </div>
    </section>
  );
}
const choices = [
  ["All interests", ...tours.map((t) => t.category), "Luxury", "Adventure"],
  ["Any length", "1–2 days", "3–5 days", "6–8 days", "9+ days"],
  ["Anywhere", ...places.map((p) => p.title)],
];
const initial = ["", "", "", ""];
export function Catalogue({ children }: { children: React.ReactNode }) {
  const [filters, set] = useState(initial),
    [results, update] = useState(tours),
    [status, state] = useState("ready"),
    [sort, change] = useState("Recommended");
  function reset() {
    set(initial);
    update(tours);
    change("Recommended");
    state("ready");
  }
  async function search() {
    state("loading");
    try {
      const res = await fetch("/api/tours", {
        signal: AbortSignal.timeout(9000),
      });
      if (!res.ok) throw Error();
      const rows: Tour[] = await res.json();
      const [query, interest, length, destination] = filters;
      update(
        rows.filter((t) => {
          const match = [
            t.category,
            ...experiences
              .filter((x) => tours[x.tour]?.slug === t.slug)
              .map((x) => x.category),
          ];
          return (
            (!interest || match.includes(interest)) &&
            (!length ||
              choices[1][
                t.days <= 2 ? 1 : t.days <= 5 ? 2 : t.days <= 8 ? 3 : 4
              ] === length) &&
            (!destination || t.stops.includes(destination)) &&
            [t.title, t.category, ...t.stops]
              .join(" ")
              .toLowerCase()
              .includes(query.trim().toLowerCase())
          );
        }),
      );
      state("ready");
    } catch {
      state("failed");
    }
  }
  const ordered = [...results].sort((a, b) =>
    sort === "Shortest first"
      ? a.days - b.days
      : sort === "Longest first"
        ? b.days - a.days
        : sort === "Name A–Z"
          ? a.title.localeCompare(b.title)
          : 0,
  );
  const pending = status === "loading",
    failed = status === "failed",
    visible = !failed && !pending && ordered.length > 0;
  return (
    <>
      <div className="wrap catalogue">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            search();
          }}
        >
          <fieldset disabled={pending} className="filters">
            <label>
              Search tours
              <input
                placeholder="Search by tour or place"
                value={filters[0]}
                onChange={(e) => set([e.target.value, ...filters.slice(1)])}
              />
            </label>
            {choices.map((opts, i) => (
              <label key={i}>
                {["Interest", "Duration", "Destination"][i]}
                <select
                  value={filters[i + 1]}
                  onChange={(e) =>
                    set(
                      filters.map((f, k) => (k === i + 1 ? e.target.value : f)),
                    )
                  }
                >
                  {opts.map((o, j) => (
                    <option key={o} value={j ? o : ""}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
            ))}
            <button className="btn">
              Search <span>↗</span>
            </button>
          </fieldset>
        </form>
        <div className="resultBar">
          <span role="status">
            {pending
              ? "Loading tours…"
              : failed
                ? "Tours unavailable"
                : ordered.length +
                  " private tour" +
                  (ordered.length === 1 ? "" : "s")}
          </span>
          {!pending && <button onClick={reset}>Reset filters</button>}
          {!pending && !failed && (
            <label>
              Sort by{" "}
              <select value={sort} onChange={(e) => change(e.target.value)}>
                {[
                  "Recommended",
                  "Shortest first",
                  "Longest first",
                  "Name A–Z",
                ].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          )}
        </div>
        {visible ? (
          <div className="two tourGrid">
            {ordered.map((t, i) => (
              <article key={t.slug}>
                <Link href={"/tours/" + t.slug}>
                  <Pic id={t.photo} className={i === 0 ? "widePic" : ""} />
                </Link>
                <div>
                  <small>
                    {t.category}　 /　 {t.days} days
                  </small>
                  <h2>
                    <Link href={"/tours/" + t.slug}>{t.title}</Link>
                  </h2>
                  <div>{t.route}</div>
                  <p>{t.summary}</p>
                  <div className="spread">
                    Price on request
                    <Button variant="outline" href={"/tours/" + t.slug}>
                      View tour
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : pending ? (
          <div className="three skeleton">
            {[1, 2, 3].map((i) => (
              <div key={i} />
            ))}
          </div>
        ) : (
          <section className="recovery split">
            <div>
              <h2>
                {failed ? "Tours couldn’t" : "No matching"}{" "}
                <em>{failed ? "load" : "tours"}</em>
              </h2>
              <p>
                {failed
                  ? "Please try again. Your search settings will stay in place. You can also contact us about a private route."
                  : "Try a longer trip or remove a filter. You can also design a short stay with our team."}
              </p>
              <div className="actions">
                <button className="btn" onClick={failed ? search : reset}>
                  {failed ? "Try again" : "Reset filters"} ↗
                </button>
                <Button
                  variant="outline"
                  href={failed ? "/contact" : "/plan-my-trip"}
                >
                  {failed ? "Contact us" : "Plan My Trip"}
                </Button>
              </div>
            </div>
            <Pic id="hills" />
          </section>
        )}
      </div>
      {visible && children}
    </>
  );
}
