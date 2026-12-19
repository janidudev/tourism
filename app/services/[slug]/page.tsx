import { offers } from "@/lib/site";
import { notFound } from "next/navigation";
import { slugs } from "@/lib/catalog";
import { service } from "@/lib/store";
import { meta } from "@/lib/seo";
import { Hero, Button } from "../../ui/basics";
import { Escape } from "../../ui/escape";
export const revalidate = 900;
export const dynamicParams = false;
export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
const media = ["tea", "rail", "jeep"] as const;
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const i = slugs.indexOf(slug);
  const item = offers[i];
  if (!item) notFound();
  return meta(
    "/services/" + slug,
    item.title + " · " + item.category,
    item.description,
    media[i],
    true,
  );
}
export default async function Detail({ params }: Props) {
  const row = await service((await params).slug);
  if (!row) notFound();
  const i = slugs.indexOf(row.slug);
  return (
    <>
      <Hero
        id={media[i]}
        title={row.title.replace(" ", "|")}
        group="Services"
        category={row.category}
        sub={row.description}
      />
      <div className="actions wrap section">
        <Button href={"/contact?service=" + row.slug}>Ask for a quote</Button>
        <Button
          variant="outline"
          href={["/plan-my-trip", "/tours", "/experiences"][i]}
        >
          Explore {row.title.toLowerCase()}
        </Button>
      </div>
      <Escape />
    </>
  );
}
