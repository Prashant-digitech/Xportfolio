"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Compass, ArrowDown, Map, Sparkles } from "lucide-react";
import { JOURNEY_AT_A_GLANCE } from "@/data/journey/journeyData";

interface JourneyHeroProps {
  onStartJourney: () => void;
  onViewRoadmap: () => void;
}

export default function JourneyHero({ onStartJourney, onViewRoadmap }: JourneyHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="journey-hero"
      aria-labelledby="journey-hero-heading"
      className="relative overflow-hidden border-b border-gray-200 dark:border-[#2A3441] bg-[#FAFAF7] dark:bg-[#06070A]"
    >
      {/* Subtle atmospheric glow behind right illustration while preserving left negative space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 h-[420px] w-[420px] rounded-full bg-[#00E5FF]/10 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 space-y-10 relative z-10">
        {/* 1. Wide Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Typography Column (Generous dark/clean negative space) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.96, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/25 dark:border-[#00E5FF]/35 text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#003882] dark:text-[#00E5FF]">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>MY JOURNEY</span>
            </div>

            <h1
              id="journey-hero-heading"
              className="text-3xl sm:text-5xl xl:text-[3.4rem] font-black uppercase tracking-tight leading-[1.06] text-[#0A0F1D] dark:text-[#F8FAFC]"
            >
              Every Chapter
              <span className="block">
                Shaped the <span className="text-[#003882] dark:text-[#00E5FF]">Craft</span>.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#94A3B8] leading-relaxed max-w-xl">
              A journey through learning, technology, teaching and creative practice — evolving into a multidisciplinary designer and creative technologist.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onStartJourney}
                className="min-h-[44px] px-5 py-3 rounded-xl bg-[#003882] hover:bg-[#002B66] dark:bg-[#00E5FF] dark:hover:bg-[#00CCE5] text-white dark:text-[#06070A] font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <span>Start the Journey</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onViewRoadmap}
                className="min-h-[44px] px-5 py-3 rounded-xl border border-gray-300 dark:border-[#2A3441] bg-white dark:bg-[#111827] hover:border-[#003882] dark:hover:border-[#00E5FF] text-[#0A0F1D] dark:text-[#F8FAFC] font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <Map className="w-4 h-4 text-[#003882] dark:text-[#00E5FF]" aria-hidden="true" />
                <span>View Complete Roadmap</span>
              </button>
            </div>
          </motion.div>

          {/* Right Wide Mountain Landscape Illustration */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.94, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-gray-200 dark:border-[#2A3441] bg-[#06070A] shadow-2xl">
              <Image
                src="/illustrations/journey/journey-hero.svg"
                alt="Twilight mountain landscape with a glowing cyan and warm-gold winding path ascending toward a summit and the recurring explorer standing on the ridge."
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-center"
              />
              {/* Subtle illuminated path pulse overlay when motion is enabled */}
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0.15 }}
                  animate={{ opacity: [0.15, 0.35, 0.15] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-[#00E5FF]/5 to-[#F5BA42]/10"
                />
              )}
              <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#06070A]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono text-[#94A3B8]">
                <span className="flex items-center gap-1.5 text-[#00E5FF] font-bold uppercase">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  6 Illustrated Chapters · Verified Career Autobiography
                </span>
                <span className="text-[#F8FAFC]">2003 — Present</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 2. Journey at a Glance */}
        <div
          aria-label="Journey at a Glance"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2"
        >
          {JOURNEY_AT_A_GLANCE.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl p-4 sm:p-5 bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] shadow-sm space-y-1.5"
            >
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF] block">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
                {item.value}
              </div>
              <p className="text-xs text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
