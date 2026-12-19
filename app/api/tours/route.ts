import { tours } from "@/lib/journeys";
export const dynamic = "force-static";
export function GET() {
  return Response.json(tours);
}
