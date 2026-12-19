import { Policy } from "../ui/policy";
import { meta } from "@/lib/seo";
export const metadata = meta(
  "/privacy",
  "Privacy notice",
  "How we use travel preferences and contact information shared with an enquiry.",
);
export default function Page() {
  return <Policy notice />;
}
