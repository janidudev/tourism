import { Suspense } from "react";
import { Pic, Crumbs } from "../ui/basics";
import { Chat } from "../ui/escape";
import { meta } from "@/lib/seo";
import { site } from "@/lib/site";
import { demo } from "@/lib/store";
import { Form } from "../ui/interactive";
const sub = "Ask a question or tell us about the holiday you have in mind.";
export const metadata = meta("/contact", "Get in touch", sub, "sunset");
export default function Page() {
  return (
    <section className="wrap plain reach">
      <Crumbs current="Contact" />
      <h1>
        Get in <em>touch</em>
      </h1>
      <p>{sub}</p>
      <div className="contactGrid">
        <aside>
          <Pic id="sunset" hero />
          <h3>Seren Isle　 ·　 Sri Lanka</h3>
          {site.email && <a href={"mailto:" + site.email}>{site.email}</a>}
          <p>Mon – Fri　 09:00 – 17:00　 Sri Lanka time</p>
          <Chat />
        </aside>
        <Suspense fallback={<p>Preparing form…</p>}>
          <Form demo={demo} />
        </Suspense>
      </div>
    </section>
  );
}
