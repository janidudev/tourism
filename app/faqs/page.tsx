import { Crumbs, Questions } from "../ui/basics";
import { Escape } from "../ui/escape";
import { faqGroups } from "@/lib/faq";
import { meta } from "@/lib/seo";
export const metadata = meta(
  "/faqs",
  "Frequently asked questions",
  "Answers to common questions about planning, transport and private tour enquiries.",
);
export default function Page() {
  return (
    <>
      <div className="plain wrap">
        <Crumbs current="FAQs" />
        <h1>
          Frequently asked <em>questions</em>
        </h1>
      </div>
      <div className="faqList">
        {Object.entries(faqGroups).map(([title, items]) => (
          <Questions title={title} items={items} key={title} />
        ))}
      </div>
      <Escape />
    </>
  );
}
