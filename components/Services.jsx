"use client";

import Image from "./ui/SmartImage";
import { salon } from "@/data/salon-data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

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
  const { services, servicesNote } = salon;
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

        {servicesNote && (
          <Reveal delay={0.1}>
            <p className="mt-10 max-w-3xl text-pretty text-sm text-ink">{servicesNote}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
