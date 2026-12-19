import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { ArrowUpRight } from "lucide-react";
import { photos, type Photo } from "@/lib/photos";
import type { ReactNode } from "react";
export function Sun({ half = false }: { half?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={half ? "0 0 50 26" : "0 0 50 50"}
      width={half ? 103 : 46}
    >
      {Array.from({ length: half ? 17 : 18 }, (_, i) => (
        <path
          key={i}
          d={half ? "M25 17V1" : "M25 18V1"}
          stroke="currentColor"
          strokeWidth={half ? 1 : 2.4}
          transform={"rotate(" + (half ? -90 + i * 11.25 : i * 20) + " 25 25)"}
        />
      ))}
    </svg>
  );
}
export function Pic({
  id,
  mobileId,
  alt,
  hero = false,
  sizes = "(max-width: 740px) 95vw, (max-width: 1440px) 46vw, 650px",
  className = "",
}: {
  id: Photo;
  mobileId?: Photo;
  alt?: string;
  hero?: boolean;
  sizes?: string;
  className?: string;
}) {
  const imageProps = {
    alt: alt ?? photos[id].alt,
    fill: true,
    sizes: hero ? "100vw" : sizes,
    loading: hero ? ("eager" as const) : ("lazy" as const),
    fetchPriority: hero ? ("high" as const) : undefined,
  };
  if (mobileId) {
    const { props: desktop } = getImageProps({
      ...imageProps,
      src: photos[id].src,
    });
    const { props: mobile } = getImageProps({
      ...imageProps,
      src: photos[mobileId].src,
    });
    return (
      <picture className={"pic " + className}>
        <source
          media="(max-width: 740px)"
          srcSet={mobile.srcSet}
          sizes={mobile.sizes}
        />
        <img {...desktop} alt={imageProps.alt} />
      </picture>
    );
  }
  return (
    <span className={"pic " + className}>
      <Image src={photos[id].src} {...imageProps} alt={imageProps.alt} />
    </span>
  );
}
export function Button({
  href,
  children,
  variant = "",
}: {
  href: string;
  children: ReactNode;
  variant?: string;
}) {
  return (
    <Link href={href} className={"btn " + variant}>
      {children}
      <ArrowUpRight size={20} />
    </Link>
  );
}
export function Title({ text }: { text: string }) {
  const [a, b] = text.split("|");
  return (
    <>
      {a}
      {b && (
        <>
          {" "}
          <em>{b}</em>
        </>
      )}
    </>
  );
}
export function Crumbs({
  group,
  url,
  current,
}: {
  group?: string;
  url?: string;
  current: string;
}) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      <Link href="/">Home</Link> /{" "}
      {group && url && (
        <>
          <Link href={url}>{group}</Link> /{" "}
        </>
      )}
      {current}
    </nav>
  );
}
export function Hero({
  id,
  mobileId,
  imageAlt,
  title,
  sub,
  category,
  group,
  action,
  kind = "",
}: {
  id: Photo;
  mobileId?: Photo;
  imageAlt?: string;
  title: string;
  sub: ReactNode;
  category: string;
  group?: string;
  action?: ReactNode;
  kind?: string;
}) {
  return (
    <section className={"banner shade " + kind}>
      <Pic id={id} mobileId={mobileId} alt={imageAlt} hero />
      <div className="wrap spread">
        <div>
          <Crumbs
            group={group}
            url={group ? "/" + group.toLowerCase() : undefined}
            current={category}
          />
          <h1>
            <Title text={title} />
          </h1>
          <div className="lead">{sub}</div>
        </div>
        {action}
      </div>
    </section>
  );
}
export function CardLink({
  item,
  base,
  tag,
  sub,
  large = false,
}: {
  item: { title: string; photo: Photo; slug: string };
  base: string;
  tag?: string;
  sub?: string;
  large?: boolean;
}) {
  return (
    <Link className="cardLink" href={"/" + base + "/" + item.slug}>
      <Pic
        id={item.photo}
        sizes={large ? undefined : "(max-width:740px) 90vw, 30vw"}
      />
      {tag && <small>{tag}</small>}
      <span className="spread">
        {item.title}
        <ArrowUpRight size={24} />
      </span>
      {sub && <p>{sub}</p>}
    </Link>
  );
}
export function Questions({
  items,
  title = "Common|questions",
}: {
  items: string[][];
  title?: string;
}) {
  return (
    <section className="questions wrap" id={"faq-" + items[0][0].split(" ")[0]}>
      <h2>
        <Title text={title} />
      </h2>
      <div>
        {items.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function Structured({
  type,
  title,
  description,
  id,
}: {
  type: string;
  title: string;
  description: string;
  id: Photo;
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": type,
          name: title,
          description,
          image: new URL(
            photos[id].src,
            process.env.SITE_URL || "http://localhost:3000",
          ).href,
        }).replaceAll("<", "\\u003c"),
      }}
    />
  );
}
