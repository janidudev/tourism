import { notFound } from "next/navigation";
import { collections } from "@/lib/journeys";
import { guides } from "@/lib/details";
import { meta } from "@/lib/seo";
import { PlacePage } from "../../ui/detail";
const rows = collections["destinations"];
export function generateStaticParams() {
  return rows.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function indexFor({ params }: Props) {
  const { slug } = await params,
    index = rows.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  return index;
}
export async function generateMetadata(props: Props) {
  const index = await indexFor(props),
    item = rows[index];
  return meta(
    "/destinations/" + item.slug,
    item.title,
    guides[index].summary,
    item.photo,
  );
}
export default async function Page(props: Props) {
  return <PlacePage index={await indexFor(props)} />;
}
