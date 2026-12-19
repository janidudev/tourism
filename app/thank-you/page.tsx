import { Pic } from "../ui/basics";
import { meta } from "@/lib/seo";
import { Receipt } from "../ui/interactive";
import Link from "next/link";
export const metadata = meta(
  "/thank-you",
  "Enquiry status",
  "Review the reference and next steps for your enquiry.",
  "sunset",
  true,
);
export default function Page() {
  return (
    <section className="plain wrap">
      <nav className="crumb">
        <Link href="/plan-my-trip">Plan My Trip</Link>　 /　 Confirmation
      </nav>
      <div className="confirmation">
        <Receipt />
        <Pic id="sunset" hero />
      </div>
    </section>
  );
}
