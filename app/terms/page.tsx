import { Policy } from "../ui/policy";
import { meta } from "@/lib/seo";
export const metadata = meta(
  "/terms",
  "Enquiry terms",
  "How we handle quotes, availability, booking confirmation and changes.",
);
export default function Page() {
  return <Policy />;
}
