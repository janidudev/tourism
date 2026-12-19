import type { Photo } from "./photos";
export type Card = {
  slug: string;
  title: string;
  photo: Photo;
  category: string;
  summary: string;
};
export type Tour = Card & {
  days: number;
  route: string;
  stops: string[];
  gallery: Photo[];
  stay: string;
  travel: string;
};
export const tours: Tour[] = [
  {
    slug: "hills-to-coast",
    title: "Hills to Coast",
    category: "Tea country",
    days: 10,
    route: "Kandy, Ella & Galle",
    stops: ["Kandy", "Nuwara Eliya", "Ella", "Galle"],
    photo: "rail",
    gallery: ["temple", "ridge", "lighthouse"],
    summary:
      "Ride the hill country railway, then slow down on the ramparts of Galle Fort.",
    stay: "Lakeside stays, estate bungalows and a courtyard hotel inside Galle Fort.",
    travel:
      "Private car with driver and a rail segment, subject to seat availability.",
  },
  {
    slug: "south-coast",
    title: "South Coast",
    category: "Beaches",
    days: 4,
    route: "Galle, Mirissa & Tangalle",
    stops: ["Galle", "Mirissa", "Tangalle"],
    photo: "beach",
    gallery: ["lighthouse", "lane", "beach"],
    summary:
      "Walk the old fort, swim in sheltered bays and linger over lunch by the sea.",
    stay: "A heritage townhouse in Galle and small beach hotels along the south coast.",
    travel: "Private transfers with stops for coastal walks and cafés.",
  },
  {
    slug: "wild-sri-lanka",
    title: "Wild Sri Lanka",
    category: "Wildlife",
    days: 7,
    route: "Sigiriya, Minneriya & Yala",
    stops: ["Sigiriya", "Minneriya", "Ella", "Yala"],
    photo: "herd",
    gallery: ["rock", "herd", "leopard"],
    summary:
      "Pair ancient forest trails with quiet mornings looking for elephants and leopards.",
    stay: "Forest lodges, a hill retreat and a tented stay outside the park.",
    travel: "Private road transfers and a safari vehicle for park drives.",
  },
  {
    slug: "ancient-cities",
    title: "Ancient Cities",
    category: "Culture",
    days: 6,
    route: "Anuradhapura, Sigiriya & Polonnaruwa",
    stops: ["Anuradhapura", "Sigiriya", "Polonnaruwa"],
    photo: "ruins",
    gallery: ["ruins", "rock", "hills"],
    summary:
      "Trace the island’s old capitals through stone courtyards, temples and royal gardens.",
    stay: "Garden villas near the ancient capitals and a quiet lodge near Sigiriya.",
    travel: "Private car between sites with optional bicycles in Polonnaruwa.",
  },
  {
    slug: "island-retreat",
    title: "Island Retreat",
    category: "Wellness",
    days: 5,
    route: "Galle & Tangalle",
    stops: ["Galle", "Tangalle"],
    photo: "villa",
    gallery: ["lane", "villa", "beach"],
    summary:
      "Settle into a coastal villa for private dining, garden walks and unhurried spa days.",
    stay: "A historic townhouse followed by a private beach villa in Tangalle.",
    travel: "Private airport pickup, a coastal transfer and a return car.",
  },
];
export const regions = [
  "Cultural Triangle",
  "Hill Country",
  "South Coast",
  "Wildlife",
];
export const places: {
  title: string;
  category: string;
  photo: Photo;
  slug: string;
}[] = [
  ["Sigiriya", 0, "rock"],
  ["Ella", 1, "ridge"],
  ["Galle", 2, "lighthouse"],
  ["Yala", 3, "leopard"],
  ["Kandy", 1, "temple"],
  ["Nuwara Eliya", 1, "bungalow"],
  ["Anuradhapura", 0, "stupa"],
  ["Polonnaruwa", 0, "buddha"],
  ["Minneriya", 3, "reservoir"],
  ["Mirissa", 2, "palms"],
  ["Tangalle", 2, "coast"],
].map(([name, r, photo]) => ({
  title: String(name),
  category: regions[Number(r)],
  photo: photo as Photo,
  slug: String(name).toLowerCase().replaceAll(" ", "-"),
}));
export const experiences: (Card & {
  duration: string;
  area: string;
  tour: number;
  gallery: Photo[];
  expect: string;
  steps: string[];
})[] = [
  {
    title: "Wildlife safaris",
    slug: "wildlife-safaris",
    category: "Wildlife",
    duration: "Half day",
    area: "Minneriya or Yala",
    photo: "jeep",
    tour: 2,
    gallery: ["wildlife-leopard", "herd", "jeep"],
    summary:
      "Look for elephants on open grassland or follow leopard tracks through dry forest. Your naturalist helps you notice the smaller signs of life along the way.",
    expect:
      "Choose a park around your route and the season. Sightings depend on the animals, so leave room for surprises.",
    steps: [
      "Meet your naturalist",
      "Explore by private jeep",
      "Pause at a waterhole",
    ],
  },
  {
    title: "Culture & heritage",
    slug: "culture-heritage",
    category: "Culture",
    duration: "Full day",
    area: "Cultural Triangle",
    photo: "ruins",
    tour: 3,
    gallery: ["rice", "buddha", "ruins"],
    summary:
      "Trace the shape of an old capital through its stone doorways and courtyards. A guide brings the carvings into focus without rushing the walk.",
    expect:
      "Choose a morning or afternoon visit. Allow time to remove footwear at active places of worship.",
    steps: [
      "Meet a heritage guide",
      "Explore a royal precinct",
      "Share a rice and curry lunch",
    ],
  },
  {
    title: "Tea trails & scenic rail",
    slug: "tea-trails-scenic-rail",
    category: "Adventure",
    duration: "Full day",
    area: "Nuwara Eliya to Ella",
    photo: "rail",
    tour: 0,
    gallery: ["ridge", "tea", "rail"],
    summary:
      "Follow a leaf from the tea bush to the tasting table, then watch the estates slide past your train window on the way to Ella.",
    expect:
      "Rail seats depend on availability. Your driver can follow the scenic road if train plans change.",
    steps: [
      "Walk between tea bushes",
      "Taste the estate teas",
      "Take the train to Ella",
    ],
  },
  {
    title: "The Indian Ocean",
    slug: "the-indian-ocean",
    category: "Coast",
    duration: "Half day",
    area: "Mirissa & Tangalle",
    photo: "sunset",
    tour: 1,
    gallery: ["coast", "palms", "sunset"],
    summary:
      "Travel from a fishing harbour to a palm-fringed headland. Stop for a seaside lunch and let the tide set the pace for your afternoon.",
    expect:
      "Tell us if you prefer a quiet stretch of coast. Water activities depend on local conditions.",
    steps: [
      "Watch fishing boats return",
      "Walk the headland",
      "Lunch beside the sea",
    ],
  },
  {
    title: "Luxury stays & private transfers",
    slug: "luxury-stays-private-transfers",
    category: "Luxury",
    duration: "Two nights",
    area: "Galle to Tangalle",
    photo: "villa",
    tour: 4,
    gallery: ["coast", "lane", "villa"],
    summary:
      "Leave the fort by private car and settle into a coastal hideaway. Choose a courtyard suite or an ocean-facing villa and decide how much to plan.",
    expect:
      "Your proposal will name the property and room category. Both remain subject to availability.",
    steps: [
      "Arrange a private pickup",
      "Choose your room style",
      "Dine on the veranda",
    ],
  },
  {
    title: "Garden wellness",
    slug: "garden-wellness",
    category: "Wellness",
    duration: "Three hours",
    area: "Tangalle",
    photo: "spa",
    tour: 4,
    gallery: ["tea", "villa", "spa"],
    summary:
      "Step into a shaded garden for a slow morning of gentle movement, a spa ritual and tea on the veranda.",
    expect:
      "Share your preferences with the spa team before selecting a treatment. A companion can join you for tea.",
    steps: [
      "Choose a spa ritual",
      "Unwind in the garden",
      "Finish with herbal tea",
    ],
  },
];
export const articles: Card[] = [
  {
    title: "When to visit Sri Lanka",
    slug: "when-to-visit-sri-lanka",
    category: "Planning",
    photo: "beach",
    summary:
      "Choose a coast first. The best month for a beach stay depends on which side of the island you have in mind.",
  },
  {
    title: "A slow train to Ella",
    slug: "a-slow-train-to-ella",
    category: "Rail journeys",
    photo: "rail",
    summary:
      "A good rail day begins before you get to the station. Here is how to fit a stretch of the hill country line into a private tour.",
  },
  {
    title: "A day in Galle Fort",
    slug: "a-day-in-galle-fort",
    category: "Culture",
    photo: "lane",
    summary:
      "Spend a day inside the walls, from the first cups of tea on quiet lanes to a last walk along the ramparts.",
  },
];
export const collections = {
  tours,
  destinations: places,
  experiences,
  "travel-guide": articles,
};
export const num = (value: number) => String(value).padStart(2, "0");
