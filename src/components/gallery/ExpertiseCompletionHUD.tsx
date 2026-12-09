"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Target,
  Layers,
  Film,
  MonitorSmartphone,
  ArrowUpRight,
} from "lucide-react";
import { CREATIVE_CATEGORIES } from "@/data/gallery/categories";
import { uxProjectsList } from "@/data/uxProjects";

export interface ExpertiseProgressItem {
  id: string;
  label: string;
  group: "UI/UX" | "Multimedia" | "Creative Gallery";
  published: number;
  target: number;
  percent: number;
  remaining: number;
  href: string;
  accent: string;
}

const UX_TARGET = 16;
const MOTION_PUBLISHED = 7;
const MOTION_TARGET = 10;

export function getExpertiseProgressSummary(): {
  items: ExpertiseProgressItem[];
  totalPublished: number;
  totalTarget: number;
  totalRemaining: number;
  overallPercent: number;
} {
  const uxCount = uxProjectsList.length;
  const uxItem: ExpertiseProgressItem = {
    id: "uiux",
    label: "UI/UX Product Case Studies",
    group: "UI/UX",
    published: uxCount,
    target: UX_TARGET,
    percent: Math.min(100, Math.round((uxCount / UX_TARGET) * 100)),
    remaining: Math.max(0, UX_TARGET - uxCount),
    href: "/ux",
    accent: "#00E5FF",
  };

  const motionItem: ExpertiseProgressItem = {
    id: "motion",
    label: "Motion, 4K Trailers & VFX",
    group: "Multimedia",
    published: MOTION_PUBLISHED,
    target: MOTION_TARGET,
    percent: Math.min(100, Math.round((MOTION_PUBLISHED / MOTION_TARGET) * 100)),
    remaining: Math.max(0, MOTION_TARGET - MOTION_PUBLISHED),
    href: "/motion",
    accent: "#EC4899",
  };

  const galleryItems: ExpertiseProgressItem[] = CREATIVE_CATEGORIES.map((cat) => {
    const published = cat.items.length;
    const target = Math.max(published, cat.targetCount || published);
    const remaining = Math.max(0, target - published);
    const percent = target > 0 ? Math.min(100, Math.round((published / target) * 100)) : 100;
    return {
      id: cat.id,
      label: cat.title,
      group: "Creative Gallery",
      published,
      target,
      percent,
      remaining,
      href: `/gallery/${cat.id}`,
      accent: cat.accent,
    };
  });

  const items = [uxItem, motionItem, ...galleryItems];
  const totalPublished = items.reduce((sum, i) => sum + i.published, 0);
  const totalTarget = items.reduce((sum, i) => sum + i.target, 0);
  const totalRemaining = items.reduce((sum, i) => sum + i.remaining, 0);
  const overallPercent =
    totalTarget > 0 ? Math.min(100, Math.round((totalPublished / totalTarget) * 100)) : 100;

  return { items, totalPublished, totalTarget, totalRemaining, overallPercent };
}

export default function ExpertiseCompletionHUD() {
  const [expanded, setExpanded] = useState(true);
  const { items, totalPublished, totalTarget, totalRemaining, overallPercent } =
    getExpertiseProgressSummary();

  return (
    <section
      aria-label="Portfolio Completion and Remaining Projects by Expertise"
      data-expertise-completion-hud="true"
      className="rounded-3xl border border-gray-200 dark:border-[#2A3441] bg-white/90 dark:bg-[#0D1320]/90 backdrop-blur-md shadow-lg p-5 sm:p-6 space-y-5"
    >
      {/* Top KPI Summary Bar (Heuristic H1: Visibility of System Status) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
            <Target className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Expertise Completion & Remaining Roadmap</span>
          </div>
          <h2 className="text-lg sm:text-xl font-black tracking-tight text-[#0A0F1D] dark:text-white">
            {overallPercent}% Portfolio Milestone Complete —{" "}
            <span className="text-[#003882] dark:text-[#00E5FF]">
              {totalRemaining} {totalRemaining === 1 ? "Project" : "Projects"} Remaining
            </span>
          </h2>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {totalPublished} published across {items.length} expertise areas out of {totalTarget} target works. Click any area to inspect or add works.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="px-3.5 py-2 rounded-2xl bg-[#F4F6FA] dark:bg-[#141B29] border border-gray-200 dark:border-white/10 text-center min-w-[92px]">
            <div className="text-lg font-black text-[#003882] dark:text-[#00E5FF] tabular-nums">
              {overallPercent}%
            </div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Complete
            </div>
          </div>
          <div className="px-3.5 py-2 rounded-2xl bg-[#F4F6FA] dark:bg-[#141B29] border border-gray-200 dark:border-white/10 text-center min-w-[92px]">
            <div className="text-lg font-black text-emerald-600 dark:text-emerald-400 tabular-nums">
              {totalPublished}
            </div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Published
            </div>
          </div>
          <div className="px-3.5 py-2 rounded-2xl bg-[#F4F6FA] dark:bg-[#141B29] border border-gray-200 dark:border-white/10 text-center min-w-[92px]">
            <div className="text-lg font-black text-amber-600 dark:text-amber-400 tabular-nums">
              {totalRemaining}
            </div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Remaining
            </div>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#1A2233] border border-gray-200 dark:border-[#2A3441] text-xs font-mono font-bold uppercase tracking-wider text-[#1E293B] dark:text-gray-200 hover:border-[#003882] dark:hover:border-[#00E5FF] transition-colors cursor-pointer"
          >
            <span>{expanded ? "Hide Breakdown" : "Show Breakdown"}</span>
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Overall progress bar */}
      <div
        className="w-full h-2.5 rounded-full bg-gray-100 dark:bg-[#161E2E] overflow-hidden"
        role="progressbar"
        aria-valuenow={overallPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Overall portfolio completion percentage"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#003882] via-[#00E5FF] to-emerald-400 transition-all duration-700"
          style={{ width: `${overallPercent}%` }}
        />
      </div>

      {/* Per-Area Breakdown Grid */}
      {expanded && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
          {items.map((item) => {
            const isComplete = item.remaining === 0;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group rounded-2xl p-3.5 bg-[#F8FAFC] dark:bg-[#121926] border border-gray-200/80 dark:border-white/10 hover:border-[#003882] dark:hover:border-[#00E5FF]/60 transition-all flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {item.group === "UI/UX" ? (
                      <MonitorSmartphone className="w-4 h-4 shrink-0 text-[#003882] dark:text-[#00E5FF]" />
                    ) : item.group === "Multimedia" ? (
                      <Film className="w-4 h-4 shrink-0 text-pink-500" />
                    ) : (
                      <Layers className="w-4 h-4 shrink-0" style={{ color: item.accent }} />
                    )}
                    <span className="text-xs font-bold text-[#0A0F1D] dark:text-white truncate group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-gray-400 group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors" />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="font-bold text-[#0A0F1D] dark:text-gray-200 tabular-nums">
                      {item.percent}% ({item.published}/{item.target})
                    </span>
                    {isComplete ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                        <CheckCircle2 className="w-3 h-3" />
                        100% Complete
                      </span>
                    ) : (
                      <span className="text-amber-600 dark:text-amber-400 font-bold tabular-nums">
                        {item.remaining} remaining
                      </span>
                    )}
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${item.percent}%`,
                        backgroundColor: isComplete ? "#10B981" : item.accent,
                      }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
