"use client";

import {
  JOURNEY_CHAPTERS,
  JOURNEY_RECORDS,
  type JourneyTimelineRecord,
} from "@/data/journey/journeyData";
import JourneyChapterCard from "./JourneyChapterCard";

interface JourneyStoryTimelineProps {
  activeChapterId: string;
  onNavigateChapter: (chapterId: string) => void;
  onPreviewRecord: (record: JourneyTimelineRecord) => void;
}

export default function JourneyStoryTimeline({
  activeChapterId,
  onNavigateChapter,
  onPreviewRecord,
}: JourneyStoryTimelineProps) {
  return (
    <section
      id="journey-chapters"
      aria-label="Six Illustrated Career Chapters"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10 relative overflow-x-clip"
    >
      <div className="max-w-3xl space-y-2">
        <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
          Five Documentary Chapters
        </span>
        <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
          Every Chapter Built the Designer
        </h2>
        <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
          Scroll naturally as particles assemble each chapter illustration—connecting verified academic roots, classroom mentorship, visual artistry, UX systems, and live digital products.
        </p>
      </div>

      <div className="relative space-y-10 sm:space-y-14">
        {/* Subtle vertical luminous spine connecting chapters on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-px -translate-x-1/2 bg-gradient-to-b from-[#00E5FF]/40 via-[#3B82F6]/30 to-[#F5BA42]/40 pointer-events-none"
        />

        {JOURNEY_CHAPTERS.map((chapter, idx) => {
          const linkedRecords = JOURNEY_RECORDS.filter((r) =>
            chapter.recordIds.includes(r.id)
          );
          return (
            <JourneyChapterCard
              key={chapter.id}
              chapter={chapter}
              index={idx}
              totalChapters={JOURNEY_CHAPTERS.length}
              linkedRecords={linkedRecords}
              isActive={activeChapterId === chapter.id}
              onNavigateChapter={onNavigateChapter}
              prevChapterId={idx > 0 ? JOURNEY_CHAPTERS[idx - 1].id : undefined}
              nextChapterId={
                idx < JOURNEY_CHAPTERS.length - 1
                  ? JOURNEY_CHAPTERS[idx + 1].id
                  : undefined
              }
              onPreviewRecord={onPreviewRecord}
            />
          );
        })}
      </div>
    </section>
  );
}
