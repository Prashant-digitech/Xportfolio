"use client";

import { GraduationCap, Award, Eye } from "lucide-react";
import { JOURNEY_RECORDS, type JourneyTimelineRecord } from "@/data/journey/journeyData";

interface JourneyEducationSectionProps {
  onPreviewRecord: (record: JourneyTimelineRecord) => void;
}

export default function JourneyEducationSection({
  onPreviewRecord,
}: JourneyEducationSectionProps) {
  const educationRecords = JOURNEY_RECORDS.filter(
    (r) => r.category === "Education" || r.category === "Degree"
  );

  return (
    <section
      id="journey-education"
      aria-labelledby="journey-education-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-gray-200 dark:border-[#2A3441] space-y-8"
    >
      <div className="max-w-3xl space-y-2">
        <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF] inline-flex items-center gap-1.5">
          <GraduationCap className="w-4 h-4" aria-hidden="true" />
          <span>Education Archive · Academic Grounding</span>
        </span>
        <h2
          id="journey-education-heading"
          className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]"
        >
          University Degrees &amp; Academic Distinctions
        </h2>
        <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#94A3B8]">
          Verified academic milestones kept strictly distinct from industry employment duration.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {educationRecords.map((rec) => (
          <div
            key={rec.id}
            className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF]/60 transition-colors flex flex-col justify-between gap-4 shadow-sm"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-[#003882]/10 dark:bg-[#00E5FF]/10 text-[#003882] dark:text-[#00E5FF] border border-[#003882]/25 dark:border-[#00E5FF]/30">
                  {rec.startDate && rec.endDate ? `${rec.startDate} – ${rec.endDate}` : rec.completionDate}
                </span>
                <Award className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              </div>

              <h3 className="text-base sm:text-lg font-black text-[#0A0F1D] dark:text-[#F8FAFC] leading-snug">
                {rec.title}
              </h3>

              <p className="text-xs font-mono font-semibold text-[#003882] dark:text-[#00E5FF]">
                {rec.institution}
              </p>

              <p className="text-xs text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">
                {rec.description}
              </p>

              {rec.completionDate && (
                <p className="text-[11px] font-mono text-[#6B7280] dark:text-[#94A3B8]">
                  Conferred / Exam: {rec.completionDate}
                </p>
              )}
            </div>

            {rec.image && (
              <button
                type="button"
                onClick={() => onPreviewRecord(rec)}
                className="w-full min-h-[40px] px-3.5 py-2 rounded-xl bg-gray-100 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] text-xs font-mono font-bold uppercase text-[#0A0F1D] dark:text-[#F8FAFC] flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-[#003882] dark:text-[#00E5FF]" aria-hidden="true" />
                <span>View Verified Record</span>
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
