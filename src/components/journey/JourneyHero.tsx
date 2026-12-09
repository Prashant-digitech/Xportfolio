"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Compass, ArrowDown, Map, Sparkles } from "lucide-react";
import { JOURNEY_COUNTERS } from "@/data/journey/journeyData";
import { usePortfolio } from "@/components/PortfolioContext";
import ParticleCanvas from "./ParticleCanvas";
import AchievementCounter from "./AchievementCounter";

interface JourneyHeroProps {
  onStartJourney: () => void;
  onViewRoadmap: () => void;
}

export default function JourneyHero({ onStartJourney, onViewRoadmap }: JourneyHeroProps) {
  const prefersReduced = useReducedMotion();
  const { preferences, mounted } = usePortfolio();
  const instant = mounted && (Boolean(prefersReduced) || preferences.motion !== "full");

  return (
    <section
      id="journey-hero"
      aria-labelledby="journey-hero-heading"
      className="relative overflow-hidden border-b border-[#2A3441] bg-[#06070A] text-[#F8FAFC]"
    >
      {/* Atmospheric Cyan & Violet Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[380px] rounded-full bg-[#00E5FF]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 h-[320px] w-[320px] rounded-full bg-[#8B5CF6]/12 blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20 space-y-12 relative z-10">
        {/* Chapter 00: Cinematic Opening Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Narrative Reveal */}
          <div className="lg:col-span-6 space-y-5">
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: instant ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex flex-wrap items-center gap-2"
            >
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111827] border border-[#00E5FF]/35 text-[11px] font-mono font-bold uppercase tracking-[0.22em]"
                style={{ color: "#00E5FF" }}
              >
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>THE PRASHANT EXPERIENCE</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-[#1A1F2B] border border-[#2A3441] text-[11px] font-mono font-bold uppercase tracking-wider text-[#F8FAFC]">
                10+ YEARS OF EXPERIENCE
              </span>
            </motion.div>

            <motion.h1
              id="journey-hero-heading"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: instant ? 0 : 0.55, delay: instant ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="keep-white text-3xl sm:text-5xl xl:text-[3.5rem] font-black uppercase tracking-tight leading-[1.04]"
              style={{ color: "#F8FAFC" }}
            >
              EVERY CHAPTER
              <span className="block" style={{ color: "#00E5FF" }}>
                BUILT THE DESIGNER.
              </span>
            </motion.h1>

            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: instant ? 0 : 0.55, delay: instant ? 0 : 0.14 }}
              className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-xl"
            >
              An evolving journey through engineering, education, creativity, design and digital innovation. From engineering foundations to teaching 2,000+ learners, crafting visual stories, and shipping digital ecosystems.
            </motion.p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onStartJourney}
                className="min-h-[44px] px-5 py-3 rounded-xl bg-[#00E5FF] hover:bg-[#38EDFF] text-[#06070A] font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-[0_0_25px_rgba(0,229,255,0.28)] transition-all cursor-pointer"
              >
                <span>SCROLL TO EXPLORE MY JOURNEY</span>
                <ArrowDown
                  className={`w-4 h-4 ${instant ? "" : "animate-bounce"}`}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onViewRoadmap}
                className="min-h-[44px] px-5 py-3 rounded-xl border border-[#2A3441] bg-[#111827] hover:border-[#00E5FF] text-[#F8FAFC] font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <Map className="w-4 h-4" style={{ color: "#00E5FF" }} aria-hidden="true" />
                <span>Career Roadmap</span>
              </button>
            </div>
          </div>

          {/* Right P-Monogram Particle Convergence Stage (never blocks scroll) */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-3xl border border-[#2A3441] bg-[#07090F] shadow-2xl overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.12),rgba(139,92,246,0.06)_48%,transparent_75%)]"
              />

              {/* Single cyan particle -> orbital ring -> P monogram particle engine */}
              <ParticleCanvas
                mode="opening-monogram"
                accentColor="#00E5FF"
                secondaryColor="#8B5CF6"
                className="w-full h-full"
              />

              <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-widest">
                <span
                  className="px-2.5 py-1 rounded-full bg-[#06070A]/85 border border-[#00E5FF]/30 font-bold flex items-center gap-1.5"
                  style={{ color: "#00E5FF" }}
                >
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  <span>Chapter 00 // Origin Particle</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#06070A]/85 border border-[#2A3441] text-[#94A3B8]">
                  2003 — Present
                </span>
              </div>

              <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#06070A]/85 backdrop-blur-md border border-white/10 text-[10px] font-mono text-[#94A3B8]">
                <span style={{ color: "#00E5FF" }} className="font-bold uppercase">
                  5 Documentary Chapters · Scroll-Linked Particles
                </span>
                <span className="text-[#F8FAFC]">P Monogram Formation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Achievement Visualization Counters */}
        <div
          aria-label="Verified Career Achievements"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {JOURNEY_COUNTERS.map((stat) => (
            <AchievementCounter
              key={stat.id}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              detail={stat.detail}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
