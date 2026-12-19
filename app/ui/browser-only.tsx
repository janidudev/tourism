"use client";
import { useSyncExternalStore } from "react";
const listen = () => () => {};
export function BrowserOnly({ children }: { children: React.ReactNode }) {
  const ready = useSyncExternalStore(
    listen,
    () => true,
    () => false,
  );
  return ready ? (
    children
  ) : (
    <div className="wrap section" role="status">
      Preparing your trip…
    </div>
  );
}
