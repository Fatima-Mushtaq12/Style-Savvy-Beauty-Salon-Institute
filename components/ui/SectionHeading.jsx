"use client";

import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";

/**
 * SectionHeading — eyebrow + large editorial serif heading, with optional
 * oversized section number and intro line. Used to open most sections.
 */
export default function SectionHeading({
  eyebrow,
  number,
  title,
  intro,
  align = "left",
  light = false,
  className = "",
}) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignment} max-w-prose ${className}`}>
      {number && (
        <Reveal>
          <span className={`section-number ${light ? "text-champagne/50" : ""}`}>{number}</span>
        </Reveal>
      )}
      {eyebrow && (
        <Reveal delay={0.05} className="mt-4">
          <Eyebrow light={light}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <Reveal delay={0.12}>
        <h2
          className={`mt-5 font-serif font-light leading-[1.08] text-balance ${
            light ? "text-bone" : "text-espresso"
          }`}
          style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.9rem)" }}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.18}>
          <p className={`mt-5 text-pretty ${light ? "text-bone/70" : "text-ink"}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
