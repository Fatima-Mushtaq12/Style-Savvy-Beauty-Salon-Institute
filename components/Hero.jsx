"use client";

import Image from "./ui/SmartImage";
import { motion, useReducedMotion } from "framer-motion";
import { salon } from "@/data/salon-data";
import { waLink } from "@/lib/links";
import Button from "./ui/Button";

export default function Hero() {
  const reduce = useReducedMotion();
  const { brand, contact, about } = salon;

  // Split tagline so each word can rise in sequence
  const words = brand.tagline.split(" ");

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
  };
  const word = {
    hidden: { opacity: 0, y: reduce ? 0 : 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={about.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover ${reduce ? "" : "animate-kenburns"}`}
        />
        {/* Warm tonal scrim for legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-noir/70 via-noir/40 to-noir/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container-lux relative z-10 px-gutter pt-28">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.div variants={word}>
            <span className="inline-flex items-center gap-3">
              <span className="block h-px w-10 bg-champagne" aria-hidden="true" />
              <span className="eyebrow text-champagne">{about.eyebrow}</span>
            </span>
          </motion.div>

          <h1 className="mt-7 font-serif font-light text-bone" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 1.02 }}>
            {words.map((w, i) => (
              <motion.span key={i} variants={word} className="mr-[0.25em] inline-block">
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p variants={word} className="mt-6 max-w-md text-pretty text-bone/75">
            A luxury beauty house for hair, skin, makeup &amp; bridal artistry — where every
            treatment is a ritual, not a transaction.
          </motion.p>

          <motion.div variants={word} className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#booking" variant="primary">
              Reserve your hour
            </Button>
            <Button
              href={waLink(contact.whatsapp, `Hi ${brand.name}, I'd like to ask about an appointment.`)}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              className="!text-bone !border-bone/40 hover:!border-champagne"
            >
              WhatsApp us
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      {!reduce && (
        <motion.a
          href="#about"
          aria-label="Scroll to explore"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <span className="flex flex-col items-center gap-2">
            <span className="font-sans text-[0.65rem] uppercase tracking-[0.3em] text-bone/60">Scroll</span>
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="block h-8 w-px bg-bone/50"
            />
          </span>
        </motion.a>
      )}
    </section>
  );
}
