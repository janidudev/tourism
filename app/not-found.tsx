import Link from "next/link";
import { Button, Pic } from "./ui/basics";
export default function NotFound() {
  return (
    <div className="wrap split lost">
      <div>
        <small>404　 /　 Page not found</small>
        <h1>
          Off the <em>trail</em>
        </h1>
        <p>
          We couldn’t find that page. Head back home or explore the island from
          here.
        </p>
        <div className="actions">
          <Button href="/">Back home</Button>
          <Button href="/tours" variant="outline">
            View tours
          </Button>
        </div>
        <Link href="/destinations">Explore destinations　 ↗</Link>
      </div>
      <Pic id="ridge" hero />
    </div>
  );
}
