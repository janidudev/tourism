import Link from "next/link";
import localFont from "next/font/local";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/lib/site";
import { footerLinks } from "@/lib/navigation";
import { collections } from "@/lib/journeys";
import { Header } from "./ui/header";
import { Sun } from "./ui/basics";
import "./style.css";
const sans = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--sans",
});
const serif = localFont({
  src: "../node_modules/@fontsource/bodoni-moda/files/bodoni-moda-latin-600-italic.woff2",
  style: "italic",
  weight: "600",
  variable: "--serif",
  adjustFontFallback: "Times New Roman",
});
export const metadata = {
  icons: { icon: "/icon.svg" },
  metadataBase: new URL(site.origin),
  title: { default: site.title, template: "%s | Seren Isle" },
  description: site.description,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const menus = Object.entries(collections).map(([section, items]) => ({
    url: "/" + section,
    items: items.map((i) => [i.title, "/" + section + "/" + i.slug]),
  }));
  return (
    <html lang="en" className={sans.variable + " " + serif.variable}>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header menus={menus}>
          <Sun />
          Seren Isle
        </Header>
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <div className="footGrid">
              <div>
                <Link className="footLogo" href="/">
                  <Sun half />
                  <span>
                    Seren Isle<small>Sri Lanka</small>
                  </span>
                </Link>
                {site.email ? (
                  <a href={"mailto:" + site.email}>{site.email}</a>
                ) : (
                  <Link href="/contact">Contact our team ↗</Link>
                )}
                {process.env.OPERATOR_INSTAGRAM && (
                  <a href={process.env.OPERATOR_INSTAGRAM}>Instagram ↗</a>
                )}
                {process.env.OPERATOR_FACEBOOK && (
                  <a href={process.env.OPERATOR_FACEBOOK}>Facebook ↗</a>
                )}
              </div>
              {footerLinks.map(([heading, ...items]) => (
                <div key={heading}>
                  <small>{heading}</small>
                  {items.map(([name, url]) => (
                    <Link key={url} href={url}>
                      {name}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
            <div className="copyright">
              <span>© 2026 Seren Isle</span>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/photo-credits">Photo credits</Link>
              <a href="#top">Back to top ↑</a>
            </div>
          </div>
        </footer>
        {process.env.VERCEL && <SpeedInsights />}
      </body>
    </html>
  );
}
import "./catalogue.css";
import "./info.css";
import "./details.css";
import "./forms.css";
