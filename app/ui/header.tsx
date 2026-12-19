"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { links } from "@/lib/navigation";
export function Header({
  children,
  menus,
}: {
  children: React.ReactNode;
  menus: { url: string; items: string[][] }[];
}) {
  const path = usePathname();
  const [mobile, toggle] = useState(false),
    [open, set] = useState("");
  function close() {
    set("");
    toggle(false);
  }
  return (
    <header
      className={path === "/" ? "homeHead" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          document
            .getElementById(open ? "trigger" + open : "mobileToggle")
            ?.focus();
          close();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <Link href="/" className="brand" onClick={close}>
        {children}
      </Link>
      <nav
        aria-label="Primary"
        id="navigation"
        className={mobile ? "show" : ""}
      >
        {links.map(([title, url]) => {
          const menu = menus.find((m) => m.url === url);
          return (
            <div
              key={url}
              className="menu"
              onMouseLeave={() => {
                if (!mobile) set("");
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) set("");
              }}
            >
              <Link
                aria-current={
                  path === url || path.startsWith(url + "/")
                    ? "page"
                    : undefined
                }
                href={url}
                onClick={close}
              >
                {title}
              </Link>
              {menu && (
                <>
                  <button
                    id={"trigger" + url}
                    aria-label={title + " menu"}
                    aria-expanded={open === url}
                    onClick={() => set(open === url ? "" : url)}
                  >
                    <ChevronDown size={14} />
                  </button>
                  {open === url && (
                    <div className="dropdown">
                      {menu.items.map(([name, to]) => (
                        <Link key={to} href={to} onClick={close}>
                          {name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
        <Link className="mobileOnly" href="/contact" onClick={close}>
          Contact
        </Link>
      </nav>
      <Link href="/plan-my-trip" className="btn navPlan" onClick={close}>
        Plan My Trip ↗
      </Link>
      <button
        id="mobileToggle"
        className="mobileOnly"
        aria-label="Toggle navigation"
        aria-controls="navigation"
        aria-expanded={mobile}
        onClick={() => toggle(!mobile)}
      >
        {mobile ? <X /> : <Menu />}
      </button>
    </header>
  );
}
