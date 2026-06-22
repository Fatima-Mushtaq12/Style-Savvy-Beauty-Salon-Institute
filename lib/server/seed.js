/* Seed data for DEMO mode (and the initial Firestore import).
 * Public content is derived from data/salon-data.js so the admin and the
 * website start perfectly in sync. Operational data (customers, appointments,
 * analytics) is realistic demo content you can replace.
 */
import { salon } from "@/data/salon-data";

const priceValue = (s) => {
  const m = String(s || "").match(/(\d[\d,]*)/);
  return m ? Number(m[1].replace(/,/g, "")) : 0;
};

// Stable date helpers (relative to "now") --------------------------------
const DAY = 86400000;
const iso = (d) => new Date(d).toISOString();
const dateOnly = (d) => new Date(d).toISOString().slice(0, 10);

export function buildSeed() {
  const now = Date.now();

  const services = salon.services.map((s, i) => ({
    id: s.id,
    name: s.name,
    descriptor: s.descriptor,
    category: s.category,
    price: s.price,
    priceValue: priceValue(s.price),
    duration: s.duration,
    image: s.image,
    active: true,
    order: i,
  }));

  const gallery = salon.gallery.map((g, i) => ({
    id: g.id,
    src: g.src,
    alt: g.alt,
    category: g.category,
    size: g.size,
    featured: i < 3,
    order: i,
  }));

  const videos = salon.videos.map((v, i) => ({ ...v, order: i }));

  const team = salon.team.map((t, i) => ({
    id: t.id,
    name: t.name,
    role: t.role,
    specialty: t.specialty,
    bio: t.bio,
    image: t.image,
    experience: ["12 years", "9 years", "7 years", "6 years"][i] || "5 years",
    order: i,
  }));

  const testimonials = salon.testimonials.map((r, i) => ({
    id: r.id,
    quote: r.quote,
    name: r.name,
    service: r.service,
    photo: "",
    rating: 5,
    order: i,
  }));

  const promotions = [
    {
      id: "promo-bridal",
      title: salon.promotion.title,
      body: salon.promotion.body,
      discount: "15% off trials",
      startDate: dateOnly(now - 5 * DAY),
      endDate: dateOnly(now + 40 * DAY),
      image: salon.promotion.image,
      active: true,
    },
    {
      id: "promo-glow",
      title: "Glow Season Facials",
      body: "Book any three Skin Rituals and receive a complimentary glow add-on.",
      discount: "Free add-on",
      startDate: dateOnly(now - 2 * DAY),
      endDate: dateOnly(now + 20 * DAY),
      image: "/images/service-skin.svg",
      active: true,
    },
  ];

  const settings = {
    id: "main",
    name: salon.brand.name,
    tagline: salon.brand.tagline,
    logo: salon.brand.logo,
    heroImage: salon.about.image,
    heroHeadline: salon.brand.tagline,
    address: salon.contact.address,
    phone: salon.contact.phone,
    whatsapp: salon.contact.whatsapp,
    email: salon.contact.email,
    hours: salon.hours,
    social: salon.social,
  };

  // Demo customers --------------------------------------------------------
  const firstNames = ["Hira", "Daniya", "Mariam", "Ayesha", "Sana", "Zara", "Noor", "Fatima", "Iqra", "Mahnoor", "Komal", "Rida"];
  const lastInits = ["K", "S", "A", "M", "R", "B", "T", "J", "Q", "H", "N", "F"];
  const favs = services.map((s) => s.name);
  const customers = firstNames.map((fn, i) => {
    const visits = 1 + ((i * 3) % 9);
    return {
      id: `cust-${i + 1}`,
      name: `${fn} ${lastInits[i]}.`,
      phone: `+92 3${String(10 + i)} ${String(1000000 + i * 13579).slice(0, 7)}`,
      email: `${fn.toLowerCase()}@example.com`,
      totalVisits: visits,
      favoriteService: favs[i % favs.length],
      lastVisit: dateOnly(now - (i + 1) * 6 * DAY),
      createdAt: iso(now - (i + 1) * 30 * DAY),
      returning: visits > 1,
      tags: visits > 5 ? ["VIP"] : i % 4 === 0 ? ["Bride"] : [],
    };
  });

  // Demo appointments -----------------------------------------------------
  const statuses = ["pending", "approved", "completed", "completed", "approved", "cancelled", "pending", "completed"];
  const times = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "18:00"];
  const appointments = Array.from({ length: 22 }).map((_, i) => {
    const c = customers[i % customers.length];
    const svc = services[i % services.length];
    const offset = (i % 2 === 0 ? 1 : -1) * Math.floor(i / 2) * DAY; // mix of past & upcoming
    const status = i < 6 ? (i % 2 ? "approved" : "pending") : statuses[i % statuses.length];
    return {
      id: `appt-${i + 1}`,
      customerName: c.name,
      phone: c.phone,
      service: svc.name,
      date: dateOnly(now + offset),
      time: times[i % times.length],
      notes: i % 3 === 0 ? "Allergic to certain products — please confirm." : "",
      status,
      createdAt: iso(now - (i % 10) * DAY),
    };
  });

  // Analytics -------------------------------------------------------------
  const dailyVisitors = Array.from({ length: 30 }).map((_, i) => {
    const base = 120 + Math.round(60 * Math.sin(i / 3)) + i * 2;
    return { date: dateOnly(now - (29 - i) * DAY), visitors: Math.max(40, base) };
  });
  const monthlyVisitors = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m, i) => ({
    month: m,
    visitors: 2400 + i * 320 + (i % 2 ? 180 : -90),
  }));
  const appointmentTrends = dailyVisitors.map((d, i) => ({
    date: d.date,
    appointments: Math.max(2, Math.round(d.visitors / 18) + (i % 3)),
  }));
  const customerGrowth = monthlyVisitors.map((m, i) => ({
    month: m.month,
    new: 40 + i * 12,
    returning: 60 + i * 20,
  }));
  const popularServices = services
    .map((s, i) => ({ name: s.name, bookings: 120 - i * 14 + (i % 2 ? 8 : 0) }))
    .sort((a, b) => b.bookings - a.bookings);

  const metrics = {
    id: "main",
    totalVisitors: dailyVisitors.reduce((a, d) => a + d.visitors, 0),
    whatsappClicks: 642,
    formSubmissions: 188,
    dailyVisitors,
    monthlyVisitors,
    appointmentTrends,
    customerGrowth,
    popularServices,
    funnel: [
      { stage: "Visitors", value: 4200 },
      { stage: "Viewed services", value: 2100 },
      { stage: "Gallery / video", value: 1450 },
      { stage: "WhatsApp / form", value: 642 },
      { stage: "Booked", value: 312 },
    ],
  };

  return { services, gallery, videos, team, testimonials, promotions, settings: [settings], customers, appointments, metrics: [metrics] };
}
