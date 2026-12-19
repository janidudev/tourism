import { notFound } from "next/navigation";
import { collections } from "@/lib/journeys";

import { meta } from "@/lib/seo";
import { ExperiencePage } from "../../ui/detail";
const rows = collections["experiences"];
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
    "/experiences/" + item.slug,
    item.title,
    item.summary,
    item.photo,
  );
}
export default async function Page(props: Props) {
  return <ExperiencePage index={await indexFor(props)} />;
}
