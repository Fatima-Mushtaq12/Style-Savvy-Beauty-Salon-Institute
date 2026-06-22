/* Generates elegant on-brand SVG placeholder images into /public/images.
 * Run once: `node scripts/gen-placeholders.mjs`
 * Replace the generated .svg files with real .jpg photos any time —
 * just keep (or update) the paths in data/salon-data.js.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const imgDir = join(root, "public", "images");

// Rose & Gold Glam gradient pairs (bg start -> bg end)
const PALETTES = [
  ["#FCEAEA", "#E6C2C8"],
  ["#F7DEDC", "#D9A6A6"],
  ["#FBE9DF", "#E0C08E"], // peach -> gold
  ["#F4E3E6", "#CDA9B4"],
  ["#F3D9DE", "#B85C7A"], // rose
  ["#FBEAD9", "#D9B463"], // gold
  ["#F0DCE0", "#9E6E84"], // mauve
  ["#FCEFEA", "#E6CDCF"],
];

const ESPRESSO = "#3A2230";
const CHAMPAGNE = "#C99A3F";
const BRAND = "STYLE SAVVY";

// Escape XML special characters so labels like "Mani & Pedi" produce valid SVG.
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function svg({ w, h, label, sub, idx = 0 }) {
  const [c1, c2] = PALETTES[idx % PALETTES.length];
  const cx = w / 2;
  const cy = h / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
    <radialGradient id="v" cx="50%" cy="38%" r="75%">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.18"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.10"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect width="${w}" height="${h}" fill="url(#v)"/>
  <rect x="14" y="14" width="${w - 28}" height="${h - 28}" fill="none" stroke="${CHAMPAGNE}" stroke-opacity="0.55" stroke-width="1"/>
  <line x1="${cx - 26}" y1="${cy - 44}" x2="${cx + 26}" y2="${cy - 44}" stroke="${CHAMPAGNE}" stroke-width="1"/>
  <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="${Math.round(Math.min(w, h) / 9)}" font-weight="400" fill="${ESPRESSO}" letter-spacing="1">${esc(label)}</text>
  ${sub ? `<text x="${cx}" y="${cy + 30}" text-anchor="middle" font-family="Jost, system-ui, sans-serif" font-size="13" letter-spacing="4" fill="${ESPRESSO}" fill-opacity="0.55">${esc(sub.toUpperCase())}</text>` : ""}
  <text x="${cx}" y="${h - 28}" text-anchor="middle" font-family="Jost, system-ui, sans-serif" font-size="11" letter-spacing="3" fill="${ESPRESSO}" fill-opacity="0.4">${esc(BRAND)}</text>
</svg>`;
}

function logo() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="48" viewBox="0 0 220 48">
  <text x="0" y="34" font-family="Cormorant Garamond, Georgia, serif" font-size="28" fill="${ESPRESSO}">Style Savvy</text>
</svg>`;
}

const files = [
  // about / hero
  { name: "about.svg", w: 900, h: 1125, label: "The Salon", sub: "Style Savvy", idx: 5 },
  // services
  { name: "service-skin.svg", w: 800, h: 1000, label: "Facials", sub: "Hydra Glow", idx: 1 },
  { name: "service-makeup.svg", w: 800, h: 1000, label: "Hair Colour", sub: "Highlights", idx: 2 },
  { name: "service-hair.svg", w: 800, h: 1000, label: "Keratin", sub: "Smooth", idx: 0 },
  { name: "service-bridal.svg", w: 800, h: 1000, label: "Hair Cutting", sub: "Deals", idx: 4 },
  { name: "service-lashes.svg", w: 800, h: 1000, label: "Bridal", sub: "Make-up", idx: 7 },
  { name: "service-nails.svg", w: 800, h: 1000, label: "Mani & Pedi", sub: "Spa", idx: 3 },
  { name: "service-brazilian.svg", w: 800, h: 1000, label: "Massage", sub: "Relax", idx: 5 },
  { name: "service-manicure.svg", w: 800, h: 1000, label: "Waxing", sub: "Threading", idx: 6 },
  { name: "service-pedicure.svg", w: 800, h: 1000, label: "Lashes", sub: "Brows", idx: 1 },
  // promo
  { name: "promo.svg", w: 1400, h: 800, label: "Colour Deals", sub: "Free Haircut", idx: 6 },
  // gallery
  { name: "gallery-1.svg", w: 800, h: 800, label: "Facial", idx: 1 },
  { name: "gallery-2.svg", w: 800, h: 800, label: "Hair Colour", idx: 2 },
  { name: "gallery-3.svg", w: 800, h: 800, label: "Bridal", idx: 4 },
  { name: "gallery-4.svg", w: 800, h: 800, label: "Keratin", idx: 0 },
  { name: "gallery-5.svg", w: 800, h: 800, label: "Mani-Pedi", idx: 3 },
  { name: "gallery-6.svg", w: 800, h: 800, label: "Lashes", idx: 7 },
  { name: "gallery-7.svg", w: 800, h: 800, label: "Massage", idx: 5 },
  { name: "gallery-8.svg", w: 800, h: 800, label: "Make-up", idx: 6 },
  // video posters (Facebook reels)
  { name: "video-1.svg", w: 800, h: 800, label: "Reel", sub: "Facebook", idx: 4 },
  { name: "video-2.svg", w: 800, h: 800, label: "Salon", sub: "Reel", idx: 2 },
  { name: "video-3.svg", w: 800, h: 800, label: "Behind", sub: "The Chair", idx: 3 },
  { name: "video-4.svg", w: 800, h: 800, label: "Glow", sub: "Facial", idx: 1 },
  // team
  { name: "team-1.svg", w: 600, h: 800, label: "Sumbal", sub: "Founder", idx: 5 },
  { name: "team-2.svg", w: 600, h: 800, label: "Stylist", sub: "Hair", idx: 0 },
  { name: "team-3.svg", w: 600, h: 800, label: "Therapist", sub: "Skin", idx: 1 },
  // og
  { name: "og.svg", w: 1200, h: 630, label: "Style Savvy", sub: "Beauty, brought to life", idx: 6 },
];

await mkdir(imgDir, { recursive: true });
for (const f of files) {
  await writeFile(join(imgDir, f.name), svg(f));
}
await writeFile(join(root, "public", "logo.svg"), logo());

console.log(`Generated ${files.length} placeholder images + logo into /public.`);
