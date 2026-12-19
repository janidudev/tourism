import { z } from "zod";
import { body, fail, limit, reply } from "@/lib/api";
import { receive, demo } from "@/lib/store";
import { slugs } from "@/lib/catalog";
import { places, tours, experiences } from "@/lib/journeys";
import {
  dateError,
  total,
  styles,
  companions,
  stays,
  budgets,
  interests,
} from "@/lib/planning";
const basic = z.object({
  id: z.uuid(),
  email: z.string().trim().max(254).email(),
  service: z.enum(slugs),
  message: z.string().trim().max(2000),
});
const place = z.enum(places.map((p) => p.title));
const trip = z
  .strictObject({
    tour: z.enum(["", ...tours.map((t) => t.slug)]),
    style: z.enum(styles),
    company: z.enum(companions),
    month: z.string().max(40),
    days: z.int().min(2).max(30),
    flex: z.boolean(),
    arrival: z.union([z.literal(""), z.iso.date()]),
    departure: z.union([z.literal(""), z.iso.date()]),
    adults: z.int().min(1).max(16),
    children: z.int().min(0).max(16),
    interests: z.array(z.enum(interests)).max(6),
    preferred: z.array(place).max(11),
    stay: z.enum(stays),
    budget: z.enum(budgets),
    requests: z.string().max(600),
    route: z
      .array(z.strictObject({ name: place, nights: z.int().min(1).max(29) }))
      .min(1)
      .max(11),
  })
  .refine(
    (p) =>
      !dateError(p) &&
      total(p.route) === p.days &&
      new Set(p.route.map((r) => r.name)).size === p.route.length,
  );
const travel = basic
  .extend({
    name: z.string().trim().min(2).max(100),
    privacy: z.literal(true),
    method: z.enum(["Email", "Phone", "WhatsApp"]),
    phone: z.string().max(32),
    topic: z.enum([
      "General enquiry",
      "Travel planning",
      "Existing enquiry",
      ...experiences.map((e) => e.title),
    ]),
    trip: trip.optional(),
    message: z.string().trim().max(900),
  })
  .strict()
  .refine(
    (p) =>
      (p.trip || p.message.length >= 5) &&
      (!p.phone ? p.method === "Email" : /^\+[1-9]\d{6,14}$/.test(p.phone)),
  );
// Continue supporting the starter's original service quote clients.
const input = z.union([
  travel,
  basic.extend({ message: z.string().trim().min(5).max(2000) }).strict(),
]);
export async function POST(r: Request) {
  try {
    if (!(await limit(r))) return fail(429);
    const parsed = input.safeParse(await body(r));
    if (!parsed.success) return fail(400);
    const { id, email, service, ...details } = parsed.data;
    const message =
      "name" in details ? JSON.stringify(details) : details.message;
    if (!(await receive({ id, email, service, message }))) return fail(409);
    return reply({ id, demo });
  } catch {
    console.error("Enquiry persistence or rate limiter failed");
    return fail(503);
  }
}
