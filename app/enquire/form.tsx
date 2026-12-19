"use client";
import { useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import type { Trip } from "@/lib/planning";
import { experiences } from "@/lib/journeys";
import { offers } from "@/lib/site";
type Props = {
  demo: boolean;
  trip?: Trip;
  summary?: React.ReactNode;
  back?: () => void;
  initialEmail?: string;
  service?: string | null;
};
export default function Form({
  demo,
  trip,
  summary,
  back,
  initialEmail,
  service,
}: Props) {
  const q = useSearchParams(),
    router = useRouter();
  const [pending, busy] = useState(false),
    [errors, show] = useState<Record<string, string>>({}),
    [failure, report] = useState(""),
    [method, change] = useState("Email");
  const last = useRef({ id: "", data: "" }),
    lock = useRef(false);
  const offer = offers.find((o) => o.slug === (service || q.get("service")));
  const topic = experiences.find((e) => e.slug === q.get("experience"))?.title;
  function field(key: string) {
    return {
      name: key,
      "aria-invalid": !!errors[key],
      "aria-describedby": errors[key] ? key + "-error" : undefined,
    };
  }
  function hint(key: string) {
    return (
      errors[key] && (
        <span className="invalid" id={key + "-error"}>
          {errors[key]}
        </span>
      )
    );
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lock.current) return;
    const form = e.currentTarget,
      values = new FormData(form),
      read = (key: string) => String(values.get(key) || "").trim();
    const name = read("name"),
      email = read("email"),
      phone = read("phone").replace(/[ ().-]/g, ""),
      message = read("message"),
      privacy = values.has("privacy");
    const issues: Record<string, string> = {};
    if (name.length < 2) issues.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      issues.email =
        "Enter a complete email address, such as alex@example.com.";
    if ((phone || method !== "Email") && !/^\+[1-9]\d{6,14}$/.test(phone))
      issues.phone = "Include + and the country code, then your number.";
    if (!trip && message.length < 5)
      issues.message = "Enter at least five characters.";
    if (!privacy)
      issues.privacy = "Please read and acknowledge the privacy notice.";
    show(issues);
    report("");
    const first = Object.keys(issues)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement)?.focus();
      return;
    }
    const fields = {
      name,
      email,
      phone,
      message,
      method,
      privacy,
      topic: read("topic") || "Travel planning",
      service:
        offer?.slug ||
        (trip?.tour ? "identity" : trip ? "discovery" : "website"),
      trip,
    };
    const data = JSON.stringify(fields);
    lock.current = true;
    busy(true);
    try {
      if (data !== last.current.data)
        last.current = { id: crypto.randomUUID(), data };
      const id = last.current.id;
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, id }),
        signal: AbortSignal.timeout(10000),
      });
      if (response.status === 400)
        throw new Error(
          "Please check the email, travel period and trip details.",
        );
      if (response.status === 429)
        throw new Error("Please wait a minute before trying again.");
      if (!response.ok) throw new Error();
      const receipt = await response.json();
      if (receipt.id !== id || typeof receipt.demo !== "boolean")
        throw new Error();
      sessionStorage.setItem(
        "seren-receipt",
        JSON.stringify({ id, demo: receipt.demo, showConfirmation: true }),
      );
      if (trip) {
        sessionStorage.removeItem("seren-trip-v1");
        sessionStorage.removeItem("quick");
      }
      router.replace("/thank-you");
    } catch (err) {
      report(
        err instanceof Error && err.message.startsWith("Please")
          ? err.message
          : "Your details are still here. Check your connection and try again.",
      );
      lock.current = false;
      busy(false);
    }
  }
  const send = (
    <button
      type="submit"
      className="btn"
      disabled={pending}
      aria-busy={pending}
    >
      {pending ? "Saving…" : failure ? "Try again" : "Send enquiry"}
      <span>↗</span>
    </button>
  );
  const alert = failure && (
    <div className="alert" role="alert">
      <strong>We couldn’t confirm your enquiry.</strong>
      <div>{failure}</div>
    </div>
  );
  return (
    <form
      method="post"
      noValidate
      onSubmit={submit}
      onInput={(e) => {
        const key = (e.target as HTMLInputElement).name;
        if (errors[key]) show({ ...errors, [key]: "" });
      }}
    >
      <div className={trip ? "planGrid" : ""}>
        <fieldset disabled={pending}>
          {offer && <p>Enquiry about {offer.title}</p>}
          {!trip && (
            <label>
              How can we help?
              <select name="topic" defaultValue={topic}>
                {[
                  "General enquiry",
                  "Travel planning",
                  "Existing enquiry",
                  ...experiences.map((e) => e.title),
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
          )}
          <label>
            Full name
            <input
              {...field("name")}
              autoComplete="name"
              placeholder="Your name"
              required
              maxLength={100}
            />
            {hint("name")}
          </label>
          <label>
            Email address
            <input
              {...field("email")}
              type="email"
              autoComplete="email"
              defaultValue={initialEmail}
              placeholder="Your email"
              required
              maxLength={254}
            />
            {hint("email")}
          </label>
          {trip && (
            <label>
              Preferred contact method
              <select value={method} onChange={(e) => change(e.target.value)}>
                <option>Email</option>
                <option>Phone</option>
                <option>WhatsApp</option>
              </select>
            </label>
          )}
          <label>
            {trip ? "Phone or WhatsApp" : "WhatsApp number"}
            {method === "Email" ? " · Optional" : ""}
            <input
              {...field("phone")}
              type="tel"
              autoComplete="tel"
              placeholder="+ Country code and number"
              maxLength={32}
              required={method !== "Email"}
            />
            {hint("phone")}
          </label>
          <label>
            {trip ? "Anything else? · Optional" : "Message"}
            <textarea
              {...field("message")}
              placeholder={
                trip
                  ? "Please include airport transfers in the quote."
                  : "What would you like to know?"
              }
              required={!trip}
              maxLength={900}
            />
            {hint("message")}
          </label>
          <div className="consent">
            <label className="tick">
              <input type="checkbox" {...field("privacy")} required />I have
              read the{" "}
              <Link href="/privacy" target="_blank">
                privacy notice.
              </Link>
            </label>
            {hint("privacy")}
          </div>
          {demo ? (
            <p className="note">
              Demo only. Use fictional details. This saves an enquiry locally
              without sending it to an operator or confirming a booking.
            </p>
          ) : (
            trip && (
              <p className="note">
                Your trip is only confirmed after the operator checks
                availability and you agree on the quote.
              </p>
            )
          )}
          {!trip && (
            <>
              {alert}
              {send}
              <p className="note">
                For a tailored route, start with{" "}
                <Link href="/plan-my-trip">Plan My Trip</Link> instead.
              </p>
            </>
          )}
        </fieldset>
        {summary}
      </div>
      {trip && (
        <div className="planActions">
          {alert}
          <div className="planNav spread">
            <button type="button" disabled={pending} onClick={back}>
              ←　 Back
            </button>
            {send}
          </div>
        </div>
      )}
    </form>
  );
}
