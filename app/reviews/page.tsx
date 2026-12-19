import { Crumbs, Pic, Button } from "../ui/basics";
import { Escape } from "../ui/escape";
import { meta } from "@/lib/seo";
export const metadata = meta(
  "/reviews",
  "Traveller reviews",
  "Share your experience of travelling in Sri Lanka with Seren Isle.",
  "hills",
);
export default function Page() {
  return (
    <>
      <div className="plain wrap stories">
        <Crumbs current="Reviews" />
        <h1>
          Traveller <em>reviews</em>
        </h1>
        <Pic id="hills" hero />
        <section className="two">
          <h2>
            Guest <em>stories</em>
          </h2>
          <div>
            <p>
              There are no published reviews yet. If you have travelled with us
              and would like to share your experience, please contact our team.
            </p>
            <Button href="/contact" variant="outline">
              Contact us
            </Button>
          </div>
        </section>
      </div>
      <Escape />
    </>
  );
}
