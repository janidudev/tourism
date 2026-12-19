import { site } from "./site";
import { photos, type Photo } from "./photos";
export function meta(
  url: string,
  title: string,
  description: string,
  photo: Photo = "panorama",
  hidden = false,
) {
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      images: [{ url: photos[photo].src, alt: photos[photo].alt }],
    },
    ...(hidden ? { robots: { index: false, follow: false } } : {}),
  };
}
