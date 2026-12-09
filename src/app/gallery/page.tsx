"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import {
  Palette,
  ArrowUpRight,
  Layers,
  Sparkles,
  Search,
  RotateCcw,
  LayoutGrid,
  ListChecks,
  CheckCircle2,
  X,
} from "lucide-react";
import { CREATIVE_CATEGORIES } from "@/data/gallery/categories";
import Breadcrumbs from "@/components/Breadcrumbs";
import SmartProjectFinder from "@/components/SmartProjectFinder";
import ExpertiseCompletionHUD from "@/components/gallery/ExpertiseCompletionHUD";
import FlyInCard from "@/components/motion/FlyInCard";
import StarLightningCard from "@/components/motion/StarLightningCard";
import { trackEvent } from "@/utils/telemetry";

const PortfolioConstellation = dynamic(
  () => import("@/components/PortfolioConstellation"),
  { ssr: false }
);

export default function AllGalleriesPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Heuristic H7: Keyboard shortcut "/" focuses search; "Escape" clears query
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (e.key === "/" && !isInput) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "Escape" && (query || activeFilter !== "all")) {
        setQuery("");
        setActiveFilter("all");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [query, activeFilter]);

  const filteredCategories = CREATIVE_CATEGORIES.filter((c) => {
    const remaining = Math.max(0, (c.targetCount || c.items.length) - c.items.length);
    const matchesTab =
      activeFilter === "all" ||
      (activeFilter === "remaining" && remaining > 0) ||
      (activeFilter === "complete" && remaining === 0) ||
      (activeFilter === "print" && ["magazine", "flyers", "collateral", "illustrator"].includes(c.id)) ||
      (activeFilter === "brand" && ["branding", "logos", "decks", "illustrator"].includes(c.id)) ||
      (activeFilter === "visual" && ["posters", "manipulation", "digital-art", "retouching"].includes(c.id)) ||
      (activeFilter === "commercial" && ["advertising", "social"].includes(c.id));

    if (!matchesTab) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.subtitle.toLowerCase().includes(q) ||
      c.discipline.toLowerCase().includes(q) ||
      c.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  const totalWorks = CREATIVE_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);
  const hasActiveFilter = activeFilter !== "all" || query.trim().length > 0;

  return (
    <div className="min-h-screen pt-20 pb-24 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white font-sans overflow-x-clip">
      <Breadcrumbs items={[{ label: "Creative Galleries" }]} backHref="/" backLabel="Home" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-10">
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-[#003882]/20 dark:border-[#00E5FF]/30 bg-[#003882]/10 dark:bg-[#00E5FF]/10 text-xs font-mono font-bold tracking-widest text-[#003882] dark:text-[#00E5FF] uppercase">
            <Palette className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{CREATIVE_CATEGORIES.length} EXHIBITION ROOMS • {totalWorks}+ CURATED WORKS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
            Creative Work{" "}
            <span className="text-[#003882] dark:text-[#00E5FF]">Directories</span>
          </h1>

          <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
            Every discipline organized into its own clean gallery route with completion tracking, remaining milestone counts, tool filters, and fullscreen inspection.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {[
              { id: "all", label: `All ${CREATIVE_CATEGORIES.length} Disciplines` },
              { id: "remaining", label: "Needs More Works" },
              { id: "complete", label: "100% Complete" },
              { id: "commercial", label: "Commercial & Social" },
              { id: "visual", label: "Posters, Matte & Art" },
              { id: "print", label: "Editorial & Print" },
              { id: "brand", label: "Brand, Logos & Decks" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setActiveFilter(f.id);
                  trackEvent("gallery_filter", f.label, "/gallery");
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === f.id
                    ? "bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-[#06070A] shadow-md"
                    : "bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] text-[#1E293B] dark:text-[#CBD5E1] hover:border-[#003882] dark:hover:border-[#00E5FF]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Search + View Switcher + Keyboard Hint (Heuristics H3, H7, H10) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find a discipline (press / to search)..."
                aria-label="Filter disciplines"
                className="w-full pl-11 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#111622] border border-gray-200 dark:border-[#2A3441] text-xs sm:text-sm focus:outline-none focus:border-[#00E5FF]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div
              className="inline-flex items-center rounded-xl bg-white dark:bg-[#111622] border border-gray-200 dark:border-[#2A3441] p-1"
              role="group"
              aria-label="Gallery directory view mode"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-[#06070A]"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-colors cursor-pointer ${
                  viewMode === "list"
                    ? "bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-[#06070A]"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                <ListChecks className="w-3.5 h-3.5" />
                <span>Progress</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono text-gray-500 dark:text-gray-400">
            <span>
              Showing <strong className="text-[#0A0F1D] dark:text-white">{filteredCategories.length}</strong> of{" "}
              {CREATIVE_CATEGORIES.length} rooms
            </span>
            <span>•</span>
            <span>Press <kbd className="px-1.5 py-0.5 rounded bg-gray-200/70 dark:bg-white/10">/</kbd> to search</span>
            {hasActiveFilter && (
              <>
                <span>•</span>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter("all");
                    setQuery("");
                  }}
                  className="inline-flex items-center gap-1 text-[#003882] dark:text-[#00E5FF] font-bold hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset Filters
                </button>
              </>
            )}
          </div>
        </header>

        {/* Global Completion % & Remaining Projects HUD across all areas of expertise */}
        <ExpertiseCompletionHUD />

        {/* Empty State Recovery (Heuristic H9) */}
        {filteredCategories.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-gray-300 dark:border-[#2A3441] bg-white/60 dark:bg-[#111622]/60 p-10 text-center space-y-4">
            <p className="text-base font-bold text-[#0A0F1D] dark:text-white">
              No exhibition rooms match &ldquo;{query || activeFilter}&rdquo;.
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Try resetting filters or jump directly to a popular discipline:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("all");
                  setQuery("");
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#003882] dark:bg-[#00E5FF] text-white dark:text-[#06070A] text-xs font-mono font-bold uppercase cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset All Filters
              </button>
              {["Posters", "Branding", "Social"].map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => {
                    setActiveFilter("all");
                    setQuery(suggestion);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] text-xs font-mono font-bold cursor-pointer hover:border-[#00E5FF]"
                >
                  Try &ldquo;{suggestion}&rdquo;
                </button>
              ))}
            </div>
          </div>
        ) : viewMode === "list" ? (
          /* Compact Progress Table View */
          <div className="rounded-3xl border border-gray-200 dark:border-[#2A3441] bg-white dark:bg-[#111622] overflow-hidden shadow-md">
            <div className="divide-y divide-gray-100 dark:divide-white/10">
              {filteredCategories.map((cat) => {
                const published = cat.items.length;
                const target = Math.max(published, cat.targetCount || published);
                const remaining = Math.max(0, target - published);
                const percent = target > 0 ? Math.min(100, Math.round((published / target) * 100)) : 100;
                return (
                  <Link
                    key={cat.id}
                    href={`/gallery/${cat.id}`}
                    className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:px-6 hover:bg-gray-50 dark:hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="relative w-16 h-11 rounded-lg overflow-hidden shrink-0 bg-[#0A0E17]">
                        <Image
                          src={cat.coverImage}
                          alt={cat.title}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: cat.accent }} />
                          <h3 className="text-sm font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white truncate group-hover:text-[#003882] dark:group-hover:text-[#00E5FF]">
                            {cat.title}
                          </h3>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {cat.discipline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 sm:w-80 shrink-0">
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="font-bold text-[#0A0F1D] dark:text-gray-200 tabular-nums">
                            {percent}% ({published}/{target})
                          </span>
                          {remaining === 0 ? (
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" /> Complete
                            </span>
                          ) : (
                            <span className="text-amber-600 dark:text-amber-400 font-bold tabular-nums">
                              {remaining} remaining
                            </span>
                          )}
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${percent}%`,
                              backgroundColor: remaining === 0 ? "#10B981" : cat.accent,
                            }}
                          />
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#003882] dark:group-hover:text-[#00E5FF]" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ) : (
          /* Card Grid View with Completion % and Remaining Count */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredCategories.map((cat, idx) => {
              const published = cat.items.length;
              const target = Math.max(published, cat.targetCount || published);
              const remaining = Math.max(0, target - published);
              const percent = target > 0 ? Math.min(100, Math.round((published / target) * 100)) : 100;

              return (
                <FlyInCard key={cat.id} index={idx} className="h-full">
                  <StarLightningCard accent="gold" className="h-full rounded-3xl">
                    <Link
                      href={`/gallery/${cat.id}`}
                      className="group relative h-full rounded-3xl overflow-hidden bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF]/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0E17]">
                        <Image
                          src={cat.coverImage}
                          alt={`${cat.title} Cover`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono font-bold uppercase tracking-wider text-white flex items-center space-x-1.5">
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cat.accent }} />
                          <span>{cat.discipline.split(" / ")[0]}</span>
                        </div>

                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#00E5FF]/90 text-[#06070A] text-[10px] font-mono font-extrabold uppercase tracking-wider shadow-md tabular-nums">
                          {published}/{target} {cat.id === "decks" ? "SLIDES" : "WORKS"}
                        </div>
                      </div>

                      <div className="p-5 sm:p-6 flex-grow flex flex-col justify-between space-y-4">
                        <div>
                          <span className="text-[10px] font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest block mb-1">
                            {cat.discipline}
                          </span>
                          <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors flex items-center justify-between gap-2">
                            <span>{cat.title}</span>
                            <ArrowUpRight className="w-4 h-4 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                          </h2>
                          <p className="text-xs text-gray-600 dark:text-gray-300 mt-1.5 line-clamp-2 leading-relaxed">
                            {cat.description}
                          </p>
                        </div>

                        {/* Completion % & Remaining Meter */}
                        <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-white/10">
                          <div className="flex items-center justify-between text-[11px] font-mono">
                            <span className="font-bold text-[#0A0F1D] dark:text-gray-200 tabular-nums">
                              {percent}% Complete
                            </span>
                            {remaining === 0 ? (
                              <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                                <CheckCircle2 className="w-3 h-3" />
                                Target Reached
                              </span>
                            ) : (
                              <span className="text-amber-600 dark:text-amber-400 font-bold tabular-nums">
                                {remaining} more remaining
                              </span>
                            )}
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-gray-100 dark:bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${percent}%`,
                                backgroundColor: remaining === 0 ? "#10B981" : cat.accent,
                              }}
                            />
                          </div>

                          <div className="pt-1 flex items-center justify-between text-[11px] font-mono font-bold text-[#003882] dark:text-[#00E5FF] uppercase">
                            <span className="flex items-center gap-1">
                              <Layers className="w-3.5 h-3.5" />
                              Open Dedicated Gallery
                            </span>
                            <Sparkles className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </StarLightningCard>
                </FlyInCard>
              );
            })}
          </div>
        )}

        <PortfolioConstellation />

        <SmartProjectFinder />
      </div>
    </div>
  );
}
