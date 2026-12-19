import { num } from "@/lib/journeys";
export function Contents({
  rows,
  policy = false,
}: {
  rows: string[][];
  policy?: boolean;
}) {
  return (
    <nav className="contents" aria-label="Table of contents">
      <small>{policy ? "On this page" : "In this article"}</small>
      {rows.map(([title], i) => (
        <a key={title} href={"#chapter-" + i}>
          {num(i + 1)}　{title}
        </a>
      ))}
    </nav>
  );
}
