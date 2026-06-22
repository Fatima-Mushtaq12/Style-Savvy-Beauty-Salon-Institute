"use client";

import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { salon } from "@/data/salon-data";
import Eyebrow from "./ui/Eyebrow";

export default function Testimonials() {
  const { testimonials } = salon;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const go = useCallback(
    (n) => setIndex((i) => (n + testimonials.length) % testimonials.length),
    [testimonials.length]
  );

  useEffect(() => {
    if (paused || testimonials.length <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 7000);
    return () => clearInterval(t);
  }, [paused, testimonials.length]);

  const active = testimonials[index];

  return (
    <section
      id="testimonials"
      className="section bg-bg-alt"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-lux flex flex-col items-center text-center">
        <Eyebrow>In Their Words</Eyebrow>
        <span className="mt-8 h-px w-16 bg-champagne" aria-hidden="true" />

        <div className="relative mt-10 flex min-h-[220px] w-full max-w-3xl items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={active.id}
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -14 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="px-2"
            >
              <p className="font-serif font-light italic leading-snug text-balance text-espresso" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)" }}>
                “{active.quote}”
              </p>
              <footer className="mt-8">
                <p className="font-sans text-[0.72rem] uppercase tracking-[0.2em] text-espresso">{active.name}</p>
                <p className="mt-1 font-sans text-[0.68rem] uppercase tracking-[0.16em] text-muted">{active.service}</p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="mt-10 flex items-center gap-3">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-400 ease-lux ${
                i === index ? "w-7 bg-champagne" : "w-1.5 bg-clay hover:bg-gold"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
