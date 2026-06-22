"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { salon } from "@/data/salon-data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Gallery() {
  const { gallery } = salon;
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(gallery.map((g) => g.category).filter(Boolean)))],
    [gallery]
  );
  const showTabs = categories.length > 2; // only show filter when there's real variety

  const filtered = useMemo(
    () => (active === "All" ? gallery : gallery.filter((g) => g.category === active)),
    [active, gallery]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i + 1) % filtered.length);
      if (e.key === "ArrowLeft") setLightbox((i) => (i - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, filtered.length]);

  return (
    <section id="gallery" className="section bg-bg-alt">
      <div className="container-lux">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading number="03" eyebrow="The Work" title="A portfolio of quiet transformations." />

          {showTabs && (
            <Reveal delay={0.1}>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setActive(c)}
                    className={`relative pb-1 font-sans text-[0.72rem] uppercase tracking-[0.16em] transition-colors ${
                      active === c ? "text-espresso" : "text-muted hover:text-espresso"
                    }`}
                  >
                    {c}
                    {active === c && (
                      <motion.span layoutId="gallery-tab" className="absolute inset-x-0 -bottom-0.5 h-px bg-champagne" />
                    )}
                  </button>
                ))}
              </div>
            </Reveal>
          )}
        </div>

        {/* Masonry — each photo at its natural shape, never cropped */}
        <div className="mt-12 gap-4 [column-fill:_balance] sm:columns-2 lg:columns-3">
          {filtered.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 0.06} className="mb-4 block break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative block w-full overflow-hidden rounded-sharp bg-bone"
                aria-label={`View ${item.alt}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="block h-auto w-full transition-transform duration-700 ease-lux group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute inset-2 border border-champagne/0 transition-all duration-500 group-hover:inset-3 group-hover:border-champagne/70" />
                <span className="absolute inset-0 bg-gradient-to-t from-noir/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && filtered[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-noir/92 p-4"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close"
              className="absolute right-5 top-5 font-sans text-[0.75rem] uppercase tracking-[0.2em] text-bone/70 hover:text-bone"
            >
              Close ✕
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i - 1 + filtered.length) % filtered.length); }}
              aria-label="Previous"
              className="absolute left-4 top-1/2 -translate-y-1/2 px-3 text-3xl font-light text-bone/60 hover:text-bone sm:left-8"
            >
              ‹
            </button>

            <motion.figure
              key={filtered[lightbox].id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[86vh] max-w-3xl flex-col items-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={filtered[lightbox].src}
                alt={filtered[lightbox].alt}
                className="max-h-[80vh] w-auto max-w-full object-contain"
              />
              <figcaption className="mt-4 text-center font-sans text-[0.72rem] uppercase tracking-[0.18em] text-bone/70">
                {filtered[lightbox].alt}
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i + 1) % filtered.length); }}
              aria-label="Next"
              className="absolute right-4 top-1/2 -translate-y-1/2 px-3 text-3xl font-light text-bone/60 hover:text-bone sm:right-8"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
