import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Planner } from "../../ui/interactive";
import { stages, titles, prompts } from "@/lib/planning";
import { meta } from "@/lib/seo";
export function generateStaticParams() {
  return stages.slice(0, 6).map((step) => ({ step }));
}
type Props = { params: Promise<{ step: string }> };
async function getStep({ params }: Props) {
  const index = stages.indexOf((await params).step);
  if (index < 0 || index > 5) notFound();
  return index;
}
export async function generateMetadata(props: Props) {
  const i = await getStep(props);
  return meta(
    "/plan-my-trip/" + stages[i],
    titles[i].replace("|", " "),
    prompts[i],
    "hills",
    true,
  );
}
export default async function Page(props: Props) {
  const step = await getStep(props);
  return (
    <Suspense>
      <Planner step={step} />
    </Suspense>
  );
}
