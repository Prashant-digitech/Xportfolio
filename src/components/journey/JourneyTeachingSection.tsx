"use client";

import { Users, CheckCircle2 } from "lucide-react";
import { JOURNEY_RECORDS } from "@/data/journey/journeyData";

export default function JourneyTeachingSection() {
  const teachingRoles = JOURNEY_RECORDS.filter(
    (r) => r.category === "Teaching" || r.id === "emp-ducat"
  );

  return (
    <section
      id="journey-teaching"
      aria-labelledby="journey-teaching-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-gray-200 dark:border-[#2A3441] space-y-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF] inline-flex items-center gap-1.5">
            <Users className="w-4 h-4" aria-hidden="true" />
            <span>Teaching &amp; Mentoring · 2,000+ Learners Guided</span>
          </span>
          <h2
            id="journey-teaching-heading"
            className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]"
          >
            Educator &amp; Design Cohort Mentorship
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#94A3B8]">
            Chronological teaching history from engineering lectures and computer science instruction to UI/UX and graphic design studio cohorts.
          </p>
        </div>

        <div className="px-4 py-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
          2,000+ Students Mentored Across Cohorts
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {teachingRoles.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl p-6 bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] space-y-3 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                {item.designation || item.category}
              </span>
              <span className="text-xs font-mono text-[#4B5563] dark:text-[#94A3B8]">
                {item.startDate} – {item.endDate}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-black text-[#0A0F1D] dark:text-[#F8FAFC]">
              {item.organization}
            </h3>

            <p className="text-xs sm:text-sm text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
              {item.description}
            </p>

            {item.highlights && (
              <ul className="space-y-1.5 pt-1">
                {item.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs text-[#4B5563] dark:text-[#94A3B8]"
                  >
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
