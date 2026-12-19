import credits from "@/lib/photo-credits.json";
import { meta } from "@/lib/seo";

export const metadata = meta(
  "/photo-credits",
  "Photography credits",
  "Photographers, sources and licences for the Sri Lanka imagery used by Seren Isle Tours.",
);

export default function PhotoCreditsPage() {
  return (
    <div className="wrap section">
      <h1>
        Photography <em>credits</em>
      </h1>
      <p className="lead">
        These photographs were resized and converted to WebP. The website may
        crop them for display. Each photograph retains the terms of its linked
        licence.
      </p>
      <ul className="section">
        {credits.map((photo) => (
          <li key={photo.src}>
            <a href={photo.source}>
              <u>{photo.title}</u>
            </a>
            {" by "}
            {photo.creator}
            {" · "}
            {photo.platform}
            {" · "}
            <a href={photo.licenseUrl}>
              <u>{photo.license}</u>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
