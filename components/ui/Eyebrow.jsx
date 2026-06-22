"use client";

/**
 * Eyebrow — tracked-uppercase label, the brand's signature section opener.
 * Optionally renders a leading champagne hairline tick.
 */
export default function Eyebrow({ children, className = "", tick = true, light = false }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {tick && (
        <span
          className={`block h-px w-8 ${light ? "bg-champagne/70" : "bg-champagne"}`}
          aria-hidden="true"
        />
      )}
      <span className={`eyebrow ${light ? "text-champagne" : "text-gold"}`}>{children}</span>
    </span>
  );
}
