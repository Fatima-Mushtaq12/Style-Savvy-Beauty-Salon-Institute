# How to edit your website (no coding)

Everything visitors see comes from **one file**: `data/salon-data.js`.
Open it in any text editor (VS Code, Notepad++, even Notepad). Change the text
between the quotes `"..."`, save, and your site updates. Then deploy (bottom).

> Tip: only change the text inside quotes. Don't delete commas, brackets `{ }` or
> the field names on the left. If something breaks, undo your last change.

---

## ✦ Where to change each thing (all in `data/salon-data.js`)

### Salon name, tagline, logo
```
brand: {
  name: "Maison Lèvre",          ← your salon name
  tagline: "Beauty, considered.", ← short slogan (hero + footer)
  logo: "/logo.svg",              ← see "Pictures" below
  signature: "Founded by Amelia Rose",
}
```

### Phone, WhatsApp, email, address
```
contact: {
  phone: "+92 300 1234567",
  whatsapp: "923001234567",   ← digits only, with country code, NO + or spaces
  email: "hello@maisonlevre.com",
  address: "24 Atelier Lane, Gulberg, Lahore",
  mapUrl: "https://maps.google.com/?q=...",   ← your Google Maps link
  mapEmbed: "https://www.google.com/maps?q=...&output=embed",
}
```
**Map:** Google Maps → search your salon → *Share* → *Embed a map* → copy the link
inside `src="..."` into `mapEmbed`; put your normal Maps link in `mapUrl`.

### Social links
```
social: {
  instagram: "https://instagram.com/yourhandle",
  facebook:  "https://facebook.com/yourpage",
  tiktok:    "https://tiktok.com/@yourhandle",
  google:    "https://maps.google.com/?q=...",
}
```

### Business hours
```
hours: [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday – Friday", time: "10:00 — 20:00" },
  ...
],
```

### Services / products (price, name, description)
```
services: [
  {
    id: "hair",                       ← keep unique, lowercase, no spaces
    name: "Hair Atelier",
    descriptor: "Cut, colour & styling...",
    price: "from $120",
    duration: "90 min",
    image: "/images/service-hair.svg", ← see "Pictures" below
    category: "Hair",
  },
  ... add or remove blocks like this ...
],
```

### Gallery pictures
```
gallery: [
  { id: "g1", src: "/images/gallery-1.svg", alt: "Bridal makeup", category: "Makeup", size: "tall" },
  ...
],
```
`size` can be `"tall"`, `"wide"`, or `"std"` (controls the layout).

### Videos (Instagram / TikTok / Facebook — links only, never files)
```
videos: [
  {
    id: "v1",
    title: "Bridal transformation reel",
    platform: "instagram",            ← instagram | tiktok | facebook
    url: "https://www.instagram.com/reel/XXXX/",  ← paste the real post link
    poster: "/images/video-1.svg",    ← thumbnail picture
  },
],
```

### Team, testimonials, promotion
Same pattern — edit the text inside `team`, `testimonials`, and `promotion`.

---

## ✦ Pictures (logo, services, gallery, team, video thumbnails)

1. Put your image files in the **`public/images`** folder (JPG or PNG).
2. In `salon-data.js`, point to them like `"/images/my-photo.jpg"`
   (always start with `/images/`).

The site ships with placeholder `.svg` images — just replace the paths with your
real photos. Real photos are automatically optimized for fast loading.

---

## ✦ Preview your changes locally

In a terminal, from this folder:
```bash
npm run dev
```
Open **http://localhost:3000** — your website.
Open **http://localhost:3000/admin/login** — the management panel (demo login).

When you edit `salon-data.js` and save, the website updates instantly in the browser.

---

## ✦ Deploy to Netlify

**Easiest (recommended) — connect GitHub:**
1. Put this project in a GitHub repository (GitHub Desktop makes this point-and-click).
2. Go to <https://app.netlify.com> → **Add new site → Import an existing project**.
3. Choose your repo. Netlify auto-detects Next.js (config is already in `netlify.toml`).
4. Click **Deploy**. Every time you push a change to GitHub, Netlify redeploys automatically.

**Or use the Netlify CLI:**
```bash
npm i -g netlify-cli
netlify deploy --build --prod
```

That's it — your salon is live. To update later: edit `salon-data.js`, save, push
to GitHub (or re-run the deploy command).

---

## ✦ About the admin panel

The `/admin` panel is a full management suite (appointments, customers, services,
gallery, analytics…). Out of the box it runs in **demo mode** — you can click
around and try everything, but changes are temporary.

To turn it into a **real, live system** where your edits save permanently (and can
power the website), connect Firebase by following **`FIREBASE_SETUP.md`**. Ask and
I'll also connect the public website to read live from it, so admin edits appear
on the site instantly without redeploying.
