"use client";

import React from "react";
import { JOURNEY_CHAPTERS } from "@/data/journey/journeyData";

export interface JourneyTimelineNavigatorProps {
  activeChapterId: string;
  scrollProgress: number;
  onSelectChapter: (chapterId: string) => void;
}

export default function JourneyTimelineNavigator({
  activeChapterId,
  scrollProgress,
  onSelectChapter,
}: JourneyTimelineNavigatorProps) {
  const activeIdx = Math.max(
    0,
    JOURNEY_CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const totalChapters = JOURNEY_CHAPTERS.length;

  return (
    <aside
      aria-label="Floating Chapter Timeline Navigator"
      data-journey-navigator="desktop"
      className="fixed right-2.5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end pointer-events-none"
    >
      <div className="group pointer-events-auto rounded-2xl bg-[#0B0F17]/92 border border-[#2A3441] hover:border-[#00E5FF]/50 backdrop-blur-md p-2.5 hover:p-3.5 shadow-2xl space-y-3 w-[44px] hover:w-[196px] focus-within:w-[196px] focus-within:p-3.5 transition-all duration-300 overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-widest border-b border-[#2A3441] pb-2 whitespace-nowrap">
          <span className="group-hover:hidden group-focus-within:hidden w-full text-center" style={{ color: "#00E5FF" }}>
            {String(activeIdx + 1).padStart(2, "0")}/{String(totalChapters).padStart(2, "0")}
          </span>
          <span className="hidden group-hover:inline group-focus-within:inline" style={{ color: "#00E5FF" }}>
            CHAPTER {String(activeIdx + 1).padStart(2, "0")} / {String(totalChapters).padStart(2, "0")}
          </span>
          <span className="hidden group-hover:inline group-focus-within:inline text-[#94A3B8]">
            {Math.round(scrollProgress)}%
          </span>
        </div>

        <nav aria-label="Jump to career chapter" className="relative pl-4 space-y-3">
          {/* Background vertical spine */}
          <div
            aria-hidden="true"
            className="absolute left-[5px] top-1.5 bottom-1.5 w-[2px] bg-[#2A3441] rounded-full"
          />
          {/* Active glowing progress fill */}
          <div
            aria-hidden="true"
            className="absolute left-[5px] top-1.5 w-[2px] rounded-full transition-all duration-300"
            style={{
              height: `${Math.max(8, (activeIdx / Math.max(1, totalChapters - 1)) * 100)}%`,
              maxHeight: "calc(100% - 12px)",
              background: "linear-gradient(180deg, #00E5FF 0%, #3B82F6 60%, #8B5CF6 100%)",
              boxShadow: "0 0 8px rgba(0,229,255,0.65)",
            }}
          />

          {JOURNEY_CHAPTERS.map((chap, idx) => {
            const isActive = idx === activeIdx;
            const isCompleted = idx < activeIdx;

            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => onSelectChapter(chap.id)}
                aria-current={isActive ? "step" : undefined}
                aria-label={`${chap.number} · ${chap.shortLabel}`}
                title={`${chap.number} · ${chap.shortLabel}`}
                className="relative w-full text-left flex items-center gap-2.5 group/btn cursor-pointer py-1 focus:outline-none whitespace-nowrap"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-4 w-3 h-3 rounded-full border-2 transition-all shrink-0 ${
                    isActive
                      ? "bg-[#00E5FF] border-[#F8FAFC] scale-110 shadow-[0_0_10px_#00E5FF]"
                      : isCompleted
                        ? "bg-[#3B82F6] border-[#00E5FF]"
                        : "bg-[#111827] border-[#475569] group-hover/btn:border-[#00E5FF]"
                  }`}
                />
                <span
                  className={`opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 text-[11px] font-mono truncate ${
                    isActive
                      ? "font-extrabold text-[#F8FAFC]"
                      : isCompleted
                        ? "font-semibold text-[#CBD5E1] group-hover/btn:text-[#00E5FF]"
                        : "text-[#94A3B8] group-hover/btn:text-[#F8FAFC]"
                  }`}
                >
                  {chap.number} · {chap.shortLabel}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
