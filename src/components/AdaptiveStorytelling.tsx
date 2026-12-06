"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, ArrowUpRight, RotateCcw } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioContext";
import { getAdaptiveRecommendations } from "@/utils/universeCatalog";
import { getTelemetrySummary, clearTelemetryData } from "@/utils/telemetry";

export default function AdaptiveStorytelling() {
  const pathname = usePathname();
  const { experienceLens, setExperienceLens } = usePortfolio();
  const [visitedPaths, setVisitedPaths] = useState<string[]>([]);

  useEffect(() => {
    const summary = getTelemetrySummary();
    if (summary.consentGranted) {
      setVisitedPaths(summary.recentEvents.map((e) => e.route));
    } else {
      setVisitedPaths([]);
    }
  }, [pathname]);

  const { headline, rationale, items } = getAdaptiveRecommendations(pathname, experienceLens, visitedPaths, 3);

  const handleResetContext = () => {
    setExperienceLens("complete");
    clearTelemetryData();
    setVisitedPaths([]);
  };

  if (!items.length || pathname === "/contact") return null;

  return (
    <aside
      aria-label="Contextual Next Exploration Recommendations"
      className="py-12 border-t border-gray-200 dark:border-[#2A3441] bg-[#FAFAF7] dark:bg-[#070A11] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Adaptive Storytelling · Session-Aware Guidance
            </span>
            <h2 className="text-lg sm:text-2xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white mt-1">
              {headline}
            </h2>
            <p className="text-xs text-gray-600 dark:text-[#94A3B8] mt-0.5 max-w-2xl">
              {rationale}
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetContext}
            className="self-start sm:self-auto px-3 py-1.5 rounded-lg border border-gray-200 dark:border-[#2A3441] text-[10px] font-mono font-bold uppercase text-gray-600 dark:text-gray-300 hover:border-[#00E5FF] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>Reset Context</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group p-4 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF] transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-[#003882] dark:text-[#00E5FF]">
                  {item.discipline} · {item.proofStatus}
                </span>
                <h3 className="text-sm font-black uppercase text-[#0A0F1D] dark:text-white group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] mt-1">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-[#94A3B8] mt-1 line-clamp-2">
                  {item.subtitle}
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold uppercase text-[#003882] dark:text-[#00E5FF] flex items-center justify-between pt-2 border-t border-gray-100 dark:border-white/5">
                <span>Continue Path</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
