/* =============================================================================
 *  salon-data.js  —  THE ONLY FILE YOU NEED TO EDIT
 * -----------------------------------------------------------------------------
 *  Every section of the website reads from this object. Change text, prices,
 *  images, links, testimonials, team and promotions here — no code required.
 *
 *  IMAGES:  store photos in /public/images and reference them as "/images/your-file.jpg".
 *  VIDEOS:  NEVER upload video files. Paste the Instagram Reel / Facebook / TikTok
 *           URL only. The video card shows a local poster image and opens the
 *           original social post when clicked.
 *  PHONE/WHATSAPP: use international format with country code, digits only for
 *           whatsapp (e.g. "923001234567"). phone can be pretty-formatted.
 * ========================================================================== */

export const salon = {
  /* ---------------------------------------------------------------- BRAND -- */
  brand: {
    name: "Maison Lèvre",
    tagline: "Beauty, considered.",
    // Logo lives in /public. Swap for your own .svg or .png.
    logo: "/logo.svg",
    // A short signature line used under the About story.
    signature: "Founded by Amelia Rose",
  },

  /* -------------------------------------------------------------- CONTACT -- */
  contact: {
    phone: "+92 300 1234567",
    // digits only, with country code, NO + or spaces — used for the wa.me link:
    whatsapp: "923001234567",
    email: "hello@maisonlevre.com",
    address: "24 Atelier Lane, Gulberg, Lahore",
    // "Open in Google Maps" link (paste your Google Business / Maps share link):
    mapUrl: "https://maps.google.com/?q=24+Atelier+Lane+Lahore",
    // Embedded map iframe src (Google Maps → Share → Embed a map → copy src):
    mapEmbed:
      "https://www.google.com/maps?q=Lahore&output=embed",
  },

  /* ---------------------------------------------------------------- HOURS -- */
  hours: [
    { day: "Monday", time: "Closed" },
    { day: "Tuesday – Friday", time: "10:00 — 20:00" },
    { day: "Saturday", time: "09:00 — 21:00" },
    { day: "Sunday", time: "11:00 — 18:00" },
  ],

  /* --------------------------------------------------------------- SOCIAL -- */
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
    google: "https://maps.google.com/?q=24+Atelier+Lane+Lahore",
  },

  /* ---------------------------------------------------------------- ABOUT -- */
  about: {
    eyebrow: "The Maison",
    heading: "A house of artistry, ritual and quiet luxury.",
    body: [
      "Maison Lèvre is not an ordinary salon. It is an atelier — an unhurried space where beauty is treated as an act of self-respect, and every treatment is a ritual rather than a transaction.",
      "Our artists are obsessed with craft and detail. We work in natural light, with the finest products, to reveal the most rested, most radiant version of you.",
    ],
    image: "/images/about.svg",
    stats: [
      { value: "12+", label: "Years of artistry" },
      { value: "8k+", label: "Happy clients" },
      { value: "5.0", label: "Average rating" },
    ],
  },

  /* ------------------------------------------------------------- SERVICES -- */
  services: [
    {
      id: "hair",
      name: "Hair Atelier",
      descriptor: "Cut, colour & styling sculpted to your features.",
      price: "from $120",
      duration: "90 min",
      image: "/images/service-hair.svg",
      category: "Hair",
    },
    {
      id: "skin",
      name: "Skin Ritual",
      descriptor: "Bespoke facials for a luminous, lit-from-within glow.",
      price: "from $95",
      duration: "60 min",
      image: "/images/service-skin.svg",
      category: "Skin",
    },
    {
      id: "makeup",
      name: "Makeup Artistry",
      descriptor: "Editorial, soft-glam and natural looks for any occasion.",
      price: "from $150",
      duration: "75 min",
      image: "/images/service-makeup.svg",
      category: "Makeup",
    },
    {
      id: "bridal",
      name: "Bridal Couture",
      descriptor: "A complete bridal experience, by private appointment.",
      price: "from $450",
      duration: "by quote",
      image: "/images/service-bridal.svg",
      category: "Bridal",
    },
    {
      id: "nails",
      name: "Nail Couture",
      descriptor: "Manicure & pedicure rituals with a flawless finish.",
      price: "from $55",
      duration: "50 min",
      image: "/images/service-nails.svg",
      category: "Nails",
    },
    {
      id: "lashes",
      name: "Lash & Brow",
      descriptor: "Lifts, extensions and brow design that frame the eyes.",
      price: "from $70",
      duration: "60 min",
      image: "/images/service-lashes.svg",
      category: "Lash & Brow",
    },
  ],

  /* ------------------------------------------------------------ PROMOTION -- */
  promotion: {
    eyebrow: "By Appointment",
    title: "The Bridal Season Atelier",
    body:
      "An intimate, full-day bridal experience — trial, day-of artistry and a glass of champagne. Reserved for a limited number of brides each season.",
    image: "/images/promo.svg",
    ctaLabel: "Enquire",
  },

  /* -------------------------------------------------------------- GALLERY -- */
  // size: "tall" | "wide" | "std"  → controls the editorial masonry grid.
  gallery: [
    { id: "g1", src: "/images/gallery-1.svg", alt: "Soft-glam bridal makeup", category: "Makeup", size: "tall" },
    { id: "g2", src: "/images/gallery-2.svg", alt: "Balayage colour transformation", category: "Hair", size: "std" },
    { id: "g3", src: "/images/gallery-3.svg", alt: "Glowing facial result", category: "Skin", size: "wide" },
    { id: "g4", src: "/images/gallery-4.svg", alt: "Editorial evening look", category: "Makeup", size: "std" },
    { id: "g5", src: "/images/gallery-5.svg", alt: "Bridal updo styling", category: "Bridal", size: "tall" },
    { id: "g6", src: "/images/gallery-6.svg", alt: "Sculpted blow-dry", category: "Hair", size: "std" },
    { id: "g7", src: "/images/gallery-7.svg", alt: "Lash lift detail", category: "Lash & Brow", size: "std" },
    { id: "g8", src: "/images/gallery-8.svg", alt: "Nail couture finish", category: "Nails", size: "wide" },
  ],

  /* --------------------------------------------------------------- VIDEOS -- */
  // platform: "instagram" | "facebook" | "tiktok"
  // url: paste the ORIGINAL post link. NEVER host a video file here.
  // poster: a local image used as the thumbnail.
  videos: [
    {
      id: "v1",
      title: "Bridal transformation reel",
      platform: "instagram",
      url: "https://www.instagram.com/reel/REPLACE_ME/",
      poster: "/images/video-1.svg",
    },
    {
      id: "v2",
      title: "Behind the chair — colour",
      platform: "tiktok",
      url: "https://www.tiktok.com/@yourhandle/video/REPLACE_ME",
      poster: "/images/video-2.svg",
    },
    {
      id: "v3",
      title: "Glow facial, start to finish",
      platform: "facebook",
      url: "https://www.facebook.com/yourpage/videos/REPLACE_ME",
      poster: "/images/video-3.svg",
    },
  ],

  /* ----------------------------------------------------------------- TEAM -- */
  team: [
    {
      id: "t1",
      name: "Amelia Rose",
      role: "Founder & Creative Director",
      specialty: "Bridal & editorial makeup",
      bio: "Fifteen years dressing faces for runways and weddings across three continents.",
      image: "/images/team-1.svg",
    },
    {
      id: "t2",
      name: "Noor Hassan",
      role: "Senior Hair Artist",
      specialty: "Colour & balayage",
      bio: "A colourist's colourist — known for lived-in, sun-kissed dimension.",
      image: "/images/team-2.svg",
    },
    {
      id: "t3",
      name: "Lena Park",
      role: "Skin Therapist",
      specialty: "Advanced facials",
      bio: "Believes great makeup begins with great skin. Obsessed with glow.",
      image: "/images/team-3.svg",
    },
    {
      id: "t4",
      name: "Sofia Marin",
      role: "Lash & Brow Artist",
      specialty: "Lash artistry & brow design",
      bio: "Frames every face with feather-light, tailored detail.",
      image: "/images/team-4.svg",
    },
  ],

  /* --------------------------------------------------------- TESTIMONIALS -- */
  testimonials: [
    {
      id: "r1",
      quote:
        "I have never felt so taken care of. I walked out looking like the most expensive, well-rested version of myself.",
      name: "Hira K.",
      service: "Bridal Couture",
    },
    {
      id: "r2",
      quote:
        "The only place I trust with my colour. It feels less like a salon and more like a private atelier.",
      name: "Daniya S.",
      service: "Hair Atelier",
    },
    {
      id: "r3",
      quote:
        "My skin has never looked better. The ritual itself is worth it — calm, unhurried, beautiful.",
      name: "Mariam A.",
      service: "Skin Ritual",
    },
  ],

  /* -------------------------------------------------------------- BOOKING -- */
  booking: {
    eyebrow: "Reserve",
    heading: "Your hour awaits.",
    body:
      "Share a few details and we'll confirm your appointment on WhatsApp within the hour. Prefer to talk? Message or call us directly.",
    // These populate the service dropdown (kept in sync with services above):
    services: [
      "Hair Atelier",
      "Skin Ritual",
      "Makeup Artistry",
      "Bridal Couture",
      "Nail Couture",
      "Lash & Brow",
      "Not sure yet",
    ],
    note: "We'll confirm availability personally — no payment needed to request.",
  },

  /* ------------------------------------------------------------------ SEO -- */
  seo: {
    title: "Maison Lèvre — Premium Beauty Salon & Bridal Atelier",
    description:
      "A luxury beauty house for hair, skin, makeup and bridal artistry. Book your appointment with Maison Lèvre — where beauty is a ritual.",
    keywords: [
      "luxury salon",
      "bridal makeup",
      "hair colour",
      "facials",
      "beauty atelier",
      "makeup artist",
    ],
    ogImage: "/images/og.svg",
  },
};

export default salon;
