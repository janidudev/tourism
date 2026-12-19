import Link from "next/link";
import type { Tour } from "@/lib/journeys";
import { Button, Pic } from "./basics";
export function Feature({
  item,
  tag,
  base = "tours",
}: {
  item: { title: string; photo: Tour["photo"]; summary: string; slug: string };
  tag: string;
  base?: string;
}) {
  const to = "/" + base + "/" + item.slug;
  return (
    <div className="split featureRow">
      <Link href={to}>
        <Pic id={item.photo} />
      </Link>
      <div>
        <small>{tag}</small>
        <h2>{item.title}</h2>
        <p>{item.summary}</p>
        <Button href={to} variant="outline">
          {base === "tours" ? "View tour" : "View experience"}
        </Button>
      </div>
    </div>
  );
}
