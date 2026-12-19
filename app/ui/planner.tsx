"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { places, tours, num } from "@/lib/journeys";
import {
  type Trip,
  type Stop,
  styles,
  companions,
  interests,
  stays,
  budgets,
  stages,
  titles,
  prompts,
  months,
  range,
  newTrip,
  period,
  party,
  suggest,
  total,
  dateError,
} from "@/lib/planning";
import { Pic, Title } from "./basics";
import Form from "../enquire/form";
const key = "seren-trip-v1";
const paths = stages.map((s, i) =>
  i === 6 ? "/enquire" : "/plan-my-trip/" + s,
);
import { BrowserOnly } from "./browser-only";
function readDraft() {
  try {
    const p = JSON.parse(sessionStorage.getItem(key) || "null");
    if (p && Array.isArray(p.route) && Array.isArray(p.preferred))
      return p as Trip;
  } catch {}
  return newTrip();
}
function chooseTrip(q: URLSearchParams, step: number) {
  const slug = q.get("tour"),
    place = places.find((p) => p.slug === q.get("place"));
  const draft = readDraft();
  if (slug || (step === 7 && q.get("edit") !== "1")) {
    const p = newTrip(slug || tours[0].slug),
      quick = JSON.parse(sessionStorage.getItem("quick") || "null");
    if (step === 6 && quick?.slug === slug) {
      p.month = quick.month;
      p.adults = Number(quick.adults);
    }
    return p;
  }
  if (step === 0 && place) {
    const p = { ...draft, route: [], tour: "" };
    p.preferred = [...new Set([...draft.preferred, place.title])];
    if (p.days <= p.preferred.length) {
      p.days = p.preferred.length + 1;
      p.arrival = "";
      p.departure = "";
      p.flex = true;
    }
    return p;
  }
  if (step === 0 && q.has("days")) {
    const p = newTrip(),
      d = parseInt(q.get("days") || ""),
      a = parseInt(q.get("adults") || "");
    if (d >= 2 && d <= 30) p.days = d;
    if (a >= 1 && a <= 16) p.adults = a;
    if (months.includes(q.get("month") || "")) p.month = q.get("month")!;
    return p;
  }
  return draft;
}
function Select({
  title,
  options,
  value,
  change,
}: {
  title: string;
  options: string[];
  value: string;
  change: (v: string) => void;
}) {
  return (
    <label>
      {title}
      <select value={value} onChange={(e) => change(e.target.value)}>
        {options.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  );
}
function Counter({
  label,
  value,
  min,
  max,
  change,
  nights = false,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  change: (v: number) => void;
  nights?: boolean;
}) {
  return (
    <div className="counter">
      <button
        type="button"
        aria-label={"Decrease " + label}
        disabled={value <= min}
        onClick={() => change(value - 1)}
      >
        −
      </button>
      <span aria-live="polite">
        {value}
        {nights ? (value === 1 ? " night" : " nights") : ""}
      </span>
      <button
        type="button"
        aria-label={"Increase " + label}
        disabled={value >= max}
        onClick={() => change(value + 1)}
      >
        +
      </button>
    </div>
  );
}
function Choices({
  values,
  selected,
  change,
}: {
  values: string[];
  selected: string[];
  change: (v: string) => void;
}) {
  return (
    <div className={"choices " + (values === styles ? "single" : "")}>
      {values.map((v) => (
        <button
          type="button"
          key={v}
          aria-pressed={selected.includes(v)}
          onClick={() => change(v)}
        >
          {v}
          <span>{selected.includes(v) ? "✓" : ""}</span>
        </button>
      ))}
    </div>
  );
}
export function Planner({
  step,
  demo = false,
}: {
  step: number;
  demo?: boolean;
}) {
  const q = useSearchParams();
  return (
    <BrowserOnly>
      <Wizard
        key={step + q.toString()}
        step={step}
        params={new URLSearchParams(q.toString())}
        demo={demo}
      />
    </BrowserOnly>
  );
}
function Wizard({
  step,
  params,
  demo,
}: {
  step: number;
  params: URLSearchParams;
  demo: boolean;
}) {
  const router = useRouter();
  const [trip, replace] = useState(() => chooseTrip(params, step));
  const [exact, toggle] = useState(!!trip.arrival),
    [error, warn] = useState(""),
    [adding, add] = useState(false);
  const route = trip.route.length ? trip.route : suggest(trip),
    p = { ...trip, route };
  const chosen = tours.find((t) => t.slug === p.tour),
    preview =
      chosen ||
      tours.find((t) => t.stops.join() === route.map((r) => r.name).join());
  const custom = "/customise-tour?edit=1";
  function save(next: Trip) {
    sessionStorage.setItem(key, JSON.stringify(next));
    replace(next);
    warn("");
  }
  function update(change: Partial<Trip>, replan = false) {
    save({ ...trip, ...change, ...(replan ? { route: [] } : {}) });
  }
  function go(to: number) {
    const next = { ...trip, route: to >= 4 ? route : trip.route };
    if (to > step && step === 1) {
      const message =
        exact && (!p.arrival || !p.departure)
          ? "Choose both arrival and departure."
          : dateError(p);
      if (message) return warn(message);
    }
    if (to > step && step === 2 && p.preferred.length >= p.days)
      return warn(
        "Allow at least one night per preferred stop. Choose fewer places or extend your trip.",
      );
    if (step === 7 && dateError(p)) return warn(dateError(p));
    save(next);
    router.push(to === 7 ? custom : paths[to]);
  }
  function editStops(stops: Stop[]) {
    const days = total(stops);
    if (days > 30)
      return warn("For a trip longer than 30 days, please contact us.");
    const departure = p.arrival
      ? new Date(Date.parse(p.arrival) + (days - 1) * 86400000)
          .toISOString()
          .slice(0, 10)
      : "";
    update({
      route: stops,
      days,
      departure,
      preferred: stops.map((r) => r.name),
    });
  }
  const periodSelect = (
    <Select
      title={step === 7 ? "Travel month" : "Month of travel"}
      options={months}
      value={p.month}
      change={(month) =>
        update({
          month,
          arrival: "",
          departure: "",
          flex: month === months[0] || p.flex,
        })
      }
    />
  );
  const notes = (
    <label>
      Special requests · Optional
      <textarea
        value={p.requests}
        placeholder="A quiet room or a guided walk in Ella…"
        maxLength={600}
        onChange={(e) => update({ requests: e.target.value })}
      />
    </label>
  );
  const partySelect = (
    <div className="group">
      {(["adults", "children"] as const).map((k, i) => (
        <div className="spread" key={k}>
          {i ? "Children" : "Adults"}
          <Counter
            label={k}
            min={i ? 0 : 1}
            max={16}
            value={p[k]}
            change={(v) => update({ [k]: v })}
          />
        </div>
      ))}
    </div>
  );
  const edit = (
    <button
      type="button"
      className="textAction"
      onClick={() => go(step === 7 ? 1 : 7)}
    >
      Edit trip
    </button>
  );
  const summary = (
    <aside className="summary">
      <Pic
        id={
          preview?.photo ||
          places.find((item) => item.title === route[0].name)?.photo ||
          "rail"
        }
      />
      <small>Your journey</small>
      <h3>{preview?.title || "Tailor-made Sri Lanka"}</h3>
      <div>
        {p.days} days　 ·　 {p.days - 1} nights　 ·　 {party(p)}
      </div>
      <div>{period(p)}</div>
      <p>{new Intl.ListFormat("en-GB").format(route.map((r) => r.name))}</p>
      <div>Price on request</div>
      {edit}
    </aside>
  );
  const title = preview?.title || "Tailor-made trip";
  const stopSelect = (
    <select
      aria-label="Choose destination"
      value=""
      onChange={(e) => {
        const name = e.target.value;
        if (!name) return;
        if (step === 7) editStops([...route, { name, nights: 1 }]);
        else update({ preferred: [...p.preferred, name] }, true);
        add(false);
      }}
    >
      <option value="">Choose a place</option>
      {places
        .filter(
          (item) =>
            !(step === 7 ? route.map((r) => r.name) : p.preferred).includes(
              item.title,
            ),
        )
        .map((item) => (
          <option key={item.slug}>{item.title}</option>
        ))}
    </select>
  );
  const back = () => {
    if (step === 0) router.push("/plan-my-trip");
    else if (step === 7)
      router.push(
        params.has("edit")
          ? paths[4]
          : "/tours/" + (chosen?.slug || tours[0].slug),
      );
    else if (step === 6 && params.has("service")) router.push("/services");
    else go(step - 1);
  };
  const service = params.get("service");
  const quick = JSON.parse(sessionStorage.getItem("quick") || "null");
  return (
    <div className={"wrap wizard step" + step}>
      {step === 7 ? (
        <nav className="crumb">
          <Link href="/tours">Tours</Link>　 /　 {title}
        </nav>
      ) : (
        <nav className="progress" aria-label="Planning progress">
          {[
            "Style",
            "Dates & group",
            "Interests",
            "Stays",
            "Route",
            "Review",
            "Enquiry",
          ].map((s, i) => (
            <button
              disabled={i >= step}
              className={i <= step ? "done" : ""}
              aria-current={i === step ? "step" : undefined}
              key={s}
              onClick={() => go(i)}
            >
              {num(i + 1)}　{s}
            </button>
          ))}
        </nav>
      )}
      <h1>
        <Title text={titles[step]} />
      </h1>
      {step < 7 && (
        <p className="mobilePlanStep">
          Step {step + 1} of {stages.length}
        </p>
      )}
      {step < 7 && <p>{prompts[step]}</p>}
      {step === 6 ? (
        <Form
          demo={demo}
          trip={p}
          summary={summary}
          back={back}
          service={service}
          initialEmail={
            p.tour && quick?.slug === p.tour ? quick.email : undefined
          }
        />
      ) : (
        <>
          <div className="planGrid">
            <div className="planFields">
              {step === 0 && (
                <>
                  <h3>How do you like to travel?</h3>
                  <Choices
                    values={styles}
                    selected={[p.style]}
                    change={(style) => update({ style }, true)}
                  />
                  <Select
                    title="Who are you travelling with?"
                    options={companions}
                    value={p.company}
                    change={(company) =>
                      update({
                        company,
                        adults:
                          company === companions[1] ? 1 : Math.max(2, p.adults),
                      })
                    }
                  />
                </>
              )}
              {step === 1 && (
                <>
                  {exact ? (
                    <div className="two">
                      {(["arrival", "departure"] as const).map((k) => (
                        <label key={k}>
                          {k === "arrival" ? "Arrival" : "Departure"}
                          <input
                            type="date"
                            value={p[k]}
                            min={new Date().toISOString().slice(0, 10)}
                            onChange={(e) => {
                              const next = { ...p, [k]: e.target.value };
                              const days =
                                (Date.parse(next.departure) -
                                  Date.parse(next.arrival)) /
                                  86400000 +
                                1;
                              update(
                                {
                                  [k]: next[k],
                                  days: days >= 2 && days <= 30 ? days : p.days,
                                },
                                true,
                              );
                            }}
                          />
                        </label>
                      ))}
                    </div>
                  ) : (
                    <div className="two">
                      {periodSelect}
                      <Select
                        title="Trip length"
                        value={p.days + " days"}
                        options={range(2, 30).map((v) => v + " days")}
                        change={(v) => update({ days: parseInt(v) }, true)}
                      />
                    </div>
                  )}
                  <label className="tick">
                    <input
                      type="checkbox"
                      checked={p.flex}
                      onChange={(e) => update({ flex: e.target.checked })}
                    />{" "}
                    My dates are flexible
                  </label>
                  <h3>Your group</h3>
                  {partySelect}
                  <button
                    className="textAction"
                    onClick={() => {
                      toggle(!exact);
                      update({ arrival: "", departure: "", flex: exact });
                    }}
                  >
                    {exact
                      ? "Use a month instead"
                      : "Use exact arrival and departure dates instead"}
                  </button>
                </>
              )}
              {step === 2 && (
                <>
                  <h3>What draws you here?</h3>
                  <Choices
                    values={interests}
                    selected={p.interests}
                    change={(v) =>
                      update(
                        {
                          interests: p.interests.includes(v)
                            ? p.interests.filter((a) => a !== v)
                            : [...p.interests, v],
                        },
                        true,
                      )
                    }
                  />
                  <h3>Preferred destinations</h3>
                  <small>Choose places or select “Not sure yet”</small>
                  <div className="chosen">
                    {p.preferred.map((s) => (
                      <button
                        key={s}
                        onClick={() =>
                          update(
                            { preferred: p.preferred.filter((a) => a !== s) },
                            true,
                          )
                        }
                      >
                        {s} ×
                      </button>
                    ))}
                  </div>
                  {stopSelect}
                  <button
                    className="textAction"
                    onClick={() => update({ preferred: [] }, true)}
                  >
                    Not sure yet
                  </button>
                </>
              )}
              {step === 3 && (
                <>
                  <Choices
                    values={stays}
                    selected={[p.stay]}
                    change={(stay) => update({ stay })}
                  />
                  <Select
                    title="Budget per person · Optional"
                    options={budgets}
                    value={p.budget}
                    change={(budget) => update({ budget })}
                  />
                  {notes}
                </>
              )}
              {step === 4 &&
                route.map(({ name, nights }, i) => {
                  const place = places.find((item) => item.title === name)!,
                    start = total(route.slice(0, i)),
                    end = start + nights - (i === route.length - 1 ? 0 : 1);
                  return (
                    <div key={name} className="stop">
                      <Pic id={place.photo} sizes="225px" />
                      <div>
                        <small>
                          Day{end > start ? "s" : ""} {start}
                          {end > start ? "–" + end : ""}
                        </small>
                        <h3>{name}</h3>
                        <p>
                          {
                            [
                              "Rock fortress and gardens",
                              "Scenic rail and ridge walk",
                              "Fort walks and time by the sea",
                              "Park drive and lagoons",
                              "Temple precinct and lake",
                              "Tea gardens and tasting",
                              "Sacred stupas",
                              "Cycling past the ruins",
                              "Safari by the reservoir",
                              "Palms and harbour",
                              "Coves and garden spa",
                            ][places.indexOf(place)]
                          }
                        </p>
                      </div>
                      <button onClick={() => go(7)} aria-label={"Edit " + name}>
                        Edit
                      </button>
                    </div>
                  );
                })}
              {step === 5 &&
                (
                  [
                    ["Travel style", p.style + " · " + p.company, 0],
                    [
                      "Dates and group",
                      period(p) + " · " + p.days + " days · " + party(p),
                      1,
                    ],
                    [
                      "Interests",
                      p.interests.join(", ") || "Open to suggestions",
                      2,
                    ],
                    [
                      "Route",
                      route
                        .map((r) => r.name + " (" + r.nights + "n)")
                        .join(", "),
                      7,
                    ],
                    ["Accommodation", p.stay + " · " + p.budget, 3],
                    ["Requests", p.requests || "None", 3],
                  ] as const
                ).map(([label, value, target]) => (
                  <div className="reviewLine spread" key={label}>
                    <div>
                      <small>{label}</small>
                      {value}
                    </div>
                    <button
                      aria-label={"Edit " + label}
                      onClick={() => go(target)}
                    >
                      Edit
                    </button>
                  </div>
                ))}
              {step === 7 && (
                <>
                  <h3>Adjust your stops</h3>
                  <p>Change the number of nights or add another place.</p>
                  <p className="mobileJourneyTotal" aria-live="polite">
                    {route.length} {route.length === 1 ? "stop" : "stops"}
                    {" · "}
                    {p.days} days · {p.days - 1} nights
                  </p>
                  {route.map(({ name, nights }, i) => (
                    <div className="adjust" key={name}>
                      <small>{num(i + 1)}</small>
                      <span className="adjustPlace">{name}</span>
                      <Counter
                        label={name}
                        value={nights}
                        min={1}
                        max={30 - p.days + nights}
                        nights
                        change={(value) =>
                          editStops(
                            route.map((r, j) =>
                              i === j ? { name, nights: value } : r,
                            ),
                          )
                        }
                      />
                      <button
                        disabled={route.length === 1}
                        aria-label={"Remove " + name}
                        onClick={() =>
                          editStops(route.filter((r) => r.name !== name))
                        }
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  {adding ? (
                    stopSelect
                  ) : (
                    <button
                      className="add"
                      disabled={route.length === places.length || p.days === 30}
                      onClick={() => add(true)}
                    >
                      ＋　Add destination
                    </button>
                  )}
                  {p.arrival ? (
                    <button className="textAction" onClick={() => go(1)}>
                      {period(p)} · Edit dates
                    </button>
                  ) : (
                    periodSelect
                  )}
                  {partySelect}
                  <Select
                    title="Stay preference"
                    options={stays}
                    value={p.stay}
                    change={(stay) => update({ stay })}
                  />
                  {notes}
                </>
              )}
            </div>
            {step < 4 ? (
              <div className="shade poster">
                <Pic
                  id={(["sunset", "hills", "ridge", "villa"] as const)[step]}
                />
                <small>Sri Lanka</small>
                <h3>
                  <em>
                    {
                      [
                        "South Coast",
                        "Tea country",
                        "Ella Gap",
                        "Coastal villas",
                      ][step]
                    }
                  </em>
                </h3>
              </div>
            ) : step === 4 ? (
              <aside className="summary sage">
                <small>Trip summary</small>
                <h2>
                  {p.days} <em>days</em>
                </h2>
                <div>
                  {p.days - 1} nights　 ·　 {party(p)}
                </div>
                <div>{period(p)}</div>
                <div>{p.stay}</div>
                <div>
                  {route.some((r) => r.name === "Ella")
                    ? "Private car and scenic rail"
                    : "Private car and driver"}
                </div>
                <p>
                  Final price and availability depend on operator confirmation.
                </p>
              </aside>
            ) : (
              summary
            )}
          </div>
          <div className="planActions">
            {error && (
              <p className="alert" role="alert">
                {error}
              </p>
            )}
            <div className="planNav spread">
              <button onClick={back}>←　 Back</button>
              <button
                className="btn"
                onClick={() => go(step === 7 ? 5 : step + 1)}
              >
                {
                  [
                    "Continue",
                    "Continue",
                    "Continue",
                    "See my route",
                    "Review trip",
                    "Add contact details",
                    "",
                    "Review changes",
                  ][step]
                }
                <span>↗</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
