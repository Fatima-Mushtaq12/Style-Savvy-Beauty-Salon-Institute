# Maison Lèvre — Product Requirements & Architecture
### Phases 1–5 planning + Outputs 1–8 (the full design system lives in `DESIGN.md`)

> Premium beauty salon website. Stack: Next.js (App Router) · React · Tailwind CSS · Framer Motion · Vercel.
> Single source of content truth: **`data/salon-data.js`** — every section reads from it.

---

## PHASE 1 — PRODUCT REQUIREMENTS DOCUMENT (PRD)

### 1.1 Business Goals
1. Convert the salon's existing social audience (Facebook/Instagram) into booked appointments.
2. Establish a **premium brand perception** that justifies higher pricing.
3. Own a Google-visible home base the salon controls (not rented social real estate).
4. Reduce no-shows and phone tag by funneling inquiries to **WhatsApp** and a structured booking request.
5. Build a durable portfolio that compounds trust over time.

### 1.2 User Personas
- **"The Curated Woman" (28–45, primary):** affluent, aesthetic-driven, mobile-first, books on trust not price. Wants to *see the work* and *feel the vibe*.
- **"The Bride" (25–38, secondary):** high emotional stakes, researches deeply, watches video, reads every testimonial.
- **"The Gifter" (any):** buying experiences/gift cards, needs trust signals + easy contact fast.
- **"The Local Discoverer":** found via Google Maps/search, wants hours, location, price range, and a reason to choose this salon.

### 1.3 Customer Journey
`Awareness (IG/FB/Google) → Landing (Hero) → Trust (About, Team) → Desire (Services, Gallery, Video) → Reassurance (Testimonials, Promotions) → Action (WhatsApp / Booking request) → Visit → Advocacy (re-share)`

Key insight: she arrives **warm from social** — the site's job is to *confirm the premium feeling* and remove friction to contact.

### 1.4 Website Objectives
- Communicate "premium & different" within 3 seconds.
- Make WhatsApp/booking reachable from anywhere (sticky CTA + multiple entry points).
- Showcase portfolio beautifully on mobile.
- Be fully editable by a non-technical owner via one file.
- Load fast, rank locally, look agency-made.

