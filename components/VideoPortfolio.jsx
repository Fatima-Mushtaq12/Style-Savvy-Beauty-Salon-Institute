"use client";

import Image from "./ui/SmartImage";
import { salon } from "@/data/salon-data";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const PLATFORM_LABEL = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
};

function PlayIcon({ className = "" }) {
  return (
    <span className={`relative flex h-16 w-16 items-center justify-center rounded-full border border-bone/50 ${className}`}>
      <span className="absolute inset-0 rounded-full bg-champagne/30 animate-pulseRing" aria-hidden="true" />
      <svg viewBox="0 0 24 24" className="relative ml-1 h-5 w-5 fill-bone" aria-hidden="true">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}

function VideoCard({ video, featured = false }) {
  return (
    <Reveal className={featured ? "lg:col-span-2" : ""}>
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative block overflow-hidden rounded-sharp ${
          featured ? "aspect-video" : "aspect-[4/5] lg:aspect-square"
        }`}
        aria-label={`Watch "${video.title}" on ${PLATFORM_LABEL[video.platform] || "social media"}`}
      >
        <Image
          src={video.poster}
          alt={video.title}
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 100vw, 33vw"}
          className="object-cover transition-transform duration-700 ease-lux group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/20 to-noir/10" />

        {/* Play */}
        <div className="absolute inset-0 flex items-center justify-center">
          <PlayIcon className="transition-transform duration-500 ease-lux group-hover:scale-110" />
        </div>

        {/* Meta */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
          <h3 className="font-serif text-lg font-light text-bone">{video.title}</h3>
          <span className="whitespace-nowrap font-sans text-[0.62rem] uppercase tracking-[0.18em] text-champagne">
            {PLATFORM_LABEL[video.platform] || "Watch"}
          </span>
        </div>
      </a>
    </Reveal>
  );
}

export default function VideoPortfolio() {
  const { videos } = salon;
  if (!videos?.length) return null;

  const [feature, ...rest] = videos;

  return (
    <section id="portfolio" className="section bg-noir">
      <div className="container-lux">
        <SectionHeading
          number="04"
          eyebrow="In Motion"
          title="See the artistry in motion."
          intro="Real moments from our chairs — opens directly on our Instagram, TikTok and Facebook."
          light
        />

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <VideoCard video={feature} featured />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3">
            {rest.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
