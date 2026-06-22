"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { NAV } from "./nav";
import Icon from "./icons";

function NavLinks({ onNavigate }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-1 flex-col gap-1 px-3">
      {NAV.map((item) => {
        const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`group relative flex items-center gap-3 rounded-md px-3 py-2.5 font-sans text-sm transition-colors ${
              active ? "bg-bone/10 text-bone" : "text-bone/55 hover:bg-bone/5 hover:text-bone/90"
            }`}
          >
            {active && (
              <motion.span layoutId="nav-active" className="absolute left-0 top-1/2 h-5 -translate-y-1/2 w-0.5 rounded-full bg-champagne" />
            )}
            <Icon name={item.icon} className="h-[18px] w-[18px]" />
            <span className="tracking-wide">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function Brand() {
  return (
    <div className="px-6 py-6">
      <p className="font-serif text-xl font-light text-bone">Maison Lèvre</p>
      <p className="mt-0.5 font-sans text-[0.6rem] uppercase tracking-[0.22em] text-champagne/70">Management Suite</p>
    </div>
  );
}

export default function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {/* Desktop */}
      <aside className="hidden w-64 shrink-0 flex-col bg-noir lg:flex">
        <Brand />
        <NavLinks />
        <div className="px-6 py-5 font-sans text-[0.62rem] uppercase tracking-[0.16em] text-bone/30">v1.0 · Salon OS</div>
      </aside>

      {/* Mobile slide-over */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-noir/50"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-0 flex h-full w-64 flex-col bg-noir"
            >
              <Brand />
              <NavLinks onNavigate={onClose} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
