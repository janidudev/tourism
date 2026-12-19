import { tours, places } from "./journeys";
export const range = (a: number, b: number) =>
  Array.from({ length: b - a + 1 }, (_, i) => i + a);
export const months = [
  "Flexible dates",
  ...range(0, 23).map((i) => {
    const now = new Date();
    return new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + i, 1),
    ).toLocaleString("en-GB", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  }),
];
export const stages = [
  "style",
  "dates",
  "interests",
  "stays",
  "route",
  "review",
  "enquiry",
];
export const titles = [
  "Travel|style",
  "Dates &|travellers",
  "Places &|interests",
  "Stays &|budget",
  "Suggested|route",
  "Review|your trip",
  "Booking|enquiry",
  "Customise|your tour",
];
export const prompts = [
  "Pick the pace that feels right for you.",
  "Approximate dates are fine. You can edit them before you send.",
  "Choose as many as you like. We will suggest a route that fits.",
  "Tell us where you feel most at home.",
  "This is a starting point. We will check timings and availability.",
  "Make any final changes before adding your contact details.",
  "Send your plan to our team for a personal quote.",
];
export const styles = [
  "Slow, with time to linger",
  "A balance of sights and rest",
  "Active, with full days",
  "Not sure yet",
];
export const interests = [
  "Culture",
  "Wildlife",
  "Tea & rail",
  "Wellness",
  "Beach time",
  "Adventure",
];
export const stays = [
  "Boutique hotels",
  "Luxury resorts",
  "Private villas",
  "Not sure yet",
];
export const companions = [
  "As a couple",
  "On my own",
  "With family",
  "With friends",
  "Not sure yet",
];
export const budgets = [
  "Not sure yet",
  "Under US$1,000",
  "US$1,000–2,000",
  "US$2,000–4,000",
  "Over US$4,000",
];
export type Stop = { name: string; nights: number };
export type Trip = {
  tour: string;
  style: string;
  company: string;
  month: string;
  days: number;
  flex: boolean;
  arrival: string;
  departure: string;
  adults: number;
  children: number;
  interests: string[];
  preferred: string[];
  stay: string;
  budget: string;
  requests: string;
  route: Stop[];
};
export function distribute(names: string[], days: number) {
  const count = Math.min(days - 1, names.length);
  return names.slice(0, count).map((name, i) => ({
    name,
    nights:
      Math.floor((days - 1) / count) +
      (i >= count - ((days - 1) % count) ? 1 : 0),
  }));
}
export function newTrip(slug?: string): Trip {
  const t = tours.find((t) => t.slug === slug);
  return {
    tour: t?.slug || "",
    style: styles[1],
    company: companions[0],
    month: months[0],
    days: t?.days || 10,
    flex: true,
    arrival: "",
    departure: "",
    adults: 2,
    children: 0,
    interests: [],
    preferred: t?.stops || [],
    stay: stays[0],
    budget: budgets[0],
    requests: "",
    route: t ? distribute(t.stops, t.days) : [],
  };
}
export function suggest(p: Trip) {
  const byInterest = [
    "Sigiriya",
    "Minneriya",
    "Nuwara Eliya",
    "Tangalle",
    "Galle",
    "Ella",
  ];
  const priorities = p.interests
    .map((s) => byInterest[interests.indexOf(s)])
    .filter(Boolean);
  const target = Math.min(
    p.days - 1,
    Math.max(
      p.preferred.length,
      Math.ceil(
        (p.days - 1) /
          (p.style === styles[0] ? 3.5 : p.style === styles[2] ? 1.6 : 2.5),
      ),
    ),
  );
  const order = [
    "Anuradhapura",
    "Sigiriya",
    "Minneriya",
    "Polonnaruwa",
    "Kandy",
    "Nuwara Eliya",
    "Ella",
    "Yala",
    "Tangalle",
    "Mirissa",
    "Galle",
  ];
  const near = places.find(
    (a) => a.title === (p.preferred[0] || priorities[0]),
  )?.category;
  const pool = [
    ...p.preferred,
    ...priorities,
    ...(near
      ? places.filter((a) => a.category === near).map((a) => a.title)
      : []),
    ...tours[0].stops,
    ...order,
  ];
  const names = [...new Set(pool)]
    .slice(0, target)
    .sort((a, b) => order.indexOf(a) - order.indexOf(b));
  return distribute(names, p.days);
}
export function period(p: Trip) {
  return p.arrival && p.departure
    ? p.arrival + " – " + p.departure
    : p.month +
        (p.flex && p.month !== months[0] ? "　 ·　 Flexible dates" : "");
}
export function party(p: Trip) {
  return (
    p.adults +
    " adult" +
    (p.adults !== 1 ? "s" : "") +
    (p.children
      ? " · " + p.children + " child" + (p.children > 1 ? "ren" : "")
      : "")
  );
}
export function total(route: Stop[]) {
  return route.reduce((sum, r) => sum + r.nights, 1);
}
export function dateError(p: Trip) {
  if (p.arrival || p.departure) {
    if (!p.arrival || !p.departure) return "Choose both arrival and departure.";
    if (p.arrival < new Date().toISOString().slice(0, 10))
      return "Choose an arrival date today or later.";
    const days =
      (Date.parse(p.departure) - Date.parse(p.arrival)) / 86400000 + 1;
    if (!Number.isInteger(days) || days < 2 || days > 30 || days !== p.days)
      return "Choose an end date 1 to 29 nights after arrival.";
  } else if (!months.includes(p.month))
    return "Choose a current or future travel month.";
  return "";
}
