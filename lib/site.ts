export const site = {
  name: "Seren Isle",
  title: "Private Sri Lanka Tours",
  description:
    "Explore Sri Lanka with a private driver, flexible routes and stays chosen around your interests.",
  origin: process.env.SITE_URL || "http://localhost:3000",
  email: process.env.OPERATOR_EMAIL,
  whatsapp: process.env.OPERATOR_WHATSAPP?.replace(/\D/g, ""),
};
export const offers = [
  {
    slug: "discovery",
    title: "Tailor-made holidays",
    category: "Planning",
    description:
      "Start with your dates, interests and travel style. We’ll help you choose stops and stays.",
  },
  {
    slug: "identity",
    title: "Private tours",
    category: "Journeys",
    description:
      "Choose an island route and adapt the pace with your own driver.",
  },
  {
    slug: "website",
    title: "Local experiences",
    category: "Experiences",
    description:
      "Add an estate tasting, a private safari or a walk through Galle Fort.",
  },
] as const;
