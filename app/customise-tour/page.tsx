import { Suspense } from "react";
import { Planner } from "../ui/interactive";
import { meta } from "@/lib/seo";
export const metadata = meta(
  "/customise-tour",
  "Customise your tour",
  "Adjust the stops and stays on your private trip.",
  "rail",
  true,
);
export default function Page() {
  return (
    <Suspense>
      <Planner step={7} />
    </Suspense>
  );
}
