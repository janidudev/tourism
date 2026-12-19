export const homeFAQ = [
  [
    "Does an enquiry confirm my booking?",
    "We check availability and send a quote before you confirm.",
  ],
  [
    "Can I change the itinerary?",
    "Yes. Choose Customise tour to add a stop, change the number of nights or share a request.",
  ],
  [
    "How will we get around?",
    "A private driver connects your stays. Some routes also include a train or a safari jeep.",
  ],
  [
    "Can you arrange accommodation?",
    "Choose a stay preference in the planner. We’ll suggest options with your quote.",
  ],
];
export const tourFAQ = [
  [
    "Can I change the route?",
    "Yes. Tell us which places you would like to add or skip. We will check the route before sending your quote.",
  ],
  [
    "How is the price calculated?",
    "Dates, group size, the rooms you choose and activities all affect the price. Ask for an itemised quote.",
  ],
  [
    "When is my booking confirmed?",
    "After you agree to the quote and receive separate written confirmation.",
  ],
];
export const guideFAQ = [
  [
    "How much time should I allow?",
    "A week works well for two or three stops. For a mix of hills, wildlife and coast, consider ten days or more.",
  ],
  [
    "Can I combine rail and private transfers?",
    "Yes. A driver can meet you at the station so you can travel light on the train.",
  ],
  [
    "Where should I start a first visit?",
    "Start with a place you want to spend two nights. Build shorter stops around it.",
  ],
];
export const aboutFAQ = [
  [
    "Who plans my route?",
    "A travel designer reviews your ideas with local drivers and guides before proposing the itinerary.",
  ],
  [
    "Can we travel as a private family group?",
    "Yes. Include children in your traveller count and let us know how much time you want for breaks.",
  ],
  [
    "How do you choose accommodation?",
    "We match your stay preference with the location, route and availability for your dates.",
  ],
];
export const faqGroups = {
  Planning: [
    [
      "Can I design a trip from scratch?",
      "Yes. Start with Plan My Trip, choose your interests and dates, then review the suggested route.",
    ],
    [
      "Do I need exact dates?",
      "An approximate month is enough. Mark your dates as flexible if you can move them.",
    ],
    ["Can we travel with children?", aboutFAQ[1][1]],
  ],
  Travel: [
    [
      "Will we have a private driver?",
      "Private road transfers are part of the proposed tours. Your quote will specify each transfer and any rail segments.",
    ],
    [
      "Can you arrange train tickets?",
      "We can check rail seats once you know your dates. Your quote will say which tickets are included.",
    ],
    [
      "Can I request a different hotel?",
      "Yes. Tell us the name or the kind of room you have in mind before accepting a quote.",
    ],
  ],
  Enquiries: [
    tourFAQ[2],
    [
      "What does the quoted price include?",
      "The proposal will list accommodation, transfers and activities alongside any exclusions.",
    ],
    [
      "How do I update my enquiry?",
      "Use the contact form and include your reference so the team can find the right request.",
    ],
  ],
};
