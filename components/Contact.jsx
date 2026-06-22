"use client";

import { salon } from "@/data/salon-data";
import { telLink, mailLink, waLink } from "@/lib/links";
import Reveal from "./ui/Reveal";
import Eyebrow from "./ui/Eyebrow";

export default function Contact() {
  const { contact, hours, social, brand } = salon;

  return (
    <section id="contact" className="section bg-bg-alt">
      <div className="container-lux grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Details */}
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Visit</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-6 font-serif font-light leading-tight text-espresso" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Come and be unhurried.
            </h2>
          </Reveal>

          <div className="mt-10 space-y-8">
            <Reveal delay={0.1}>
              <div>
                <p className="font-sans text-[0.68rem] uppercase tracking-[0.16em] text-muted">Atelier</p>
                <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-2 block font-serif text-xl text-espresso">
                  {contact.address}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="flex flex-wrap gap-x-12 gap-y-6">
                <div>
                  <p className="font-sans text-[0.68rem] uppercase tracking-[0.16em] text-muted">Call</p>
                  <a href={telLink(contact.phone)} className="link-underline mt-2 block font-serif text-lg text-espresso">
                    {contact.phone}
                  </a>
                </div>
                {contact.email && (
                  <div>
                    <p className="font-sans text-[0.68rem] uppercase tracking-[0.16em] text-muted">Email</p>
                    <a href={mailLink(contact.email)} className="link-underline mt-2 block font-serif text-lg text-espresso">
                      {contact.email}
                    </a>
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div>
                <p className="font-sans text-[0.68rem] uppercase tracking-[0.16em] text-muted">Hours</p>
                <ul className="mt-3 space-y-1.5">
                  {hours.map((h) => (
                    <li key={h.day} className="flex max-w-xs items-baseline justify-between gap-6 border-b border-clay/40 pb-1.5">
                      <span className="font-sans text-sm text-ink">{h.day}</span>
                      <span className="font-sans text-sm text-espresso">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a href={waLink(contact.whatsapp, `Hi ${brand.name}!`)} target="_blank" rel="noopener noreferrer" className="link-underline font-sans text-[0.72rem] uppercase tracking-button text-gold">
                  WhatsApp
                </a>
                {social.instagram && (
                  <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="link-underline font-sans text-[0.72rem] uppercase tracking-button text-gold">
                    Instagram
                  </a>
                )}
                {social.facebook && (
                  <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="link-underline font-sans text-[0.72rem] uppercase tracking-button text-gold">
                    Facebook
                  </a>
                )}
                {social.tiktok && (
                  <a href={social.tiktok} target="_blank" rel="noopener noreferrer" className="link-underline font-sans text-[0.72rem] uppercase tracking-button text-gold">
                    TikTok
                  </a>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Map */}
        <Reveal delay={0.1} y={36} className="lg:col-span-7">
          <div className="relative h-72 w-full overflow-hidden rounded-sharp border border-clay/50 sm:h-96 lg:h-full lg:min-h-[440px]">
            <iframe
              src={contact.mapEmbed}
              title={`Map to ${brand.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[35%] sepia-[10%]"
              style={{ border: 0 }}
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
