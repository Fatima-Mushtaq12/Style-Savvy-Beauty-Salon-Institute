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

// Build a Facebook video plugin embed URL from a reel/video link.
function fbEmbedSrc(url) {
  const href = encodeURIComponent(url);
  return `https://www.facebook.com/plugins/video.php?href=${href}&show_text=false&width=267&height=476&t=0`;
}

function PlayIcon({ className = "" }) {
  return (
    <span className={`relative flex h-14 w-14 items-center justify-center rounded-full border border-bone/50 ${className}`}>
      <span className="absolute inset-0 rounded-full bg-champagne/30 animate-pulseRing" aria-hidden="true" />
      <svg viewBox="0 0 24 24" className="relative ml-1 h-5 w-5 fill-bone" aria-hidden="true">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}

function ReelCard({ video, index }) {
  // Embed the real player (shows the actual thumbnail) when flagged for Facebook.
  const canEmbed = video.embed && video.platform === "facebook";

  return (
    <Reveal delay={(index % 4) * 0.07}>
      <figure className="group mx-auto w-full max-w-[300px]">
        <div className="relative aspect-[267/476] w-full overflow-hidden rounded-sharp border border-bone/10 bg-noir/40">
          {canEmbed ? (
            <iframe
              src={fbEmbedSrc(video.url)}
              title={video.title}
              loading="lazy"
              scrolling="no"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full"
              style={{ border: "none", overflow: "hidden" }}
            />
          ) : (
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch "${video.title}" on ${PLATFORM_LABEL[video.platform] || "social media"}`}
              className="block h-full w-full"
            >
              <Image
                src={video.poster}
                alt={video.title}
                fill
                sizes="(max-width: 640px) 100vw, 300px"
                className="object-cover transition-transform duration-700 ease-lux group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/15 to-noir/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <PlayIcon className="transition-transform duration-500 ease-lux group-hover:scale-110" />
              </div>
            </a>
          )}
        </div>

        {/* Caption */}
        <figcaption className="mt-4 flex items-center justify-between gap-3">
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline font-serif text-lg font-light text-bone"
          >
            {video.title}
          </a>
          <span className="whitespace-nowrap font-sans text-[0.6rem] uppercase tracking-[0.18em] text-champagne">
            {PLATFORM_LABEL[video.platform] || "Watch"}
          </span>
        </figcaption>
      </figure>
    </Reveal>
  );
}

export default function VideoPortfolio() {
  const { videos } = salon;
  if (!videos?.length) return null;

  return (
    <section id="portfolio" className="section bg-noir">
      <div className="container-lux">
        <SectionHeading
          number="04"
          eyebrow="In Motion"
          title="See the artistry in motion."
          intro="Real reels from our chair — watch them right here, or tap to open on Facebook."
          light
        />

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((v, i) => (
            <ReelCard key={v.id} video={v} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
