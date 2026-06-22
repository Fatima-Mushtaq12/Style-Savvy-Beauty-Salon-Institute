"use client";

import Image from "./ui/SmartImage";
import { salon } from "@/data/salon-data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

function TeamCard({ member, index }) {
  return (
    <Reveal delay={(index % 4) * 0.07} className="group w-[78vw] shrink-0 snap-start sm:w-auto">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sharp">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="(max-width: 640px) 78vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-lux group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/75 via-transparent to-transparent" />

        {/* Bio reveal */}
        <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 ease-lux group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-pretty text-sm text-bone/90">{member.bio}</p>
        </div>
      </div>

      <div className="mt-4">
        <h3 className="font-serif text-xl font-light text-espresso">{member.name}</h3>
        <span className="mt-2 block h-px w-8 bg-champagne" />
        <p className="mt-3 font-sans text-[0.7rem] uppercase tracking-[0.16em] text-muted">{member.role}</p>
        <p className="mt-1 font-sans text-[0.78rem] text-ink">{member.specialty}</p>
      </div>
    </Reveal>
  );
}

export default function Team() {
  const { team } = salon;
  return (
    <section id="team" className="section bg-bone">
      <div className="container-lux">
        <SectionHeading
          number="05"
          eyebrow="The Artists"
          title="The hands behind the craft."
          intro="A small, devoted team of specialists — choose the artist whose work speaks to you."
        />

        {/* Mobile: snap carousel · Desktop: grid */}
        <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4 lg:gap-8">
          {team.map((m, i) => (
            <TeamCard key={m.id} member={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
