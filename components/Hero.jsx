"use client";

import Image from "./ui/SmartImage";
import { motion, useReducedMotion } from "framer-motion";
import { salon } from "@/data/salon-data";
import { waLink } from "@/lib/links";
import Button from "./ui/Button";

export default function Hero() {
  const reduce = useReducedMotion();
  const { brand, contact, about } = salon;

  const heroSrc = about.heroImage || about.image;
  const banner = !!about.heroBanner; // image already contains text — minimise overlay

  const words = brand.tagline.split(" ");
  const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } } };
  const word = {
    hidden: { opacity: 0, y: reduce ? 0 : 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="home"
      className={`relative flex min-h-[100svh] overflow-hidden ${banner ? "items-end" : "items-center"}`}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={heroSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover ${reduce ? "" : "animate-kenburns"}`}
        />
        {banner ? (
          // Lighter scrim — keep the banner visible, just aid legibility top & bottom
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-noir/55 via-transparent to-noir/25" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-noir/70 via-noir/40 to-noir/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-noir/50 via-transparent to-transparent" />
          </>
        )}
      </div>

      {banner ? (
        /* Banner mode — only the booking CTAs, centred near the bottom */
        <div className="container-lux relative z-10 px-gutter pb-16 sm:pb-20">
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button href="#booking" variant="primary">
              Reserve now
            </Button>
            <Button
              href={waLink(contact.whatsapp, `Hi ${brand.name}, I'd like to ask about an appointment.`)}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              className="!text-bone !border-bone/50 hover:!border-champagne"
            >
              WhatsApp us
            </Button>
          </motion.div>
        </div>
      ) : (
        /* Standard mode — full headline */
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
      )}
    </section>
  );
}
