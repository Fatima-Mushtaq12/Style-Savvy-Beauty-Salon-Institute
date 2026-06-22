"use client";

import Image from "./ui/SmartImage";
import { salon } from "@/data/salon-data";
import Reveal from "./ui/Reveal";
import Eyebrow from "./ui/Eyebrow";

export default function About() {
  const { about, brand } = salon;

  return (
    <section id="about" className="section bg-bone">
      <div className="container-lux grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Image — bleeds and overlaps */}
        <Reveal y={36} className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sharp">
            <Image
              src={about.image}
              alt="Inside the Maison Lèvre atelier"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          {/* Floating stat card */}
          <Reveal
            delay={0.2}
            className="absolute -bottom-8 left-6 hidden bg-card px-8 py-6 shadow-soft sm:block lg:-right-10 lg:left-auto"
          >
            <p className="font-serif text-4xl font-light text-espresso">{about.stats[0]?.value}</p>
            <p className="mt-1 font-sans text-[0.7rem] uppercase tracking-[0.18em] text-muted">
              {about.stats[0]?.label}
            </p>
          </Reveal>
        </Reveal>

        {/* Text */}
        <div className="lg:col-span-6 lg:pl-8">
          <Reveal>
            <span className="section-number">01</span>
          </Reveal>
          <Reveal delay={0.05} className="mt-4">
            <Eyebrow>{about.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 max-w-xl font-serif font-light leading-[1.12] text-balance text-espresso" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.9rem)" }}>
              {about.heading}
            </h2>
          </Reveal>

          <div className="mt-7 max-w-prose space-y-5">
            {about.body.map((p, i) => (
              <Reveal key={i} delay={0.15 + i * 0.08}>
                <p className="text-pretty text-ink">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.35}>
            <p className="mt-8 font-serif text-lg italic text-espresso/80">— {brand.signature}</p>
          </Reveal>

          {/* Stat row */}
          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap gap-10 border-t border-clay/50 pt-8">
              {about.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-serif text-3xl font-light text-espresso">{s.value}</p>
                  <p className="mt-1 font-sans text-[0.7rem] uppercase tracking-[0.18em] text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
