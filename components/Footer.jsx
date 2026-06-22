"use client";

import { useState } from "react";
import { salon } from "@/data/salon-data";
import { waLink } from "@/lib/links";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Team", href: "#team" },
  { label: "Booking", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const { brand, contact, social, hours } = salon;
  const [email, setEmail] = useState("");

  const subscribe = (e) => {
    e.preventDefault();
    // Hand off to WhatsApp as a lightweight "join our list" until a real
    // newsletter provider is connected.
    window.open(
      waLink(contact.whatsapp, `Hi ${brand.name}, please add me to your list: ${email}`),
      "_blank",
      "noopener,noreferrer"
    );
    setEmail("");
  };

  return (
    <footer className="bg-noir text-bone">
      <div className="container-lux px-gutter py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand + newsletter */}
          <div className="md:col-span-5">
            <p className="font-serif text-3xl font-light">{brand.name}</p>
            <p className="mt-4 max-w-sm text-pretty text-sm text-bone/60">{brand.tagline} — a luxury beauty house for hair, skin, makeup &amp; bridal artistry.</p>

            <form onSubmit={subscribe} className="mt-8 max-w-sm">
              <label htmlFor="ft-email" className="font-sans text-[0.66rem] uppercase tracking-[0.18em] text-bone/50">
                Join the list
              </label>
              <div className="mt-3 flex items-center border-b border-bone/30 focus-within:border-champagne">
                <input
                  id="ft-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full bg-transparent py-2 font-sans text-sm text-bone placeholder-bone/40 outline-none"
                />
                <button type="submit" aria-label="Subscribe" className="px-2 text-xl text-champagne hover:text-bone">
                  →
                </button>
              </div>
            </form>
          </div>

          {/* Nav */}
          <div className="md:col-span-3">
            <p className="font-sans text-[0.66rem] uppercase tracking-[0.18em] text-bone/40">Explore</p>
            <ul className="mt-5 grid grid-cols-2 gap-y-2.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="font-sans text-sm text-bone/70 transition-colors hover:text-champagne">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours + social */}
          <div className="md:col-span-4">
            <p className="font-sans text-[0.66rem] uppercase tracking-[0.18em] text-bone/40">Hours</p>
            <ul className="mt-5 space-y-1.5">
              {hours.map((h) => (
                <li key={h.day} className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="text-bone/55">{h.day}</span>
                  <span className="text-bone/80">{h.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-4">
              {social.instagram && <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="text-[0.72rem] uppercase tracking-button text-bone/60 hover:text-champagne">Instagram</a>}
              {social.facebook && <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="text-[0.72rem] uppercase tracking-button text-bone/60 hover:text-champagne">Facebook</a>}
              {social.tiktok && <a href={social.tiktok} target="_blank" rel="noopener noreferrer" className="text-[0.72rem] uppercase tracking-button text-bone/60 hover:text-champagne">TikTok</a>}
            </div>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-bone/15 pt-8 sm:flex-row">
          <p className="font-sans text-[0.68rem] tracking-wide text-bone/40">
            © {brand.name}. All rights reserved.
          </p>
          <p className="font-sans text-[0.68rem] tracking-wide text-bone/40">
            {contact.address}
          </p>
        </div>
      </div>
    </footer>
  );
}
