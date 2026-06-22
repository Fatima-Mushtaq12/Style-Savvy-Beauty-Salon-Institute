"use client";

import Image from "./ui/SmartImage";
import { salon } from "@/data/salon-data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Eyebrow from "./ui/Eyebrow";

function ServiceCard({ service, index }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <Reveal delay={(index % 3) * 0.08} className="group">
      <a href="#booking" className="block card-lux hover:shadow-soft" aria-label={`Reserve ${service.name}`}>
        {/* Image */}
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <Image
            src={service.image}
            alt={service.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-lux group-hover:scale-[1.05]"
          />
          <span className="absolute left-5 top-4 font-serif text-2xl font-light text-bone drop-shadow">
            {number}
          </span>
        </div>

        {/* Body */}
        <div className="px-6 pb-7 pt-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-2xl font-light text-espresso">{service.name}</h3>
            <span className="whitespace-nowrap font-sans text-[0.7rem] uppercase tracking-[0.14em] text-muted">
              {service.duration}
            </span>
          </div>

          {/* Hairline that draws on hover */}
          <span className="mt-3 block h-px w-10 origin-left scale-x-100 bg-champagne transition-transform duration-500 ease-lux group-hover:scale-x-[2.4]" />

          <p className="mt-4 text-pretty text-sm text-ink">{service.descriptor}</p>

          <div className="mt-5 flex items-center justify-between">
            <span className="font-serif text-lg text-espresso">{service.price}</span>
            <span className="link-underline font-sans text-[0.75rem] uppercase tracking-button text-gold">
              Reserve
            </span>
          </div>
        </div>
      </a>
    </Reveal>
  );
}

export default function Services() {
  const { services, servicesNote, menu } = salon;
  return (
    <section id="services" className="section bg-bg-alt">
      <div className="container-lux">
        <SectionHeading
          number="02"
          eyebrow="The Rituals"
          title="Signature services, crafted as rituals."
          intro="Each treatment is unhurried and bespoke — designed around you, your features and the occasion."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* Full price menu — every service listed */}
        {menu?.length > 0 && (
          <div className="mt-20">
            <Reveal>
              <Eyebrow>Full Menu &amp; Rates</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-3 font-sans text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                All prices in Pakistani Rupees (PKR)
              </p>
            </Reveal>
            <div className="mt-9 grid grid-cols-1 gap-x-14 gap-y-10 md:grid-cols-2">
              {menu.map((g, gi) => (
                <Reveal key={g.group} delay={(gi % 2) * 0.06} className="break-inside-avoid">
                  <h3 className="font-serif text-xl font-light text-espresso">{g.group}</h3>
                  <span className="mt-3 block h-px w-10 bg-champagne" />
                  <ul className="mt-4 space-y-2.5">
                    {g.items.map((it) => (
                      <li key={it.name} className="flex items-baseline justify-between gap-4 border-b border-clay/40 pb-2">
                        <span className="text-pretty text-sm text-ink">{it.name}</span>
                        <span className="shrink-0 font-sans text-sm font-medium text-espresso">{it.price}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {servicesNote && (
          <Reveal delay={0.1}>
            <p className="mt-12 max-w-3xl text-pretty text-sm text-ink">{servicesNote}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
