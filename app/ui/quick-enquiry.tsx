"use client";
import { useRouter } from "next/navigation";
import { MonthOptions } from "./month-options";
import { range } from "@/lib/planning";
export function QuickEnquiry({ slug }: { slug: string }) {
  const router = useRouter();
  return (
    <form
      method="post"
      onSubmit={(event) => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(event.currentTarget));
        sessionStorage.setItem("quick", JSON.stringify({ ...data, slug }));
        router.push("/enquire?tour=" + slug);
      }}
    >
      <div className="two">
        <label>
          Travel month
          <select name="month">
            <MonthOptions />
          </select>
        </label>
        <label>
          Travellers
          <select name="adults" defaultValue="2">
            {range(1, 16).map((n) => (
              <option value={n} key={n}>
                {n} adult{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Email address
        <input
          type="email"
          name="email"
          placeholder="Your email"
          required
          maxLength={254}
        />
      </label>
      <div className="actions">
        <button className="btn">Continue enquiry　 ↗</button>
        <span>No payment required</span>
      </div>
    </form>
  );
}
