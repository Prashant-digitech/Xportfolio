"use client";

import { Briefcase, CheckCircle2, Eye } from "lucide-react";
import { JOURNEY_RECORDS, type JourneyTimelineRecord } from "@/data/journey/journeyData";

interface JourneyProfessionalExperienceProps {
  onPreviewRecord: (record: JourneyTimelineRecord) => void;
}

export default function JourneyProfessionalExperience({
  onPreviewRecord,
}: JourneyProfessionalExperienceProps) {
  const roles = JOURNEY_RECORDS.filter(
    (r) => r.category === "Employment" || r.category === "Freelance and Consulting"
  );

  return (
    <section
      id="journey-experience"
      aria-labelledby="journey-experience-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-gray-200 dark:border-[#2A3441] space-y-8"
    >
      <div className="max-w-3xl space-y-2">
        <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF] inline-flex items-center gap-1.5">
          <Briefcase className="w-4 h-4" aria-hidden="true" />
          <span>Professional Experience · Industry &amp; Consulting</span>
        </span>
        <h2
          id="journey-experience-heading"
          className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]"
        >
          Verified Employment &amp; Consulting Practice
        </h2>
        <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#94A3B8]">
          Organizations, designations, and verified responsibilities separated cleanly from academic degrees.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roles.map((role) => (
          <article
            key={role.id}
            className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] space-y-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-[#3B82F6]/15 text-[#003882] dark:text-[#3B82F6] border border-[#3B82F6]/30">
                {role.category}
              </span>
              <span className="text-xs font-mono font-bold text-[#4B5563] dark:text-[#94A3B8]">
                {role.startDate} – {role.endDate}
              </span>
            </div>

            <div>
              <h3 className="text-lg font-black text-[#0A0F1D] dark:text-[#F8FAFC]">
                {role.title}
              </h3>
              <p className="text-xs font-mono font-bold text-[#003882] dark:text-[#00E5FF] mt-0.5">
                {role.organization}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
              {role.description}
            </p>

            {role.highlights && (
              <ul className="space-y-1.5">
                {role.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs text-[#4B5563] dark:text-[#94A3B8]"
                  >
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-[#003882] dark:text-[#00E5FF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            {role.image && (
              <button
                type="button"
                onClick={() => onPreviewRecord(role)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-gray-100 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] text-xs font-mono font-bold text-[#0A0F1D] dark:text-[#F8FAFC] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[#003882] dark:text-[#00E5FF]" aria-hidden="true" />
                <span>View Document Record</span>
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
