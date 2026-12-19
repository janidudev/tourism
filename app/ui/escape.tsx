import { site } from "@/lib/site";
import { Button, Pic } from "./basics";
export function Chat({ home = false }: { home?: boolean }) {
  return site.whatsapp ? (
    <a
      className="btn outline"
      href={
        "https://wa.me/" +
        site.whatsapp +
        "?text=I%20would%20like%20to%20plan%20a%20private%20Sri%20Lanka%20tour."
      }
    >
      WhatsApp ↗
    </a>
  ) : (
    <Button variant="outline" href="/plan-my-trip">
      {home ? "Plan My Trip" : "Start planning"}
    </Button>
  );
}
export function Escape({ home = false }: { home?: boolean }) {
  return (
    <section className={"escape shade " + (home ? "sunset" : "")}>
      <Pic id={home ? "sunset" : "beach"} sizes="100vw" />
      <div className="wrap spread">
        <div>
          <h2>
            Let’s plan <em>your escape</em>
          </h2>
          {!home && <div>Share your ideas with our Sri Lanka team.</div>}
        </div>
        <div className="actions">
          <Button href="/contact" variant="white">
            Send an enquiry
          </Button>
          <Chat home={home} />
        </div>
      </div>
    </section>
  );
}
