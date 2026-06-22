/* =============================================================================
 *  salon-data.js  —  THE ONLY FILE YOU NEED TO EDIT
 * -----------------------------------------------------------------------------
 *  Every section of the website reads from this object. Change text, prices,
 *  images, links, testimonials, team and promotions here — no code required.
 *
 *  IMAGES:  store photos in /public/images and reference them as "/images/your-file.jpg".
 *  VIDEOS:  NEVER upload video files. Paste the Instagram Reel / Facebook / TikTok
 *           URL only (set embed:true for Facebook to play inline).
 *  PHONE/WHATSAPP: international format; whatsapp = digits only with country code.
 * ========================================================================== */

export const salon = {
  /* ---------------------------------------------------------------- BRAND -- */
  brand: {
    name: "Style Savvy Beauty Salon & Institute",
    tagline: "Beauty, brought to life.",
    logo: "/images/logo.png", // save your logo here as public/images/logo.png

    signature: "Led by Sumbal",
  },

  /* -------------------------------------------------------------- CONTACT -- */
  contact: {
    phone: "+92 306 4411234",
    whatsapp: "923064411234", // digits only, with country code
    email: "", // no public email — the email options hide automatically
    // NOTE: flyers show Faisal Town; your Google listing shows PIA Boulevard. Confirm which is current.
    address:
      "938 Maulana Shoukat Ali Rd, Block C, Faisal Town, Lahore",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Style+Savvy+Beauty+Salon+Faisal+Town+Lahore",
    mapEmbed:
      "https://www.google.com/maps?q=Maulana%20Shoukat%20Ali%20Road%2C%20Block%20C%2C%20Faisal%20Town%2C%20Lahore&output=embed",
  },

  /* --------------------------------------------------------------- REVIEWS -- */
  reviews: { rating: 4.5, count: 119 },

  /* ---------------------------------------------------------------- HOURS -- */
  hours: [
    { day: "Monday – Saturday", time: "10:00 AM — 9:00 PM" },
    { day: "Sunday", time: "11:30 AM — 9:00 PM" },
  ],

  /* --------------------------------------------------------------- SOCIAL -- */
  social: {
    instagram: "https://www.instagram.com/stylesavvybeautysalon/",
    facebook: "https://www.facebook.com/stylesavvybeautysalon/",
    tiktok: "", // none provided — hides automatically
    google:
      "https://www.google.com/maps/search/?api=1&query=Style+Savvy+Beauty+Salon+406-E+PIA+Boulevard+Lahore",
  },

  /* ---------------------------------------------------------------- ABOUT -- */
  about: {
    eyebrow: "The Salon & Institute",
    heading: "Where your beauty dreams come to life.",
    body: [
      "Style Savvy is a full-service beauty salon and institute in Faisal Town, Lahore — loved for our signature Hydra facials, hair artistry and warm, professional team.",
      "From a relaxing facial to bridal glamour, every service is carried out with care, skill and genuinely cooperative staff — at prices that feel fair.",
    ],
    image: "/images/about.svg",
    heroImage: "/images/hero.jpg", // save your hero banner here as public/images/hero.jpg
    heroBanner: true, // banner already has text — only the booking buttons overlay
    stats: [
      { value: "4.5★", label: "Google rating" },
      { value: "119", label: "Google reviews" },
      { value: "5K+", label: "Facebook followers" },
    ],
  },

  /* ------------------------------------------------------------- SERVICES -- */
  services: [
    {
      id: "facials",
      name: "Signature Facials",
      descriptor: "Fruit, Gold, Prime, AhOrn3+ & Janssen facials for instant, glowing skin.",
      price: "from Rs 1,500",
      duration: "By appointment",
      image: "/images/service-skin.svg",
      category: "Skin",
    },
    {
      id: "hair-colour",
      name: "Hair Colour & Highlights",
      descriptor: "Dye, highlights & balayage — a free haircut with every colour deal.",
      price: "from Rs 6,000",
      duration: "By appointment",
      image: "/images/service-makeup.svg",
      category: "Hair",
    },
    {
      id: "keratin",
      name: "Keratin · Extenso · Rebounding",
      descriptor: "Smoothing & straightening treatments for sleek, healthy hair.",
      price: "from Rs 10,000",
      duration: "By appointment",
      image: "/images/service-hair.svg",
      category: "Hair",
    },
    {
      id: "haircut",
      name: "Hair Cutting Deals",
      descriptor: "Cut, shampoo wash, protein mask, relaxing massage & styling.",
      price: "from Rs 1,500",
      duration: "By appointment",
      image: "/images/service-bridal.svg",
      category: "Hair",
    },
    {
      id: "bridal-makeup",
      name: "Bridal & Make-up",
      descriptor: "Bridal deals (makeup, 6D lashes, hair, dupatta & more), party & natural looks.",
      price: "from Rs 35,000",
      duration: "By appointment",
      image: "/images/service-lashes.svg",
      category: "Makeup",
    },
    {
      id: "mani-pedi",
      name: "Mani & Pedi",
      descriptor: "Whitening polisher, Arabian spa mani-pedi & cracked-heel care.",
      price: "from Rs 2,000",
      duration: "By appointment",
      image: "/images/service-nails.svg",
      category: "Nails",
    },
    {
      id: "massage",
      name: "Massage (for women)",
      descriptor: "Full body, back, shoulder & head — relax and unwind.",
      price: "from Rs 500",
      duration: "By appointment",
      image: "/images/service-brazilian.svg",
      category: "Massage",
    },
    {
      id: "waxing",
      name: "Waxing & Threading",
      descriptor: "Full-body & Brazilian waxing, threading, brows (Rs 300) & upper lips (Rs 100).",
      price: "from Rs 100",
      duration: "By appointment",
      image: "/images/service-manicure.svg",
      category: "Waxing",
    },
    {
      id: "lashes",
      name: "Lashes & Brows",
      descriptor: "Eyelash extensions, 6D lashes & eyebrow beautification.",
      price: "from Rs 300",
      duration: "By appointment",
      image: "/images/service-pedicure.svg",
      category: "Lash & Brow",
    },
  ],

  // Extra services shown as a line under the services grid.
  servicesNote:
    "Also available: Hair extensions · Permanent make-up · Perms · Shampoo & conditioning.",

  /* ------------------------------------------------------------- FULL MENU -- */
  // Complete price list, grouped. Edit names/prices freely.
  menu: [
    {
      group: "Facials",
      items: [
        { name: "Fruit Facial", price: "Rs 1,500" },
        { name: "Gold Facial", price: "Rs 2,500" },
        { name: "Prime Facial", price: "Rs 3,000" },
        { name: "AhOrn3+ Facial", price: "Rs 3,000" },
        { name: "Janssen Facial", price: "Rs 5,000" },
      ],
    },
    {
      group: "Hair Colour (free haircut)",
      items: [
        { name: "Hair Dye — shoulder / medium / waist", price: "6,000 / 8,000 / 10,000" },
        { name: "Highlights — shoulder / medium / waist", price: "8,000 / 10,000 / 12,000" },
        { name: "Keratin · Extenso · Rebounding", price: "10,000 / 10,000 / 13,000" },
      ],
    },
    {
      group: "Hair Services",
      items: [
        { name: "Hair Cutting Deal 1 / Deal 2", price: "2,500 / 1,500" },
        { name: "Hair Treatment", price: "Rs 2,000" },
        { name: "Hair Wash", price: "Rs 1,000" },
        { name: "Simple Iron", price: "Rs 2,500" },
        { name: "Inward / Outward Blow-dry", price: "Rs 2,500" },
        { name: "Simple Hair Style", price: "Rs 2,500" },
        { name: "Hairstyle on Demand", price: "Rs 3,000" },
      ],
    },
    {
      group: "Mani-Pedi & Nails",
      items: [
        { name: "Simple Mani-Pedi", price: "Rs 2,000" },
        { name: "Skintooth Arabian Spa Mani-Pedi", price: "Rs 2,500" },
        { name: "Nail Colour", price: "Rs 300" },
        { name: "Simple Nail Fixing", price: "Rs 1,000" },
      ],
    },
    {
      group: "Massage (for women)",
      items: [
        { name: "Full Body Massage", price: "Rs 3,000" },
        { name: "Back Deep Massage", price: "Rs 1,000" },
        { name: "Hand & Feet Massage", price: "Rs 900" },
        { name: "Shoulder Massage", price: "Rs 500" },
        { name: "Head Massage", price: "Rs 500" },
      ],
    },
    {
      group: "Body, Brows & Waxing",
      items: [
        { name: "Full Body Scrub", price: "Rs 3,000" },
        { name: "Full Body Polisher", price: "Rs 3,000" },
        { name: "Eyebrows", price: "Rs 300" },
        { name: "Upper Lips", price: "Rs 100" },
        { name: "Body & Brazilian Waxing", price: "Enquire" },
      ],
    },
    {
      group: "Bridal",
      items: [
        { name: "Bridal Deal 1 — makeup, 6D lashes, hair, dupatta, nails + party makeup", price: "Rs 35,000" },
        { name: "Bridal Deal 2 — Deal 1 + polish, waxing, facial, mani-pedi, brows", price: "Rs 45,000" },
      ],
    },
  ],

  /* ------------------------------------------------------------ PROMOTION -- */
  promotion: {
    eyebrow: "Limited Offer",
    title: "Hair Colour Deals — Free Haircut",
    body:
      "Colour, highlights, keratin, Extenso or rebounding — and any haircut is on us. Book your slot and let's bring your look to life.",
    image: "/images/promo.svg",
    ctaLabel: "Enquire",
  },

  /* -------------------------------------------------------------- GALLERY -- */
  // Placeholder tiles — replace with real photos in /public/images.
  // size kept for compatibility; the gallery now shows photos at full shape.
  // Real salon photos. Add categories (e.g. "Facial", "Hair", "Bridal") if you'd
  // like the filter tabs to appear.
  gallery: [
    { id: "g1", src: "/images/gallery-1.webp", alt: "Style Savvy — salon work", category: "" },
    { id: "g2", src: "/images/gallery-2.webp", alt: "Style Savvy — salon work", category: "" },
    { id: "g3", src: "/images/gallery-3.webp", alt: "Style Savvy — salon work", category: "" },
    { id: "g4", src: "/images/gallery-4.webp", alt: "Style Savvy — salon work", category: "" },
    { id: "g5", src: "/images/gallery-5.webp", alt: "Style Savvy — salon work", category: "" },
  ],

  /* --------------------------------------------------------------- VIDEOS -- */
  // Facebook Reels — links only (never hosted). embed:true plays inline.
  videos: [
    { id: "v1", title: "Beauty reel", platform: "facebook", embed: true, url: "https://www.facebook.com/reel/997870139440136/", poster: "/images/video-1.svg" },
    { id: "v2", title: "Salon transformation", platform: "facebook", embed: true, url: "https://www.facebook.com/reel/1684986512544437/", poster: "/images/video-2.svg" },
    { id: "v3", title: "Behind the chair", platform: "facebook", embed: true, url: "https://www.facebook.com/reel/27019784644313175/", poster: "/images/video-3.svg" },
    { id: "v4", title: "Glow facial", platform: "facebook", embed: true, url: "https://www.facebook.com/reel/944872954752567/", poster: "/images/video-4.svg" },
    { id: "v5", title: "Style Savvy reel", platform: "facebook", embed: true, url: "https://www.facebook.com/reel/1509899604510632/", poster: "/images/video-1.svg" },
    { id: "v6", title: "Style Savvy reel", platform: "facebook", embed: true, url: "https://www.facebook.com/reel/875916108128572/", poster: "/images/video-2.svg" },
    { id: "v7", title: "Style Savvy reel", platform: "facebook", embed: true, url: "https://www.facebook.com/reel/1523486998874573/", poster: "/images/video-3.svg" },
    { id: "v8", title: "Style Savvy reel", platform: "facebook", embed: true, url: "https://www.facebook.com/reel/1865695881003696/", poster: "/images/video-4.svg" },
    { id: "v9", title: "Style Savvy reel", platform: "facebook", embed: true, url: "https://www.facebook.com/reel/836256288750333/", poster: "/images/video-1.svg" },
  ],

  /* ----------------------------------------------------------------- TEAM -- */
  team: [
    {
      id: "t1",
      name: "Sumbal",
      role: "Founder & Director",
      specialty: "Hair & beauty artistry",
      bio: "The warm, polite owner our clients adore — leading Style Savvy with skill and heart.",
      image: "/images/team-1.svg",
    },
    {
      id: "t2",
      name: "Senior Stylist",
      role: "Hair & Colour Specialist",
      specialty: "Cutting, colour & keratin",
      bio: "Edit this card in data/salon-data.js to add a real team member.",
      image: "/images/team-2.svg",
    },
    {
      id: "t3",
      name: "Skin Specialist",
      role: "Facials & Skincare",
      specialty: "Hydra & signature facials",
      bio: "Edit this card in data/salon-data.js to add a real team member.",
      image: "/images/team-3.svg",
    },
  ],

  /* --------------------------------------------------------- TESTIMONIALS -- */
  // Real Google reviews (lightly tidied). Add/remove freely.
  testimonials: [
    {
      id: "r1",
      quote:
        "Visited for a facial and mani-pedi and I'm completely satisfied. The facial was incredibly soothing and gave my skin an instant, fresh glow. The mani-pedi was detailed, relaxing and neatly done.",
      name: "Nimra Hassan",
      service: "Facial & Mani-Pedi",
    },
    {
      id: "r2",
      quote:
        "My first experience here was absolutely amazing. The whole staff was kind, professional and welcoming — especially the lady who did my Hydra Facial. I loved the results.",
      name: "Ariba Javed",
      service: "Hydra Facial",
    },
    {
      id: "r3",
      quote:
        "My bridal makeup shoot at Style Savvy was amazing. The artist did a professional, beautiful job — natural and elegant. I highly recommend this salon for bridal makeup!",
      name: "Bella F.",
      service: "Bridal Make-up",
    },
    {
      id: "r4",
      quote:
        "The hairstylist is very talented — she suggested a haircut that suited my features and changed my entire look. I absolutely love it. Highly recommended.",
      name: "Sana Naimat",
      service: "Haircut & Styling",
    },
    {
      id: "r5",
      quote:
        "If anyone needs a good massage, this place is highly recommended. The mani-pedi was the best and the hairstylist was very professional — and the prices are very reasonable.",
      name: "Evaan J.",
      service: "Massage & Mani-Pedi",
    },
    {
      id: "r6",
      quote:
        "The staff is highly professional and friendly. They listened carefully to my needs, did an excellent job and exceeded my expectations.",
      name: "Ashi Ali",
      service: "Beauty Services",
    },
    {
      id: "r7",
      quote:
        "Got the facial and skin polishing here and it was such a great, relaxing experience. The staff was professional and friendly and the whole treatment felt very refreshing.",
      name: "Akhtar J.",
      service: "Facial & Skin Polish",
    },
    {
      id: "r8",
      quote:
        "Loved the colour and the staff who did the work with such precision. The rates were so economical and the work is fab — highly appreciated!",
      name: "Sana Shabbir",
      service: "Hair Colour",
    },
  ],

  /* -------------------------------------------------------------- BOOKING -- */
  booking: {
    eyebrow: "Reserve",
    heading: "Your appointment awaits.",
    body:
      "Share a few details and we'll confirm your appointment on WhatsApp. Prefer to talk? Message or call us directly — free consultation available.",
    services: [
      "Hydra / Signature Facial",
      "Hair Colour & Highlights",
      "Keratin / Extenso / Rebounding",
      "Hair Cutting Deal",
      "Bridal & Make-up",
      "Mani & Pedi",
      "Massage",
      "Waxing & Threading",
      "Lashes & Brows",
      "Not sure yet",
    ],
    note: "We'll confirm availability personally — no payment needed to request.",
  },

  /* ------------------------------------------------------------------ SEO -- */
  seo: {
    title: "Style Savvy Beauty Salon & Institute — Beauty Salon in Lahore",
    description:
      "Style Savvy Beauty Salon & Institute, Faisal Town Lahore — Hydra facials, hair colour, keratin, bridal make-up, mani-pedi & massage. Rated 4.5★ by 119 guests. Book on WhatsApp.",
    keywords: [
      "beauty salon Lahore",
      "hydra facial Lahore",
      "hair colour Lahore",
      "keratin treatment",
      "bridal makeup Lahore",
      "manicure pedicure",
      "PIA housing scheme salon",
    ],
    ogImage: "/images/og.svg",
    siteUrl: "",
  },
};

export default salon;
