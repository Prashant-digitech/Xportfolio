"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowLeft, ArrowRight, Eye } from "lucide-react";
import type { JourneyChapter, JourneyTimelineRecord } from "@/data/journey/journeyData";
import JourneyIllustration from "./JourneyIllustration";

interface JourneyChapterCardProps {
  chapter: JourneyChapter;
  index: number;
  totalChapters: number;
  linkedRecords: JourneyTimelineRecord[];
  isActive: boolean;
  onNavigateChapter: (chapterId: string) => void;
  prevChapterId?: string;
  nextChapterId?: string;
  onPreviewRecord?: (record: JourneyTimelineRecord) => void;
}

export default function JourneyChapterCard({
  chapter,
  index,
  linkedRecords,
  isActive,
  onNavigateChapter,
  prevChapterId,
  nextChapterId,
  onPreviewRecord,
}: JourneyChapterCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const isReversed = index % 2 === 1;

  return (
    <article
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="scroll-mt-36 relative"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0.9, y: 18 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`rounded-3xl p-6 sm:p-8 lg:p-10 bg-white dark:bg-[#111827] border transition-colors shadow-xl ${
          isActive
            ? "border-[#003882] dark:border-[#00E5FF]/70"
            : "border-gray-200 dark:border-[#2A3441]"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Illustration Side */}
          <div className={`lg:col-span-6 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
            <JourneyIllustration
              src={chapter.illustration}
              alt={chapter.illustrationAlt}
              chapterNumber={chapter.number}
            />
          </div>

          {/* Narrative Side */}
          <div className={`lg:col-span-6 space-y-5 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/25 dark:border-[#00E5FF]/35 text-[11px] font-mono font-bold uppercase tracking-wider text-[#003882] dark:text-[#00E5FF]">
                {chapter.chapterBadge}
              </span>
              <span className="text-xs font-mono font-bold text-[#4B5563] dark:text-[#94A3B8]">
                {chapter.period}
              </span>
            </div>

            <div className="space-y-2">
              <h2
                id={`${chapter.id}-title`}
                className="text-2xl sm:text-3xl font-black tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]"
              >
                {chapter.title}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#003882] dark:text-[#00E5FF]">
                {chapter.subtitle}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
              {chapter.story}
            </p>

            {/* Verified Milestones List */}
            <ul className="space-y-2 pt-1">
              {chapter.keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#374151] dark:text-[#94A3B8]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#003882] dark:text-[#00E5FF] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Linked Verified Evidence Chips */}
            {linkedRecords.length > 0 && (
              <div className="pt-2 flex flex-wrap gap-2">
                {linkedRecords.slice(0, 3).map((rec) =>
                  rec.image || rec.pdfUrl ? (
                    <button
                      key={rec.id}
                      type="button"
                      onClick={() => onPreviewRecord?.(rec)}
                      className="min-h-[36px] px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] text-[11px] font-mono font-bold text-[#0A0F1D] dark:text-[#F8FAFC] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#003882] dark:text-[#00E5FF]" aria-hidden="true" />
                      <span>{rec.title.split("—")[0].trim()}</span>
                    </button>
                  ) : null
                )}
              </div>
            )}

            {/* Prev / Next Chapter Navigation */}
            <div className="pt-4 border-t border-gray-200 dark:border-[#2A3441] flex items-center justify-between gap-3">
              {prevChapterId ? (
                <button
                  type="button"
                  onClick={() => onNavigateChapter(prevChapterId)}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] text-xs font-mono font-bold text-[#4B5563] dark:text-[#94A3B8] hover:text-[#0A0F1D] dark:hover:text-[#F8FAFC] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Previous Chapter</span>
                </button>
              ) : (
                <span />
              )}

              {nextChapterId && (
                <button
                  type="button"
                  onClick={() => onNavigateChapter(nextChapterId)}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/30 dark:border-[#00E5FF]/40 text-xs font-mono font-bold text-[#003882] dark:text-[#00E5FF] hover:bg-[#003882] hover:text-white dark:hover:bg-[#00E5FF] dark:hover:text-[#06070A] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span>Next Chapter</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </article>
  );
}
