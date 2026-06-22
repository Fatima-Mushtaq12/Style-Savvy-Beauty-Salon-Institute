"use client";

import { usePathname } from "next/navigation";
import { NAV } from "./nav";
import Icon from "./icons";
import { useAuth } from "@/lib/admin/AuthProvider";
import { initials } from "@/lib/admin/format";

export default function Topbar({ onMenu }) {
  const pathname = usePathname();
  const { user, demo, signOut } = useAuth();
  const current = [...NAV].reverse().find((n) => (n.href === "/admin" ? pathname === "/admin" : pathname.startsWith(n.href)));

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-clay/50 bg-bone/90 px-4 py-3.5 backdrop-blur-sm md:px-7">
      <div className="flex items-center gap-3">
        <button onClick={onMenu} aria-label="Open menu" className="rounded-md p-1.5 text-espresso lg:hidden">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        </button>
        <div>
          <h1 className="font-serif text-xl font-light leading-tight text-espresso">{current?.label || "Dashboard"}</h1>
          <p className="hidden font-sans text-[0.66rem] uppercase tracking-[0.16em] text-muted sm:block">
            {new Date().toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" })}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {demo && (
          <span className="hidden rounded-full border border-champagne/50 bg-champagne/10 px-3 py-1 font-sans text-[0.62rem] uppercase tracking-[0.14em] text-gold sm:inline-flex">
            Demo mode
          </span>
        )}
        <button aria-label="Notifications" className="relative rounded-md p-2 text-muted hover:text-espresso">
          <Icon name="bell" className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-rose" />
        </button>
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso font-sans text-xs font-medium text-bone">
            {initials(user?.email?.split("@")[0] || "Admin")}
          </span>
          <button onClick={signOut} aria-label="Sign out" className="rounded-md p-2 text-muted hover:text-rose" title="Sign out">
            <Icon name="logout" className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
