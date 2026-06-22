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

// Warm palette pairs (bg start → bg end) for tonal variety
const PALETTES = [
  ["#EFE6DA", "#D9C7B4"],
  ["#E9D9CF", "#C9A99B"],
  ["#E7DDD1", "#BBA68E"],
  ["#F1E7DE", "#CDB7A4"],
  ["#E5D3C9", "#B98A7E"],
  ["#EDE5DB", "#C2A878"],
  ["#E8DCCB", "#A8895C"],
  ["#F0E8DF", "#C9B7A6"],
];

const ESPRESSO = "#2B2320";
const CHAMPAGNE = "#C2A878";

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
  <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="${Math.round(Math.min(w, h) / 9)}" font-weight="400" fill="${ESPRESSO}" letter-spacing="1">${label}</text>
  ${sub ? `<text x="${cx}" y="${cy + 30}" text-anchor="middle" font-family="Jost, system-ui, sans-serif" font-size="13" letter-spacing="4" fill="${ESPRESSO}" fill-opacity="0.55">${sub.toUpperCase()}</text>` : ""}
  <text x="${cx}" y="${h - 28}" text-anchor="middle" font-family="Jost, system-ui, sans-serif" font-size="11" letter-spacing="3" fill="${ESPRESSO}" fill-opacity="0.4">MAISON LÈVRE</text>
</svg>`;
}

function logo() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="48" viewBox="0 0 200 48">
  <text x="0" y="34" font-family="Cormorant Garamond, Georgia, serif" font-size="30" fill="${ESPRESSO}">Maison Lèvre</text>
</svg>`;
}

const files = [
  // about / hero background
  { name: "about.svg", w: 900, h: 1125, label: "The Atelier", sub: "Maison Lèvre", idx: 5 },
  // services
  { name: "service-hair.svg", w: 800, h: 1000, label: "Hair", sub: "Atelier", idx: 0 },
  { name: "service-skin.svg", w: 800, h: 1000, label: "Skin", sub: "Ritual", idx: 1 },
  { name: "service-makeup.svg", w: 800, h: 1000, label: "Makeup", sub: "Artistry", idx: 2 },
  { name: "service-bridal.svg", w: 800, h: 1000, label: "Bridal", sub: "Couture", idx: 4 },
  { name: "service-nails.svg", w: 800, h: 1000, label: "Nails", sub: "Couture", idx: 3 },
  { name: "service-lashes.svg", w: 800, h: 1000, label: "Lash & Brow", sub: "Design", idx: 7 },
  // promo
  { name: "promo.svg", w: 1400, h: 800, label: "Bridal Season", sub: "By Appointment", idx: 6 },
  // gallery
  { name: "gallery-1.svg", w: 700, h: 1000, label: "Makeup", idx: 2 },
  { name: "gallery-2.svg", w: 700, h: 700, label: "Hair", idx: 0 },
  { name: "gallery-3.svg", w: 1200, h: 700, label: "Skin", idx: 1 },
  { name: "gallery-4.svg", w: 700, h: 700, label: "Makeup", idx: 4 },
  { name: "gallery-5.svg", w: 700, h: 1000, label: "Bridal", idx: 5 },
  { name: "gallery-6.svg", w: 700, h: 700, label: "Hair", idx: 3 },
  { name: "gallery-7.svg", w: 700, h: 700, label: "Lash", idx: 7 },
  { name: "gallery-8.svg", w: 1200, h: 700, label: "Nails", idx: 6 },
  // video posters
  { name: "video-1.svg", w: 1280, h: 720, label: "Reel", sub: "Instagram", idx: 4 },
  { name: "video-2.svg", w: 800, h: 800, label: "Colour", sub: "TikTok", idx: 0 },
  { name: "video-3.svg", w: 800, h: 800, label: "Glow Facial", sub: "Facebook", idx: 1 },
  // team
  { name: "team-1.svg", w: 600, h: 800, label: "Amelia", sub: "Founder", idx: 5 },
  { name: "team-2.svg", w: 600, h: 800, label: "Noor", sub: "Hair", idx: 0 },
  { name: "team-3.svg", w: 600, h: 800, label: "Lena", sub: "Skin", idx: 1 },
  { name: "team-4.svg", w: 600, h: 800, label: "Sofia", sub: "Lash & Brow", idx: 7 },
  // og
  { name: "og.svg", w: 1200, h: 630, label: "Maison Lèvre", sub: "Beauty, considered", idx: 6 },
];

await mkdir(imgDir, { recursive: true });
for (const f of files) {
  await writeFile(join(imgDir, f.name), svg(f));
}
await writeFile(join(root, "public", "logo.svg"), logo());

console.log(`Generated ${files.length} placeholder images + logo into /public.`);
