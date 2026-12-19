import type { Photo } from "./photos";
const airport = [
  "Return to the airport",
  "Meet your driver for a private transfer timed around your flight.",
];
export const itineraries: Record<string, string[][]> = {
  "hills-to-coast": [
    [
      "Arrive in Kandy",
      "Meet your driver at the airport and travel inland. Spend the evening beside Kandy Lake or head straight to your hotel.",
    ],
    [
      "Temple and lakeside walks",
      "Walk by Kandy Lake before visiting the temple precinct with a local guide.",
    ],
    [
      "Into tea country",
      "Drive towards Nuwara Eliya with a stop to see the changing landscape.",
    ],
    [
      "A morning on the estate",
      "Visit a working estate and compare a few teas at a guided tasting.",
    ],
    [
      "Scenic rail to Ella",
      "Join the train at Nanu Oya if seats are available. Meet your driver in Ella.",
    ],
    [
      "Nine Arch Bridge and the hills",
      "Walk to a viewpoint above the bridge and take a gentle ridge trail.",
    ],
    [
      "Drive south to Galle",
      "Leave the hills after breakfast and continue to a courtyard hotel in Galle.",
    ],
    [
      "Inside the old fort",
      "Meet a guide for a walk through the fort and lunch in a shaded courtyard.",
    ],
    [
      "A day by the water",
      "Choose a coastal walk or spend a quiet morning at the hotel.",
    ],
    airport,
  ],
  "south-coast": [
    [
      "A walk through Galle Fort",
      "Meet your driver and follow the coast to Galle. Explore the lanes around the lighthouse as the afternoon heat fades.",
    ],
    [
      "Follow the coast to Mirissa",
      "Visit a fishing harbour, pause for a seafood lunch and walk up to Coconut Tree Hill.",
    ],
    [
      "A slower day in Tangalle",
      "Leave the morning open for the beach. Finish with a quiet lagoon paddle or a garden dinner.",
    ],
    airport,
  ],
  "wild-sri-lanka": [
    [
      "Arrive near Sigiriya",
      "Travel inland and settle into a forest lodge. Take a short walk around the grounds with your host before dinner.",
    ],
    [
      "Rock gardens and forest paths",
      "Explore the water gardens at the base of Sigiriya before following a shaded trail.",
    ],
    [
      "Minneriya elephant safari",
      "Join a naturalist for an afternoon drive along the reservoir. Watch for herds moving out to feed.",
    ],
    [
      "Through the hills to Ella",
      "Break the journey south with a hill country stay and a short walk overlooking Ella Gap.",
    ],
    [
      "Drive to the edge of Yala",
      "Travel through the foothills to your lodge. Meet your guide to choose a park sector for tomorrow.",
    ],
    [
      "Early game drive in Yala",
      "Look for tracks on sandy paths, then pause beside a lagoon to watch birds in the reeds.",
    ],
    airport,
  ],
  "ancient-cities": [
    [
      "Arrive in Anuradhapura",
      "Meet your driver and continue north to the ancient capital. Ease into the journey with an evening walk by the reservoir.",
    ],
    [
      "Sacred stupas and gardens",
      "Visit the sacred fig tree and walk beside the elephant wall around Ruwanwelisaya.",
    ],
    [
      "To the foot of Sigiriya",
      "Follow the road south and settle into a garden lodge near the rock.",
    ],
    [
      "The rock fortress",
      "Start early at the water gardens and climb past the lion paws to the palace foundations.",
    ],
    [
      "Polonnaruwa by bicycle",
      "Explore the old capital at your pace and pause by the carved stone figures at Gal Vihara.",
    ],
    airport,
  ],
  "island-retreat": [
    [
      "A courtyard stay in Galle",
      "Travel to Galle and settle into a restored townhouse. Join your host for tea in the courtyard or explore the fort on foot.",
    ],
    [
      "Along the coast to Tangalle",
      "Stop for a harbour lunch before arriving at your seaside villa for sunset.",
    ],
    [
      "A private spa morning",
      "Choose a treatment in a shaded garden and finish with herbal tea on the terrace.",
    ],
    [
      "Slow lunch by the shore",
      "Spend the morning by the pool and share a long lunch overlooking the ocean.",
    ],
    airport,
  ],
};
type Guide = {
  summary: string;
  steps: string[];
  time: string;
  tip: string;
  gallery: Photo[];
  aside: Photo;
  tour: number;
  experience: number;
};
export const guides: Guide[] = [
  {
    summary:
      "Water gardens lead to a sheer rock face. Follow the stairs past the lion paws to see the old palace foundations above the canopy.",
    steps: [
      "Walk the water gardens",
      "Climb the rock fortress",
      "Watch sunset from Pidurangala",
    ],
    time: "Early morning, before the heat builds",
    tip: "Allow time for steps and exposed sections. A garden visit works well without the climb.",
    gallery: ["rock", "home5", "sigiriya-gardens"],
    aside: "sigiriya-gardens",
    tour: 3,
    experience: 1,
  },
  {
    summary:
      "In the hills around Ella, trains slip between tea fields and the valley opens beside the paths. Stay a second morning for a quiet walk.",
    steps: [
      "See Nine Arch Bridge",
      "Walk Little Adam’s Peak",
      "Taste tea at an estate",
    ],
    time: "Clear mornings, often January to March",
    tip: "Plan a car transfer if rail seats are unavailable. Bring a layer for the evenings.",
    gallery: ["ridge", "rail", "hills"],
    aside: "tea",
    tour: 0,
    experience: 2,
  },
  {
    summary:
      "Inside Galle Fort, old warehouses, tiny courtyards and cafés share a grid of narrow streets. The sea is never more than a few turns away.",
    steps: [
      "Walk the ramparts",
      "Look for the lighthouse",
      "Browse workshops on Pedlar Street",
    ],
    time: "Late afternoon, often December to March",
    tip: "Explore the fort on foot. Arrange a pickup point outside the busy lanes.",
    gallery: ["lighthouse", "lane", "galle-gallery"],
    aside: "galle-gallery",
    tour: 1,
    experience: 1,
  },
  {
    summary:
      "Open scrub gives way to lagoons and coastal forest. Between sightings, listen for alarm calls and look for tracks in the sand.",
    steps: [
      "Join a morning drive",
      "Watch birds by the lagoons",
      "Track signs with a naturalist",
    ],
    time: "Early drives, subject to park openings",
    tip: "Access can change by season. Check the open sectors before fixing your dates.",
    gallery: ["leopard", "jeep", "yala-herd"],
    aside: "yala-herd",
    tour: 2,
    experience: 0,
  },
  {
    summary:
      "A lake curves around the centre of Kandy. Start at the water, visit the temple precinct and leave an afternoon for the gardens.",
    steps: [
      "Walk beside the lake",
      "Visit the Temple of the Tooth",
      "Explore Peradeniya gardens",
    ],
    time: "Mornings for walks around the lake",
    tip: "Carry a shoulder covering and allow time for temple entry and local traffic.",
    gallery: ["temple", "kandy-gallery"],
    aside: "kandy-gallery",
    tour: 0,
    experience: 1,
  },
  {
    summary:
      "Cool gardens and long rows of tea frame the road into town. Slow down over a pot of tea and a view across the estate.",
    steps: [
      "Tour a tea estate",
      "Stroll by Gregory Lake",
      "Find a garden bungalow",
    ],
    time: "January to March for outdoor plans",
    tip: "Pack a warm layer. Confirm tea factory opening days before travelling.",
    gallery: ["bungalow", "tea", "hills"],
    aside: "hills",
    tour: 0,
    experience: 2,
  },
  {
    summary:
      "White stupas rise above the trees in this living sacred city. A guide can connect the monasteries, tanks and old stone paths.",
    steps: [
      "Visit the sacred fig tree",
      "Walk around Ruwanwelisaya",
      "Explore monastery ruins",
    ],
    time: "Early morning or late afternoon",
    tip: "The sites are spread out. Plan short drives and dress for places of worship.",
    gallery: ["stupa", "home3", "anuradhapura-gallery"],
    aside: "anuradhapura-gallery",
    tour: 3,
    experience: 1,
  },
  {
    summary:
      "A long avenue links palace remains and stone shrines. The carved figures at Gal Vihara reward a slower look.",
    steps: [
      "Cycle between ruins",
      "Explore the Quadrangle",
      "Pause at Gal Vihara",
    ],
    time: "Early morning for cycling",
    tip: "Choose a bicycle or a car between sites and leave time for shaded breaks.",
    gallery: ["buddha", "ruins", "polonnaruwa-gallery"],
    aside: "polonnaruwa-gallery",
    tour: 3,
    experience: 1,
  },
  {
    summary:
      "The waterline moves through the year, opening grassland for elephant herds. A local guide can read the landscape before you set out.",
    steps: [
      "Follow the reservoir edge",
      "Observe elephant herds",
      "Look for waterbirds",
    ],
    time: "Late afternoon, depending on water levels",
    tip: "The best park for elephant viewing can change. Keep the afternoon flexible.",
    gallery: ["reservoir", "home2"],
    aside: "home2",
    tour: 2,
    experience: 0,
  },
  {
    summary:
      "Palm groves rise above a crescent of sand. Spend the morning on the headland and wander back for a long lunch near the water.",
    steps: [
      "Visit Coconut Tree Hill",
      "Explore the fishing harbour",
      "Watch the sunset from shore",
    ],
    time: "December to March for beach days",
    tip: "Check local conditions before water activities. The headland can be muddy after rain.",
    gallery: ["palms", "mirissa-gallery"],
    aside: "mirissa-gallery",
    tour: 1,
    experience: 3,
  },
  {
    summary:
      "Quiet coves and long sweeps of sand meet the palms around Tangalle. It is a natural place to leave a few days unplanned.",
    steps: [
      "Walk the coves",
      "Paddle a quiet lagoon",
      "Book a garden spa session",
    ],
    time: "December to March for coastal stays",
    tip: "Choose a stay close to the beach you want. Ask locally about changing sea conditions.",
    gallery: ["coast", "beach", "tangalle-gallery"],
    aside: "tangalle-gallery",
    tour: 4,
    experience: 5,
  },
];
export const chapters = [
  [
    [
      "Start with the coast",
      "If Galle and Tangalle are the heart of your trip, look first at December through March. For an east coast beach break, consider the middle of the year. These are broad patterns. A little rain can still be part of a bright day.",
    ],
    [
      "Leave space in the hills",
      "A valley can disappear into cloud over lunch and open again before tea. Give Ella two mornings if the view is important to you. Keep the later hours for a tasting or a long train ride.",
    ],
    [
      "Build a flexible route",
      "Put the places you care about most on the calendar first. Then check the drives between them. A free afternoon after a long transfer is often worth more than one extra stop.",
    ],
  ],
  [
    [
      "Choose your stretch",
      "You do not have to spend an entire day on board. Start near Nuwara Eliya at Nanu Oya and travel towards Ella. The shorter section leaves time for a morning walk and tea before you set off.",
    ],
    [
      "Plan for the platform",
      "Ask about reserved seats while your dates are still flexible. Agree where you will meet your driver in Ella and keep the details with you. Leave the evening open in case the train runs late.",
    ],
    [
      "Pack a small bag",
      "Keep water, a light layer and your camera close. If your driver is taking larger bags by road, check that you have the essentials before the car leaves the station.",
    ],
  ],
  [
    [
      "Morning on the walls",
      "Start near the lighthouse and follow the sea wall before the day becomes warm. Look inland as often as you look out to sea. The red rooflines tell you how tightly the town fits inside its walls.",
    ],
    [
      "Lunch in the lanes",
      "Turn into Pedlar Street and follow the smaller lanes towards a courtyard café. Ask what is simmering in the kitchen. A plate of rice and several small curries is a good reason to stay in the shade.",
    ],
    [
      "An evening by the sea",
      "Return to the grass along the western ramparts. As the heat lifts, families and walkers gather here. Leave enough time to find your driver outside the narrow lanes after sunset.",
    ],
  ],
];
