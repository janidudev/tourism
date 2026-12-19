"use client";
import { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Pic } from "./basics";
import { num } from "@/lib/journeys";
import { photos, type Photo } from "@/lib/photos";
export function Gallery({ images }: { images: Photo[] }) {
  const [index, set] = useState(0),
    dialog = useRef<HTMLDialogElement>(null);
  const move = (by: number) =>
    set((i) => (i + by + images.length) % images.length);
  const controls = (
    <div className="photoControls">
      <span aria-live="polite">
        {num(index + 1)}　/　{num(images.length)}
      </span>
      <button aria-label="Previous photo" onClick={() => move(-1)}>
        <ArrowLeft size={21} />
      </button>
      <button aria-label="Next photo" onClick={() => move(1)}>
        <ArrowRight size={21} />
      </button>
    </div>
  );
  return (
    <section id="gallery" className="gallery wrap">
      <div className="spread">
        <small>Photo gallery</small>
        {controls}
      </div>
      <div className="galleryRow">
        {images.map((_, i) => {
          const n = (index + i) % images.length;
          return (
            <button
              key={i}
              aria-label={"Open " + photos[images[n]].alt}
              onClick={() => {
                set(n);
                dialog.current?.showModal();
              }}
            >
              <Pic id={images[n]} />
            </button>
          );
        })}
      </div>
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <div className="spread">
          {controls}
          <button
            onClick={() => dialog.current?.close()}
            aria-label="Close viewer"
          >
            <X />
          </button>
        </div>
        <Pic id={images[index]} sizes="95vw" />
        {photos[images[index]].alt}
      </dialog>
    </section>
  );
}
export function Itinerary({ days }: { days: string[][] }) {
  const indexes = days.map((_, i) => i);
  const [expanded, set] = useState([0]),
    all = expanded.length === days.length;
  return (
    <div>
      <div className="spread">
        <h2>
          Day by <em>day</em>
        </h2>
        <button onClick={() => set(all ? [] : indexes)}>
          {all ? "Collapse all　−" : "Expand all　+"}
        </button>
      </div>
      {days.map(([title, copy], i) => (
        <div key={title} className="day">
          <button
            aria-expanded={expanded.includes(i)}
            onClick={() =>
              set(
                expanded.includes(i)
                  ? expanded.filter((n) => n !== i)
                  : [...expanded, i],
              )
            }
          >
            <small>Day {num(i + 1)}</small>
            {title}
            <span>{expanded.includes(i) ? "−" : "+"}</span>
          </button>
          {expanded.includes(i) && <p>{copy}</p>}
        </div>
      ))}
    </div>
  );
}
export function Tabs({ slug }: { slug: string }) {
  const [active, set] = useState("Overview");
  return (
    <div className="tabLine">
      <nav className="wrap" aria-label="On this tour">
        {[
          "Overview",
          "Itinerary",
          "Stays & travel",
          "Inclusions",
          "Gallery",
          "FAQs",
        ].map((t, i) => (
          <a
            href={
              "#" +
              [
                "overview",
                "itinerary",
                "stays",
                "inclusions",
                "gallery",
                "questions",
              ][i]
            }
            key={t}
            aria-current={active === t ? "location" : undefined}
            onClick={() => set(t)}
          >
            {t}
          </a>
        ))}
        <a href={"/customise-tour?tour=" + slug}>Customise tour　↗</a>
      </nav>
    </div>
  );
}
