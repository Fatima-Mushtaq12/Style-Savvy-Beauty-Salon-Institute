"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { salon } from "@/data/salon-data";
import { waLink } from "@/lib/links";

const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.12.56 4.19 1.62 6.01L4 29l8.13-1.58a12 12 0 0 0 3.9.65h.01C22.68 28.07 28 22.67 28 16.03 28 9.4 22.6 3 16.04 3zm0 21.9h-.01a9.9 9.9 0 0 1-3.95-.79l-.5-.21-4.83.94.97-4.7-.27-.5a9.86 9.86 0 0 1-1.51-5.27c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.46-4.44 9.9-9.9 9.9zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35z" />
  </svg>
);

export default function StickyCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const wa = waLink(salon.contact.whatsapp, `Hi ${salon.brand.name}, I'd love to book an appointment.`);

  return (
    <>
      {/* Floating WhatsApp button (all viewports) */}
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-6 right-5 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-espresso text-bone shadow-lift lg:flex"
      >
        <span className="absolute inset-0 rounded-full bg-gold/40 animate-pulseRing" aria-hidden="true" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>

      {/* Mobile sticky bottom bar */}
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-clay/50 bg-clay/50 lg:hidden"
          >
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-bone py-4 font-sans text-[0.75rem] uppercase tracking-button text-espresso"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href="#booking"
              className="flex items-center justify-center bg-espresso py-4 font-sans text-[0.75rem] uppercase tracking-button text-bone"
            >
              Reserve
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
