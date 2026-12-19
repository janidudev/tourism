import { Suspense } from "react";
import { Planner } from "../ui/interactive";
import { demo } from "@/lib/store";
import { meta } from "@/lib/seo";
export const metadata = meta(
  "/enquire",
  "Booking enquiry",
  "Request a personal quote and check availability for your chosen trip.",
  "rail",
  true,
);
export default function Page() {
  return (
    <Suspense>
      <Planner step={6} demo={demo} />
    </Suspense>
  );
}
