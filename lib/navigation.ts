export const links = [
  ["Home", "/"],
  ["Tours", "/tours"],
  ["Destinations", "/destinations"],
  ["Experiences", "/experiences"],
  ["About", "/about"],
  ["Travel Guide", "/travel-guide"],
] as const;
export const footerLinks = [
  ["Explore", ...links.slice(1, 4)],
  ["Company", links[4], ["Reviews", "/reviews"], ["Contact", "/contact"]],
  ["Plan", ["Plan My Trip", "/plan-my-trip"], links[5], ["FAQs", "/faqs"]],
] as const;
