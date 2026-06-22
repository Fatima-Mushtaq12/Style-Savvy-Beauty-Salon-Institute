# Maison Lèvre — Premium Beauty Salon Website

A luxury, editorial, mobile-first salon website built with **Next.js (App Router), React, Tailwind CSS & Framer Motion**. Designed to convert an Instagram/Facebook audience into WhatsApp inquiries and appointment requests.

> Planning & design lives in [`PRD.md`](./PRD.md) and [`DESIGN.md`](./DESIGN.md).

## ✦ Edit everything from ONE file

All content — name, contact, services, prices, gallery, videos, team, testimonials, promotions — lives in:

```
data/salon-data.js
```

Change text and image paths there; every section updates automatically. **No React knowledge required.**

## ✦ Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build && npm start
```

## ✦ Images & video (cost control)

- **Images** are stored locally in `public/images`. The project ships with elegant SVG placeholders — replace them with real photos (same filenames, or update the paths in `salon-data.js`). Regenerate placeholders any time with `node scripts/gen-placeholders.mjs`.
- **Videos are NEVER hosted here.** In `salon-data.js`, each video holds only a **local poster image** + the **original Instagram / TikTok / Facebook URL**. Clicking a video card opens the real social post in a new tab — zero video storage, and it drives traffic back to the salon's socials.

## ✦ Make it yours (checklist)

1. `data/salon-data.js` — name, tagline, **phone & WhatsApp (digits only, with country code)**, email, address, hours, social links.
2. Replace `public/images/*` with real photos; update `public/logo.svg`.
3. Paste real Instagram/TikTok/Facebook URLs into `videos[]`.
4. Update the Google Maps embed: Google Maps → Share → *Embed a map* → copy the `src` into `contact.mapEmbed`, and the share link into `contact.mapUrl`.
5. In `app/layout.jsx`, set the real domain in `metadataBase` and the JSON-LD `url`.

## ✦ Deploy to Vercel

1. Push this folder to a Git repo (GitHub/GitLab).
2. Import it at [vercel.com/new](https://vercel.com/new) — framework auto-detected as Next.js.
3. Deploy. Add your custom domain in the Vercel dashboard.

No environment variables or backend required.

## ✦ Structure

```
app/            layout (fonts, SEO, JSON-LD) + page (section order) + globals.css
components/     section components + ui/ primitives (Reveal, Button, Eyebrow…)
data/           salon-data.js  ← the only file you edit
lib/            link builders (WhatsApp / tel / mailto)
public/images/  local photos (SVG placeholders shipped)
scripts/        placeholder generator
```

## ✦ Tech & features

- Next.js App Router · React 18 · Tailwind CSS · Framer Motion
- `next/font` (Cormorant Garamond + Jost), `next/image` optimization
- SEO: Metadata API, Open Graph, **LocalBusiness/HairSalon JSON-LD**
- Accessibility: skip link, focus rings, labeled forms, `prefers-reduced-motion`
- Conversion: sticky mobile WhatsApp/Reserve bar, floating WhatsApp, prefilled booking handoff
- Animations: scroll reveals, ken-burns hero, hover frames, fade carousels — subtle & luxurious

## ✦ Admin / Management Suite (`/admin`)

A secure, premium management platform lives at **`/admin`** (separate from the public site).

- **Login:** `/admin/login`. Runs in **demo mode** out of the box — sign in with the
  pre-filled credentials, no Firebase needed. Add Firebase credentials to go live
  (see [`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md)).
- **12 modules:** Dashboard (9 KPIs + charts), Appointments (approve/reject/cancel/complete,
  search & filters), Customers (CRM with profiles & history), Services, Gallery
  (upload/reorder/featured), Videos (social links only), Testimonials, Team,
  Promotions (date-bound offers), Settings (brand/contact/hours/social), and an
  Analytics dashboard (visitors, trends, popular services, customer growth,
  conversion funnel, WhatsApp tracking).
- **Stack:** Next.js Route Handlers (`app/api/*`) = the Node backend · Firebase
  Admin SDK (Firestore + Auth + Storage) · Recharts · Framer Motion.
- **Data layer:** one repository interface (`lib/server/repo.js`) backs both a seeded
  in-memory demo store and live Firestore — every page works identically in either.
- **Schema & Power BI:** see [`SCHEMA.md`](./SCHEMA.md) for the Firestore collections
  and the analytics-friendly star-schema → BigQuery → Power BI pipeline.

### Admin architecture
```
app/admin/*                 admin pages (own layout, no public chrome, noindex)
app/api/[resource]/*        generic CRUD over Firestore/demo (auth-guarded)
app/api/{dashboard,analytics,upload,seed,auth/session}/route.js
lib/server/{repo,seed,auth,firebaseAdmin}.js   server data + auth
lib/firebase/client.js · lib/admin/{AuthProvider,api,format}.js   client
components/admin/*           Sidebar, Topbar, ui/*, charts/*
middleware.js               redirects unauthenticated /admin/* → /admin/login
```

### Going live with Firebase
Follow [`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md): create a project, enable
Auth + Firestore + Storage, copy the web + service-account keys into `.env.local`
(template in [`.env.example`](./.env.example)), add your admin user, then
**Settings → Import starter content** to seed Firestore from `data/salon-data.js`.

> Note: the public website currently reads from `data/salon-data.js`. To make admin
> edits appear on the site automatically, point the public components at the same
> Firestore collections (the data shapes already match) — a clean follow-up step.
