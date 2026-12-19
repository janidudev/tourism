"use client";
import { useSyncExternalStore } from "react";
import { months } from "@/lib/planning";
// Static markup can outlive the build month. Insert rolling choices after hydration.
const subscribe = () => () => {};
export function MonthOptions() {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return (
    <>
      {(mounted ? months : months.slice(0, 1)).map((v) => (
        <option key={v}>{v}</option>
      ))}
    </>
  );
}
