"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import ParticleReveal from "./ParticleReveal";

interface JourneyIllustrationProps {
  src: string;
  mobileSrc?: string;
  particleMapUrl?: string;
  alt: string;
  priority?: boolean;
  aspectClass?: string;
  chapterNumber?: string;
  themeLine?: string;
  accentColor?: string;
  secondaryAccent?: string;
  className?: string;
}

export default function JourneyIllustration({
  src,
  mobileSrc,
  particleMapUrl,
  alt,
  priority = false,
  aspectClass = "aspect-video",
  chapterNumber,
  themeLine,
  accentColor = "#00E5FF",
  secondaryAccent = "#8B5CF6",
  className = "",
}: JourneyIllustrationProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const resolvedSrc = isMobile && mobileSrc ? mobileSrc : src;

  const frame = (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-[#2A3441] bg-[#06070A] shadow-2xl ${aspectClass}`}
    >
      <Image
        src={resolvedSrc}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 820px"
        className="object-cover object-center"
      />

      {/* Subtle cinematic vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070A]/80 via-transparent to-[#06070A]/25"
      />

      {chapterNumber && (
        <div
          className="pointer-events-none absolute top-3 left-3 px-3 py-1 rounded-full bg-[#06070A]/85 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold uppercase tracking-widest"
          style={{ color: accentColor }}
        >
          Chapter {chapterNumber}
        </div>
      )}

      {themeLine && (
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-[#06070A]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono font-bold uppercase tracking-wider text-[#F8FAFC]">
          <span className="line-clamp-2 sm:truncate leading-snug">{themeLine}</span>
          <span className="shrink-0" style={{ color: accentColor }}>
            16:9 // 3D
          </span>
        </div>
      )}
    </div>
  );

  if (particleMapUrl) {
    return (
      <ParticleReveal
        particleMapUrl={particleMapUrl}
        accentColor={accentColor}
        secondaryColor={secondaryAccent}
        className={`rounded-2xl ${className}`}
      >
        {frame}
      </ParticleReveal>
    );
  }

  return <div className={className}>{frame}</div>;
}
