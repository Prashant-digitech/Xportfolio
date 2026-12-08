"use client";

import { useReducedMotion } from "framer-motion";
import { JOURNEY_CHAPTERS } from "@/data/journey/journeyData";
import { usePortfolio } from "@/components/PortfolioContext";

interface JourneyProgressProps {
  activeChapterId: string;
  scrollProgress: number; // 0..100
  onSelectChapter: (chapterId: string) => void;
}

export default function JourneyProgress({
  activeChapterId,
  scrollProgress,
  onSelectChapter,
}: JourneyProgressProps) {
  const prefersReducedMotion = useReducedMotion();
  const { preferences, mounted } = usePortfolio();
  const instant = mounted && (Boolean(prefersReducedMotion) || preferences.motion !== "full");
  const activeIdx = Math.max(
    0,
    JOURNEY_CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );

  // Path length normalized to 1000 for crisp stroke-dashoffset control
  const totalLen = 1000;
  const dashOffset = instant
    ? 0
    : Math.max(0, totalLen - (scrollProgress / 100) * totalLen);

  return (
    <div
      aria-label="Journey reading and chapter progress"
      className="bg-white/90 dark:bg-[#0B0F17]/90 border-b border-gray-200 dark:border-[#2A3441] backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-wider text-[#003882] dark:text-[#00E5FF] shrink-0">
          <span>Path Progress</span>
          <span className="text-[#4B5563] dark:text-[#94A3B8]">
            {String(activeIdx + 1).padStart(2, "0")} / {String(JOURNEY_CHAPTERS.length).padStart(2, "0")}
          </span>
        </div>

        {/* Luminous SVG Connecting Path */}
        <div className="relative flex-1 max-w-2xl h-6 flex items-center">
          <svg
            viewBox="0 0 1000 32"
            className="w-full h-6 overflow-visible"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(scrollProgress)}
            aria-label={`Story progress ${Math.round(scrollProgress)} percent`}
          >
            <line
              x1="20"
              y1="16"
              x2="980"
              y2="16"
              stroke="#2A3441"
              strokeOpacity="0.45"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="20"
              y1="16"
              x2="980"
              y2="16"
              stroke="#00E5FF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={totalLen}
              strokeDashoffset={dashOffset}
              style={{
                transition: instant ? "none" : "stroke-dashoffset 140ms linear",
              }}
            />
            {JOURNEY_CHAPTERS.map((chap, idx) => {
              const cx = 20 + (idx * 960) / (JOURNEY_CHAPTERS.length - 1);
              const isActive = idx === activeIdx;
              const isCompleted = idx < activeIdx;
              return (
                <g
                  key={chap.id}
                  onClick={() => onSelectChapter(chap.id)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={cx}
                    cy={16}
                    r={isActive ? 9 : 6}
                    fill={isActive ? "#00E5FF" : isCompleted ? "#3B82F6" : "#111827"}
                    stroke={isActive ? "#F8FAFC" : isCompleted ? "#00E5FF" : "#475569"}
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <span className="hidden sm:inline text-[10px] font-mono text-[#4B5563] dark:text-[#94A3B8] shrink-0">
          {JOURNEY_CHAPTERS[activeIdx]?.shortLabel}
        </span>
      </div>
    </div>
  );
}
