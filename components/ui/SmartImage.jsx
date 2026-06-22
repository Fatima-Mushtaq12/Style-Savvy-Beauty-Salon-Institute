import NextImage from "next/image";

/**
 * SmartImage — drop-in for next/image.
 * Bypasses the optimizer for .svg sources (the shipped placeholders), while
 * fully optimizing real raster photos (.jpg/.png/.webp) the owner adds later.
 * Same API as next/image.
 */
export default function SmartImage({ src, unoptimized, ...props }) {
  const isSvg = typeof src === "string" && src.toLowerCase().endsWith(".svg");
  return <NextImage src={src} unoptimized={unoptimized ?? isSvg} {...props} />;
}
