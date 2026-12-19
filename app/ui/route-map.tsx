"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { places } from "@/lib/journeys";
import { tourMap } from "@/lib/route-map";

export function RouteMap({ stops }: { stops: string[] }) {
  const { markers, path } = tourMap(stops);
  const map = useRef<SVGSVGElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!map.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setEntered(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(map.current);
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="sage map">
      <small>Route map　 /　 Sri Lanka</small>
      <svg
        ref={map}
        viewBox="0 0 340 563"
        role="img"
        aria-label={markers.map(({ name }) => name).join(" to ")}
        className={entered ? "routeMapEntered" : undefined}
      >
        <image href="/UI/sri-lanka-base-map.svg" width="340" height="563" />
        <polyline className="routeMapHalo" points={path} pathLength="1" />
        <polyline className="routeMapLine" points={path} pathLength="1" />
        {markers.map(({ name, point: [x, y] }, index) => (
          <g key={name} className="routeMapMarker">
            <circle cx={x} cy={y} r="11" />
            <text x={x} y={y} textAnchor="middle" dominantBaseline="central">
              {index + 1}
            </text>
          </g>
        ))}
      </svg>
      <ol className="routeMapStops">
        {markers.map(({ name }) => {
          const destination = places.find((place) => place.title === name);
          return (
            <li key={name}>
              {destination ? (
                <Link href={"/destinations/" + destination.slug}>{name}</Link>
              ) : (
                name
              )}
            </li>
          );
        })}
      </ol>
      <p>Illustrated itinerary · For orientation</p>
    </aside>
  );
}
