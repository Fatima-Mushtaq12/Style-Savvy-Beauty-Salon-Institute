"use client";

import { useState } from "react";
import { salon } from "@/data/salon-data";

/**
 * BrandLogo — shows the salon's logo image (brand.logo). If the image is missing
 * or fails to load, it gracefully falls back to the salon name in serif.
 *
 * Props:
 *  - imgClass: classes for the <img> (control height)
 *  - textClass: classes for the fallback name text
 */
export default function BrandLogo({ imgClass = "h-11 w-auto", textClass = "" }) {
  const { logo, name } = salon.brand;
  const [failed, setFailed] = useState(false);

  if (logo && !failed) {
    // Plain <img> so a dropped-in logo just works without next/image config.
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={logo}
        alt={name}
        className={imgClass}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <span className={`font-serif text-lg leading-tight tracking-wide ${textClass}`}>
      {name}
    </span>
  );
}
