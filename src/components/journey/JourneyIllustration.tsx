"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface JourneyIllustrationProps {
  src: string;
  alt: string;
  priority?: boolean;
  aspectClass?: string;
  chapterNumber?: string;
  className?: string;
}

export default function JourneyIllustration({
  src,
  alt,
  priority = false,
  aspectClass = "aspect-video",
  chapterNumber,
  className = "",
}: JourneyIllustrationProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0.92, scale: 0.985 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`relative w-full overflow-hidden rounded-2xl border border-gray-200 dark:border-[#2A3441] bg-[#06070A] shadow-2xl ${aspectClass} ${className}`}
    >
      {/* Subtle controlled ambient cyan edge glow (disabled on reduced motion) */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-tr from-[#00E5FF]/15 via-transparent to-[#3B82F6]/15 opacity-70"
        />
      )}

      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 720px"
        className="object-cover object-center"
      />

      {chapterNumber && (
        <div className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#06070A]/80 backdrop-blur-md border border-[#00E5FF]/35 text-[10px] font-mono font-bold uppercase tracking-widest text-[#00E5FF]">
          Chapter {chapterNumber}
        </div>
      )}
    </motion.div>
  );
}
