import { Crumbs, Title, Button } from "./basics";
import { Contents } from "./contents";
const privacy = [
  [
    "Information you share",
    "The enquiry form asks for a name, email address and travel preferences. You can add a phone number if you want a call or WhatsApp reply.",
  ],
  [
    "How we use it",
    "We use these details to review your proposed route, prepare a quote and respond to your enquiry.",
  ],
  [
    "Access and retention",
    "Your trip draft stays in this browser tab until you close it or submit it. Ask our team about access to submitted enquiries and how long they are kept. Please leave out passport and payment information.",
  ],
  [
    "Your choices",
    "You can ask about viewing, correcting or deleting information associated with your enquiry. Include the reference number so we can locate your request.",
  ],
  ["Contact", "For a privacy question, get in touch using the contact form."],
];
const terms = [
  [
    "Making an enquiry",
    "Sending an enquiry or choosing a suggested route does not reserve a room, driver or rail seat. Our team checks your request before proposing a trip.",
  ],
  [
    "Quotes and availability",
    "Your proposal will describe the itinerary, room options, price basis and inclusions. Please check the dates and group size before accepting.",
  ],
  [
    "Confirmation",
    "Your booking requires separate written confirmation. This website does not process payments.",
  ],
  [
    "Changes and cancellations",
    "Ask us to check any proposed changes before you make arrangements. Applicable supplier conditions and cancellation terms will be provided with your quote.",
  ],
  [
    "Questions",
    "Contact the team with your enquiry reference if you need help understanding your proposal.",
  ],
];
export function Policy({ notice = false }: { notice?: boolean }) {
  const rows = notice ? privacy : terms;
  return (
    <div className="wrap plain">
      <Crumbs current="Policies" />
      <h1>
        <Title text={notice ? "Privacy|notice" : "Enquiry|terms"} />
      </h1>
      <p>Draft for review　 ·　 19 December 2026</p>
      <div className="policy">
        <Contents rows={rows} policy />
        <article>
          {rows.map(([title, text], i) => (
            <section key={title} id={"chapter-" + i}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
          <Button href="/contact" variant="outline">
            Contact us
          </Button>
        </article>
      </div>
    </div>
  );
}
