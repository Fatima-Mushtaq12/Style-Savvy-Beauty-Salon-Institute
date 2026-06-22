"use client";

import Image from "./ui/SmartImage";
import { salon } from "@/data/salon-data";
import { waLink } from "@/lib/links";
import Reveal from "./ui/Reveal";
import Eyebrow from "./ui/Eyebrow";
import Button from "./ui/Button";

export default function Promotions() {
  const { promotion, contact, brand } = salon;
  if (!promotion) return null;

  const enquire = waLink(
    contact.whatsapp,
    `Hi ${brand.name}, I'd like to enquire about "${promotion.title}".`
  );

  return (
    <section id="promotions" className="section bg-bone">
      <div className="container-lux">
        <Reveal>
          <div className="relative overflow-hidden rounded-sharp bg-noir">
            {/* Image */}
            <div className="absolute inset-0">
              <Image
                src={promotion.image}
                alt=""
                fill
                sizes="100vw"
                className="object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/70 to-transparent" />
            </div>

            {/* Rose hairline frame */}
            <span className="pointer-events-none absolute inset-4 border border-rose/40" aria-hidden="true" />

            {/* Content */}
            <div className="relative grid gap-6 px-8 py-16 sm:px-14 sm:py-20 lg:max-w-2xl lg:px-20">
              <Eyebrow light>{promotion.eyebrow}</Eyebrow>
              <h2 className="font-serif font-light leading-[1.1] text-bone" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
                {promotion.title}
              </h2>
              <p className="max-w-md text-pretty text-bone/70">{promotion.body}</p>
              <div className="pt-2">
                <Button href={enquire} target="_blank" rel="noopener noreferrer" variant="ghost" className="!text-bone !border-bone/40 hover:!border-rose">
                  {promotion.ctaLabel}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
