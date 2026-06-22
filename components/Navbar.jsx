"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { salon } from "@/data/salon-data";
import { waLink } from "@/lib/links";
import Button from "./ui/Button";
import BrandLogo from "./ui/BrandLogo";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid ? "bg-bone/95 backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        <div
          className={`absolute inset-x-0 bottom-0 hairline transition-opacity duration-300 ${
            solid ? "opacity-100" : "opacity-0"
          }`}
        />
        <nav className="container-lux flex items-center justify-between px-gutter py-5">
          {/* Brand */}
          <a href="#home" className="flex items-center text-espresso" aria-label={salon.brand.name}>
            <BrandLogo imgClass="h-11 w-auto sm:h-12" textClass="text-espresso" />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="link-underline font-sans text-[0.8rem] uppercase tracking-[0.14em] text-espresso/80 hover:text-espresso"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Button href="#booking" variant="primary" className="!px-6 !py-3">
              Reserve
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative z-50 flex h-10 w-10 items-center justify-center lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <div className="flex flex-col items-end gap-[6px]">
              <span
                className={`block h-px bg-espresso transition-all duration-300 ${
                  open ? "w-6 translate-y-[7px] rotate-45" : "w-6"
                }`}
              />
              <span
                className={`block h-px bg-espresso transition-all duration-300 ${
                  open ? "opacity-0" : "w-4"
                }`}
              />
              <span
                className={`block h-px bg-espresso transition-all duration-300 ${
                  open ? "w-6 -translate-y-[7px] -rotate-45" : "w-5"
                }`}
              />
            </div>
          </button>
        </nav>
      </header>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-bone lg:hidden"
          >
            <ul className="flex flex-col items-center gap-7">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-serif text-3xl font-light text-espresso"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-12 flex flex-col items-center gap-4">
              <Button href="#booking" variant="primary" onClick={() => setOpen(false)}>
                Reserve your hour
              </Button>
              <Button
                href={waLink(salon.contact.whatsapp, `Hi ${salon.brand.name}, I'd like to ask about an appointment.`)}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                onClick={() => setOpen(false)}
              >
                WhatsApp us
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
