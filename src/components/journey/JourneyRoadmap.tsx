"use client";

import { Map, ArrowUpRight } from "lucide-react";
import { JOURNEY_ROADMAP_PHASES } from "@/data/journey/journeyData";

interface JourneyRoadmapProps {
  onSelectChapter: (chapterId: string) => void;
}

export default function JourneyRoadmap({ onSelectChapter }: JourneyRoadmapProps) {
  return (
    <section
      id="journey-roadmap"
      aria-labelledby="journey-roadmap-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-gray-200 dark:border-[#2A3441] space-y-8"
    >
      <div className="max-w-3xl space-y-2">
        <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF] inline-flex items-center gap-1.5">
          <Map className="w-4 h-4" aria-hidden="true" />
          <span>Journey Roadmap · 2003 — Present</span>
        </span>
        <h2
          id="journey-roadmap-heading"
          className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]"
        >
          Complete Chronological Roadmap
        </h2>
        <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#94A3B8]">
          Select any phase below to jump back into its illustrated chapter narrative.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {JOURNEY_ROADMAP_PHASES.map((phase) => (
          <button
            key={phase.phase}
            type="button"
            onClick={() => onSelectChapter(phase.anchorId)}
            className="text-left group rounded-2xl p-5 bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF] transition-all flex flex-col justify-between gap-4 cursor-pointer shadow-sm"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[10px] font-mono font-bold uppercase">
                <span className="text-[#003882] dark:text-[#00E5FF]">{phase.phase}</span>
                <span className="text-[#4B5563] dark:text-[#94A3B8]">{phase.period}</span>
              </div>
              <h3 className="text-base font-black text-[#0A0F1D] dark:text-[#F8FAFC] group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] flex items-center justify-between gap-2">
                <span>{phase.title}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </h3>
              <p className="text-xs text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">
                {phase.focus}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-200 dark:border-[#2A3441]">
              {phase.disciplines.map((d) => (
                <span
                  key={d}
                  className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] text-[10px] font-mono text-[#1E293B] dark:text-[#CBD5E1]"
                >
                  {d}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
