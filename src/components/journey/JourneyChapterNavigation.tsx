"use client";

import { useEffect, useRef } from "react";
import { JOURNEY_CHAPTERS } from "@/data/journey/journeyData";
import ScrollableTabStrip from "@/components/ui/ScrollableTabStrip";
import JourneyProgress from "./JourneyProgress";

interface JourneyChapterNavigationProps {
  activeChapterId: string;
  scrollProgress: number;
  onSelectChapter: (chapterId: string) => void;
}

export default function JourneyChapterNavigation({
  activeChapterId,
  scrollProgress,
  onSelectChapter,
}: JourneyChapterNavigationProps) {
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const activeBtn = btnRefs.current[activeChapterId];
    if (activeBtn) {
      activeBtn.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeChapterId]);

  return (
    <div className="sticky top-[62px] sm:top-[68px] z-30">
      <JourneyProgress
        activeChapterId={activeChapterId}
        scrollProgress={scrollProgress}
        onSelectChapter={onSelectChapter}
      />
      <nav
        aria-label="Journey Chapter Navigation"
        className="bg-[#FAFAF7]/95 dark:bg-[#06070A]/95 border-b border-gray-200 dark:border-[#2A3441] backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5">
          <ScrollableTabStrip ariaLabel="Journey chapters" innerClassName="pb-1">
            {JOURNEY_CHAPTERS.map((chap) => {
              const isActive = chap.id === activeChapterId;
              return (
                <button
                  key={chap.id}
                  ref={(el) => {
                    btnRefs.current[chap.id] = el;
                  }}
                  type="button"
                  onClick={() => onSelectChapter(chap.id)}
                  aria-current={isActive ? "step" : undefined}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-mono font-bold whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? "bg-[#003882] border-[#003882] text-white dark:bg-[#00E5FF] dark:border-[#00E5FF] dark:text-[#06070A] shadow-sm"
                      : "bg-white dark:bg-[#111827] border-gray-200 dark:border-[#2A3441] text-[#1E293B] dark:text-[#94A3B8] hover:border-[#003882] dark:hover:border-[#00E5FF] hover:text-[#003882] dark:hover:text-[#F8FAFC]"
                  }`}
                >
                  <span className="opacity-75">{chap.number}</span>
                  <span>{chap.shortLabel}</span>
                </button>
              );
            })}
          </ScrollableTabStrip>
        </div>
      </nav>
    </div>
  );
}
