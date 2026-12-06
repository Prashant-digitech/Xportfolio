"use client";

import Link from "next/link";
import { Layers, ArrowUpRight } from "lucide-react";
import { CREATIVE_MILESTONE_PROJECTS } from "@/data/journey/journeyData";

export default function JourneyCreativeMilestones() {
  return (
    <section
      id="journey-milestones"
      aria-labelledby="journey-milestones-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-gray-200 dark:border-[#2A3441] space-y-8"
    >
      <div className="max-w-3xl space-y-2">
        <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF] inline-flex items-center gap-1.5">
          <Layers className="w-4 h-4" aria-hidden="true" />
          <span>Creative Project Milestones · Real Portfolio Links</span>
        </span>
        <h2
          id="journey-milestones-heading"
          className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]"
        >
          Products, Explorations &amp; Creative Works
        </h2>
        <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#94A3B8]">
          Each milestone is clearly classified—distinguishing implemented production client systems from UX case studies, explorations, and concepts.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CREATIVE_MILESTONE_PROJECTS.map((proj) => (
          <Link
            key={proj.id}
            href={proj.href}
            className="group rounded-2xl p-5 bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF] transition-all flex flex-col justify-between gap-4 shadow-sm"
          >
            <div className="space-y-2.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-[#003882]/10 dark:bg-[#00E5FF]/10 text-[#003882] dark:text-[#00E5FF] border border-[#003882]/25 dark:border-[#00E5FF]/30">
                {proj.classification}
              </span>
              <h3 className="text-base font-black uppercase text-[#0A0F1D] dark:text-[#F8FAFC] group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors flex items-center justify-between gap-2">
                <span>{proj.title}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </h3>
              <p className="text-[11px] font-mono text-[#003882] dark:text-[#00E5FF]">
                {proj.discipline}
              </p>
              <p className="text-xs text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">
                {proj.summary}
              </p>
            </div>

            <span className="pt-3 border-t border-gray-200 dark:border-[#2A3441] text-[10px] font-mono text-[#6B7280] dark:text-[#94A3B8]">
              {proj.proofNote}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