### 1.5 Conversion Goals (primary → secondary)
1. **WhatsApp inquiry** (lowest friction, owner's preferred channel) — pre-filled message.
2. **Appointment request** (structured form → WhatsApp/email handoff).
3. **Phone call** (tap-to-call on mobile).
4. Social follow / gallery engagement (assisted conversions).
- *Target North-Star metric:* contact-rate (WhatsApp clicks + form submits) / unique visitors.

### 1.6 Competitive Advantages
- Editorial, fashion-grade aesthetic vs. local template salons.
- Video portfolio linking straight to real IG/TikTok proof (authenticity + zero hosting cost).
- WhatsApp-first contact (matches how the market actually books).
- Owner-editable content → always fresh → better SEO + trust.

### 1.7 SEO Requirements
- Semantic HTML, one `<h1>`, logical heading order, descriptive `alt` text.
- Per-page `metadata` (title, description, Open Graph, Twitter card) via Next.js Metadata API.
- **LocalBusiness / HairSalon JSON-LD** structured data (name, address, geo, hours, priceRange, sameAs socials).
- Fast Core Web Vitals (LCP < 2.5s): `next/image`, `next/font`, lazy media.
- Clean URLs, `sitemap.xml` + `robots.txt`, canonical tags.
- Local keywords woven into About/Services copy; Google Business Profile linked & embedded map.

### 1.8 Mobile Experience Requirements
- **Mobile-first.** Thumb-zone CTAs, full-width buttons, ≥48px tap targets.
- Sticky bottom WhatsApp/Reserve bar after hero.
- Tap-to-call, tap-to-WhatsApp, tap-to-map deep links.
- Swipeable gallery & team carousels; compressed section padding (72–96px).
- Fluid type via `clamp()`; no horizontal scroll; layout-shift-free images.

### 1.9 Accessibility Requirements (WCAG 2.1 AA)
- Contrast ≥ 4.5:1 body / 3:1 large; espresso-on-bone ≈ 11:1.
- Visible focus rings (2px gold), full keyboard nav, skip-to-content, focus-trapped overlays.
- `prefers-reduced-motion` disables scroll reveals & ken-burns.
- Labeled forms, `aria-live` errors, color-independent status.
- Alt text on all imagery; captioned/linked video; semantic landmarks.

### 1.10 Future Scalability Considerations
- `salon-data.js` can later be swapped for a headless CMS (Sanity/Contentful) behind the same data shape.
- Booking form can graduate from WhatsApp handoff → real scheduler (Calendly/Cal.com/custom + the **Admin Panel** designed in `DESIGN.md` Phase 7).
- Multi-location ready (data shape supports arrays).
- i18n-ready structure; analytics hooks (GA4 / Meta Pixel) drop-in.
- Componentized sections → add/remove/reorder without rewrites.

---

## OUTPUT 2 — INFORMATION ARCHITECTURE

Single-page experience with anchor navigation (best for storytelling + mobile + conversion), future-ready for sub-routes.

```
/  (Home — one scrolling narrative)
├── #home          Hero
├── #about         About / philosophy
├── #services      Signature services + prices
├── #promotions    Featured promotion banner
├── #gallery       Portfolio grid (filterable)
├── #portfolio     Video portfolio (links to IG/FB/TikTok)
├── #team          Meet the artists
├── #testimonials  Social proof
├── #booking       Appointment request → WhatsApp/email
└── #contact       Address, hours, map, socials
Footer (global)    nav · hours · socials · newsletter · WhatsApp

Persistent: top Navbar (anchor links + Reserve), mobile menu overlay,
            sticky bottom WhatsApp/Reserve bar, floating WhatsApp button.

Future routes: /services/[slug], /gallery, /blog, /admin
```

## OUTPUT 3 — USER FLOW (conversion-optimized)

```
        ┌──────────── IG / FB / Google Business ────────────┐
        ▼                                                    │
   ┌─────────┐  scroll   ┌──────────┐  "see the work"  ┌─────────┐
   │  HERO   │ ────────▶ │ SERVICES │ ───────────────▶ │ GALLERY │
   │ 2 CTAs  │           │ + prices │                  │ + video │
   └────┬────┘           └────┬─────┘                  └────┬────┘
        │ Reserve / WhatsApp   │ "Reserve this"             │ trust
        ▼                      ▼                            ▼
   ┌──────────────────────────────────────────────────────────┐
   │                    TESTIMONIALS (reassurance)             │
   └───────────────────────────┬──────────────────────────────┘
                                ▼
                        ┌───────────────┐   prefilled    ┌──────────┐
                        │   BOOKING     │ ─────────────▶ │ WhatsApp │
                        │ request form  │   message      │  / Email │
                        └───────┬───────┘                └──────────┘
                                ▼
                          ┌───────────┐
                          │  CONTACT  │  tap-to-call · map · socials
                          └───────────┘

Escape hatches to convert at ANY point:
• Sticky bottom bar (WhatsApp + Reserve)   • Floating WhatsApp button
• Navbar "Reserve"                         • Service card "Reserve" links
```

### CTA Strategy
| Tier | CTA | Placement | Action |
|---|---|---|---|
| Primary | **Reserve your hour** | Hero, Navbar, sticky bar, Booking | scrolls to / submits Booking |
| Primary | **WhatsApp us** | Hero secondary, sticky bar, floating btn, Contact | `wa.me` deep link w/ prefilled text |
| Secondary | **Reserve this ritual** | each Service card | Booking w/ service preselected |
| Secondary | **Enquire** | Promotion banner | WhatsApp w/ promo context |
| Tertiary | Call / Directions / Follow | Contact, Footer | `tel:` / Maps / social |

Rule: never more than **one primary visual weight** per viewport; WhatsApp is always reachable.

---

## PHASE 3 — VISUAL DESIGN SYSTEM (implementation reference)

Full system in **`DESIGN.md`**. Canonical tokens (implemented in `tailwind.config.js` + `globals.css`):

**Color:** bone `#F4EFE9` · oat `#E7DDD1` · clay `#C9B7A6` · blush `#E9D4CC` · espresso `#2B2320` · noir `#1A1512` · champagne `#C2A878` · gold `#A8895C` · rose `#B98A7E`. *No pure black/white.*
**Type:** Display serif **Cormorant Garamond** (light, large) · UI sans **Jost** (tracked-uppercase eyebrows & buttons).
**Spacing:** 8px base; section padding 96–200px desktop / 72–96px mobile (whitespace = the luxury).
**Buttons:** sharp 2px radius, uppercase tracked, champagne wipe-on-hover, no shadows/gradients.
**Cards:** bg `#FBF8F4`, 1px clay hairline, image zoom 1.04 + champagne underline on hover, lift 4px.
**Layout rules:** max-width 1280px, 7vw gutters, asymmetric editorial grids, oversized section numbers, 1px champagne hairline as signature divider.
**Motion:** expo-out `cubic-bezier(.22,1,.36,1)`, 300–700ms, scroll reveals, ken-burns hero — subtle, never flashy; respects reduced-motion.

---

## PHASE 4 / OUTPUT 5 — TECHNICAL ARCHITECTURE

```
┌─────────────────────────────────────────────────────────────┐
│  Vercel (hosting, CDN, image optimization, edge)             │
├─────────────────────────────────────────────────────────────┤
│  Next.js App Router (React 18)                               │
│  app/layout.jsx  → fonts, metadata, JSON-LD, global chrome   │
│  app/page.jsx    → composes section components in order      │
│  components/*    → presentational; "use client" where motion │
│  components/ui/* → Reveal, Button, Eyebrow, SectionHeading…  │
├─────────────────────────────────────────────────────────────┤
│  DATA LAYER (single file)                                    │
│  data/salon-data.js  → exported object; ALL content          │
├─────────────────────────────────────────────────────────────┤
│  STYLING            ANIMATION                                 │
│  Tailwind (tokens)  Framer Motion (reveals, hovers, carousel)│
├─────────────────────────────────────────────────────────────┤
│  MEDIA STRATEGY                                              │
│  Images → local /public/images (next/image optimized)        │
│  Videos → NEVER local. Data holds IG/FB/TikTok URLs only.    │
│           Video cards = local poster image + play overlay;   │
│           click opens original social post in a new tab.     │
└─────────────────────────────────────────────────────────────┘
```
- **Why single-page + App Router:** best storytelling & mobile conversion now; sub-routes & CMS later without re-architecting.
- **Video cost control:** zero video bytes hosted — posters are light local images; engagement is redirected to the salon's real social posts (also boosts their socials).
- **No backend required** to ship; booking form hands off to WhatsApp/`mailto`. Backend/Admin is a clean future add (designed in `DESIGN.md`).

## OUTPUT 6 — FOLDER STRUCTURE

```
Salon_1/
├── package.json
├── next.config.mjs
├── tailwind.config.js
├── postcss.config.mjs
├── jsconfig.json
├── .gitignore
├── README.md
├── DESIGN.md                 ← full design system (Phase 1-8)
├── PRD.md                    ← this document
├── data/
│   └── salon-data.js         ← ★ the only file the owner edits
├── app/
│   ├── layout.jsx            ← fonts, <head> metadata, JSON-LD, Navbar/Footer/sticky
│   ├── page.jsx              ← section composition (the page order)
│   └── globals.css           ← Tailwind layers + CSS variables + base type
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Promotions.jsx
│   ├── Gallery.jsx
│   ├── VideoPortfolio.jsx
│   ├── Team.jsx
│   ├── Testimonials.jsx
│   ├── Booking.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── StickyCTA.jsx         ← mobile sticky WhatsApp/Reserve + floating btn
│   └── ui/
│       ├── Reveal.jsx        ← Framer Motion scroll-reveal wrapper
│       ├── Eyebrow.jsx       ← tracked-uppercase label
│       ├── SectionHeading.jsx
│       └── Button.jsx        ← link/button with champagne wipe
└── public/
    ├── images/               ← local salon photos (SVG placeholders shipped)
    └── logo.svg
```

## OUTPUT 7 — `salon-data.js` SCHEMA

```
export const salon = {
  brand:    { name, tagline, logo, signature },
  contact:  { phone, whatsapp, email, address, mapUrl, mapEmbed },
  hours:    [ { day, time } ],
  social:   { instagram, facebook, tiktok, google },
  about:    { eyebrow, heading, body[], image, stats[ {value,label} ] },
  services: [ { id, name, descriptor, price, duration, image, category } ],
  promotion:{ eyebrow, title, body, image, ctaLabel },          // featured banner
  gallery:  [ { id, src, alt, category, size } ],               // size: 'tall'|'wide'|'std'
  videos:   [ { id, title, platform, url, poster } ],           // url = IG/FB/TikTok ONLY
  team:     [ { id, name, role, specialty, bio, image } ],
  testimonials: [ { id, quote, name, service } ],
  booking:  { eyebrow, heading, body, services[], note },       // services = select options
  seo:      { title, description, keywords[], ogImage },
};
```
Rules: **every** section imports from this object — no hardcoded copy in components. Video `url` must be a social link; clicking a video card opens it in a new tab.

## OUTPUT 8 — COMPONENT ARCHITECTURE

| Component | Type | Reads from data | Notable behavior |
|---|---|---|---|
| `layout.jsx` | server | brand, seo, social, contact | fonts, Metadata API, LocalBusiness JSON-LD, mounts Navbar/Footer/StickyCTA |
| `page.jsx` | server | — | renders sections in canonical order |
| `Navbar` | client | brand | transparent→bone on scroll, mobile overlay menu, Reserve btn |
| `Hero` | client | brand, contact | ken-burns image, staggered headline, 2 CTAs |
| `About` | client | about | asymmetric split, section number, stats |
| `Services` | client | services | 3-col cards, hover descriptor, per-card Reserve |
| `Promotions` | client | promotion | wide rose banner, Enquire→WhatsApp |
| `Gallery` | client | gallery | filter tabs, masonry, lightbox, hover frame |
| `VideoPortfolio` | client | videos | poster + play overlay → opens social URL |
| `Team` | client | team | portrait grid / mobile carousel, hover bio |
| `Testimonials` | client | testimonials | fade carousel, dot nav, auto-advance |
| `Booking` | client | booking, contact | form → builds prefilled WhatsApp/`mailto` |
| `Contact` | client | contact, hours, social | details + map + tap deep links |
| `Footer` | client | brand, social, hours | newsletter, nav, legal |
| `StickyCTA` | client | contact | mobile bottom bar + floating WhatsApp |
| `ui/Reveal` | client | — | `whileInView` fade+rise, reduced-motion aware |
| `ui/Button` | client | — | primary/ghost/link variants, wipe hover |
| `ui/Eyebrow`, `ui/SectionHeading` | client | — | typographic primitives |

Helpers (in components): `waLink(message)` builds `https://wa.me/<number>?text=…`; `telLink`, `mapLink`.

---

*Output 9 (Complete Source Code) is implemented in the repository files listed above. See `README.md` for run instructions.*
