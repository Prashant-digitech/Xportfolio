"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Search,
  RotateCcw,
  Eye,
  Sparkles,
  Layers,
  ArrowUpRight,
  Scroll,
  Filter,
  Wrench,
  Calendar,
  Bookmark,
} from "lucide-react";
import { CREATIVE_CATEGORIES } from "@/data/gallery/categories";
import { GalleryCategory, GalleryItem } from "@/data/gallery/types";
import Breadcrumbs from "@/components/Breadcrumbs";
import CinematicCategoryGalleryModal from "@/components/CinematicCategoryGalleryModal";
import FlyerScrollOverlay from "@/components/FlyerScrollOverlay";
import FlyInCard from "@/components/motion/FlyInCard";
import StarLightningCard from "@/components/motion/StarLightningCard";
import CinematicSwiper from "@/components/motion/CinematicSwiper";
import { usePortfolio } from "@/components/PortfolioContext";
import { trackEvent } from "@/utils/telemetry";

interface GalleryCategoryClientProps {
  slug: string;
}

export default function GalleryCategoryClient({ slug }: GalleryCategoryClientProps) {
  const { isInShortlist, toggleShortlist } = usePortfolio();
  const searchParams = useSearchParams();
  const initialItemSlug = searchParams.get("item");

  const category: GalleryCategory | undefined = useMemo(
    () => CREATIVE_CATEGORIES.find((c) => c.id === slug),
    [slug]
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTool, setSelectedTool] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"default" | "newest" | "title">("default");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);
  const [flyerOverlayOpen, setFlyerOverlayOpen] = useState(false);

  // Open deep-linked item modal automatically if ?item=<id> is provided
  useEffect(() => {
    if (category && initialItemSlug) {
      const idx = category.items.findIndex((it) => it.id === initialItemSlug);
      if (idx >= 0) {
        setModalIndex(idx);
        setModalOpen(true);
      }
    }
  }, [category, initialItemSlug]);

  // Extract unique tools in this category
  const availableTools = useMemo(() => {
    if (!category) return [];
    const set = new Set<string>();
    category.items.forEach((item) => {
      item.tools?.forEach((t) => set.add(t));
    });
    return Array.from(set).slice(0, 8);
  }, [category]);

  const filteredItems = useMemo(() => {
    if (!category) return [];
    const q = searchQuery.trim().toLowerCase();

    let list = category.items.filter((item) => {
      if (selectedTool !== "all" && !(item.tools || []).includes(selectedTool)) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        (item.tools || []).some((t) => t.toLowerCase().includes(q)) ||
        (item.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });

    if (sortBy === "newest") {
      list = [...list].sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
    } else if (sortBy === "title") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [category, searchQuery, selectedTool, sortBy]);

  const handleOpenItem = (item: GalleryItem) => {
    if (!category) return;
    if (category.id === "flyers") {
      setFlyerOverlayOpen(true);
      return;
    }
    const idx = category.items.findIndex((x) => x.id === item.id);
    setModalIndex(idx >= 0 ? idx : 0);
    setModalOpen(true);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedTool("all");
    setSortBy("default");
  };

  if (!category) {
    return (
      <div className="min-h-[70vh] pt-28 pb-20 px-4 flex flex-col items-center justify-center text-center">
        <h1 className="text-3xl font-black uppercase text-[#0A0F1D] dark:text-white mb-3">
          Discipline Not Found
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md mb-6">
          The requested gallery discipline does not exist. Explore all 13 curated creative rooms instead.
        </p>
        <Link
          href="/gallery"
          className="px-6 py-3 rounded-xl bg-[#003882] dark:bg-[#00E5FF] text-white dark:text-[#06070A] font-extrabold text-xs uppercase tracking-wider"
        >
          View All 13 Galleries
        </Link>
      </div>
    );
  }

  // Primary sibling disciplines for instant cross-navigation (Heuristic #3 & #6)
  const siblingTabs = [
    { id: "posters", label: "Movie Posters", icon: "🎬" },
    { id: "manipulation", label: "Photo Manipulation", icon: "🌌" },
    { id: "social", label: "Social Media", icon: "📱" },
    { id: "branding", label: "Brand Identity", icon: "📐" },
    { id: "advertising", label: "Commercial Ads", icon: "📣" },
    { id: "magazine", label: "Editorial", icon: "📖" },
    { id: "flyers", label: "Print Flyers", icon: "🖨️" },
    { id: "illustrator", label: "Vectors", icon: "✒️" },
  ];

  const relatedCategories = CREATIVE_CATEGORIES.filter((c) => c.id !== category.id).slice(0, 3);

  const disciplinePersonality = (() => {
    switch (category.id) {
      case "posters":
        return {
          modeLabel: "CINEMA KEYART SCREENING WALL",
          focusText: "Theatrical billing typography, character rim lighting, mood grading & 27x40 display balance.",
          aspectClass: "aspect-[3/4]",
        };
      case "manipulation":
      case "retouching":
      case "digital-art":
        return {
          modeLabel: "DARKROOM COMPOSITING STUDIO",
          focusText: "Multi-layer compositing, atmospheric depth passes, Skin/Camera RAW toning & lighting continuity.",
          aspectClass: "aspect-[4/3]",
        };
      case "magazine":
      case "flyers":
      case "collateral":
        return {
          modeLabel: "PRINT & EDITORIAL GRID STUDIO",
          focusText: "Swiss publication grids, editorial cover hierarchy, bleed margins & CMYK production specs.",
          aspectClass: category.id === "collateral" ? "aspect-[4/3]" : "aspect-[3/4]",
        };
      case "branding":
      case "logos":
      case "decks":
      case "illustrator":
        return {
          modeLabel: category.id === "illustrator" ? "VECTOR PRECISION LAB" : "BRAND & SYSTEMS FOLIO",
          focusText:
            category.id === "decks"
              ? "16:9 executive deck pacing, clean information hierarchy & high-contrast narrative visual storytelling."
              : "Scalable logomark geometry, cohesive brand guidelines, color calibration & crisp vector construction.",
          aspectClass: category.id === "decks" ? "aspect-[16/10]" : "aspect-[4/3]",
        };
      case "social":
      default:
        return {
          modeLabel: "COMMERCIAL CAMPAIGN MATRIX",
          focusText: "High-clarity campaign storytelling, scroll-stopping hierarchy & platform-specific creative framing.",
          aspectClass: "aspect-[4/3]",
        };
    }
  })();

  const renderArtworkCard = (
    item: GalleryItem,
    idx: number,
    options?: { isActive?: boolean; compact?: boolean }
  ) => {
    const isCompact = options?.compact ?? false;
    const isActive = options?.isActive ?? false;

    return (
      <StarLightningCard
        accent="violet"
        activeFlash={isActive}
        className="h-full rounded-2xl"
      >
        <article className="group relative h-full rounded-2xl overflow-hidden bg-white dark:bg-[#111622] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF] shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col focus-within:ring-2 focus-within:ring-[#00E5FF]">
          <div
            className={`relative w-full bg-[#090B10] overflow-hidden ${
              isCompact ? "aspect-[16/10]" : disciplinePersonality.aspectClass
            }`}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes={
                isCompact
                  ? "(max-width: 640px) 85vw, 480px"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              }
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono font-bold text-white flex items-center gap-1 pointer-events-none">
              <Calendar className="w-3 h-3 text-cyan-300" />
              <span>{item.year}</span>
            </div>

            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold text-[#F5BA42] pointer-events-none">
              #{(idx + 1).toString().padStart(2, "0")}
            </div>

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
              <div className="px-4 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-[#00E5FF] text-cyan-300 font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-2xl">
                <Eye className="w-3.5 h-3.5" />
                <span>{category.id === "flyers" ? "Open Flyer Viewer" : "Inspect Fullscreen"}</span>
              </div>
            </div>
          </div>

          <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#003882] dark:text-[#00E5FF] block mb-1">
                {item.role}
              </span>
              <h3 className="text-base sm:text-lg font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors line-clamp-2">
                <button
                  type="button"
                  onClick={() => handleOpenItem(item)}
                  aria-label={`Inspect ${item.title}`}
                  className="text-left after:absolute after:inset-0 after:z-10 cursor-pointer focus:outline-none"
                >
                  {item.title}
                </button>
              </h3>
              {item.specs && !isCompact && (
                <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-gray-100 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] text-[10px] font-mono text-gray-600 dark:text-[#94A3B8]">
                  {item.specs}
                </span>
              )}
              <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mt-1.5 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="pt-3 border-t border-gray-100 dark:border-white/10 flex flex-wrap gap-1.5">
              {(item.tools || []).slice(0, 3).map((tool) => (
                <span
                  key={tool}
                  className="px-2 py-0.5 rounded bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-[10px] font-mono text-gray-700 dark:text-gray-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </article>
      </StarLightningCard>
    );
  };

  return (
    <div className="min-h-screen pt-20 pb-24 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white font-sans overflow-x-clip">
      <Breadcrumbs
        items={[
          { label: "Creative Galleries", href: "/gallery" },
          { label: category.title },
        ]}
        backHref="/gallery"
        backLabel="All 13 Galleries"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 space-y-10">
        {/* ── Category Hero Header ── */}
        <header className="rounded-3xl p-6 sm:p-10 bg-white dark:bg-[#0D111A] border border-gray-200 dark:border-[#2A3441] shadow-lg relative overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[110px] opacity-25 pointer-events-none"
            style={{ backgroundColor: category.accent }}
          />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 relative z-10">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#003882]/25 dark:border-[#00E5FF]/30 bg-[#003882]/10 dark:bg-[#00E5FF]/10 text-[#003882] dark:text-[#00E5FF] text-xs font-mono font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {category.discipline} • {category.items.length}{" "}
                  {category.id === "decks" ? "SLIDES" : "WORKS"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white">
                {category.title}
              </h1>

              <p className="text-sm sm:text-base font-semibold text-[#003882] dark:text-[#00E5FF]">
                {category.subtitle}
              </p>

              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl">
                {category.description}
              </p>

              <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] flex flex-wrap items-center gap-2.5 text-xs">
                <span className="px-2.5 py-0.5 rounded-md bg-[#003882]/10 dark:bg-[#00E5FF]/10 text-[#003882] dark:text-[#00E5FF] font-mono font-extrabold text-[10px] uppercase tracking-wider">
                  {disciplinePersonality.modeLabel}
                </span>
                <span className="text-gray-700 dark:text-[#CBD5E1]">
                  {disciplinePersonality.focusText}
                </span>
              </div>

              {/* Expertise Completion & Remaining Projects Bar (Heuristic H1) */}
              {(() => {
                const published = category.items.length;
                const target = Math.max(published, category.targetCount || published);
                const remaining = Math.max(0, target - published);
                const percent = target > 0 ? Math.min(100, Math.round((published / target) * 100)) : 100;
                return (
                  <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#0F1624] border border-gray-200 dark:border-[#2A3441] max-w-xl space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-bold text-[#0A0F1D] dark:text-white tabular-nums">
                        {percent}% Milestone Complete ({published} / {target} works)
                      </span>
                      <span
                        className={`font-bold tabular-nums ${
                          remaining === 0
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-amber-600 dark:text-amber-400"
                        }`}
                      >
                        {remaining === 0 ? "Target Reached ✓" : `${remaining} more remaining`}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${percent}%`,
                          backgroundColor: remaining === 0 ? "#10B981" : category.accent,
                        }}
                      />
                    </div>
                  </div>
                );
              })()}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {category.id === "flyers" ? (
                <button
                  onClick={() => setFlyerOverlayOpen(true)}
                  className="px-5 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#F5BA42] text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md cursor-pointer transition-all"
                >
                  <Scroll className="w-4 h-4" />
                  <span>Open Scrollable Flyer Viewer</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setModalIndex(0);
                    setModalOpen(true);
                  }}
                  className="px-5 py-3 rounded-xl bg-[#003882] hover:bg-[#002B66] dark:bg-[#00E5FF] dark:hover:bg-[#00C8E0] text-white dark:text-[#06070A] font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md cursor-pointer transition-all"
                >
                  <Eye className="w-4 h-4" />
                  <span>Launch Fullscreen Cinema Mode</span>
                </button>
              )}

              <Link
                href="/photoshop"
                className="px-4 py-3 rounded-xl border border-gray-200 dark:border-[#2A3441] bg-gray-50 dark:bg-[#131824] hover:border-[#D4AF37] text-xs font-bold uppercase tracking-wider text-gray-800 dark:text-gray-200 flex items-center gap-1.5 transition-all"
              >
                <span>All 68 Archive Works</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => toggleShortlist(`gal-${category.id}`)}
                aria-pressed={isInShortlist(`gal-${category.id}`)}
                className={`px-4 py-3 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                  isInShortlist(`gal-${category.id}`)
                    ? "bg-[#00E5FF] text-[#06070A] border-[#00E5FF]"
                    : "border-gray-200 dark:border-[#2A3441] bg-gray-50 dark:bg-[#131824] hover:border-[#00E5FF] text-gray-800 dark:text-gray-200"
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isInShortlist(`gal-${category.id}`) ? "Saved to Shortlist" : "Save Room"}</span>
              </button>
            </div>
          </div>

          {/* Instant Sibling Discipline Switcher */}
          <div className="mt-7 pt-5 border-t border-gray-200 dark:border-white/10 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mr-1">
              Switch Section:
            </span>
            {siblingTabs.map((tab) => {
              const active = tab.id === category.id;
              return (
                <Link
                  key={tab.id}
                  href={`/gallery/${tab.id}`}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                    active
                      ? "bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-[#06070A] shadow-sm"
                      : "bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10 border border-transparent hover:border-gray-300 dark:hover:border-white/20"
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </Link>
              );
            })}
            <Link
              href="/gallery"
              className="px-3 py-1.5 rounded-full text-xs font-mono font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 hover:bg-amber-500 hover:text-black transition-all"
            >
              All 13 Rooms →
            </Link>
          </div>
        </header>

        {/* ── Search, Tool Filters & Sorting Console (Heuristic #7 & #5) ── */}
        <section
          aria-label="Gallery Filter Controls"
          className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0D111A] border border-gray-200 dark:border-[#2A3441] shadow-sm flex flex-col gap-4"
        >
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-grow max-w-xl">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search within ${category.title} (title, tools, role, tags)...`}
                aria-label={`Search within ${category.title}`}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#131824] border border-gray-200 dark:border-[#2A3441] text-xs sm:text-sm text-[#111318] dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-[#003882] dark:focus:border-[#00E5FF]"
              />
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[11px] font-mono font-bold uppercase text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => {
                  const val = e.target.value as "default" | "newest" | "title";
                  setSortBy(val);
                  trackEvent("gallery_filter", `${category.title} Sort: ${val}`);
                }}
                aria-label="Sort artworks"
                className="px-3 py-2 rounded-xl bg-gray-50 dark:bg-[#131824] border border-gray-200 dark:border-[#2A3441] text-xs font-bold text-[#111318] dark:text-white focus:outline-none focus:border-[#00E5FF] cursor-pointer"
              >
                <option value="default">Curated Order</option>
                <option value="newest">Newest First</option>
                <option value="title">Alphabetical (A–Z)</option>
              </select>

              {(searchQuery || selectedTool !== "all" || sortBy !== "default") && (
                <button
                  onClick={resetFilters}
                  className="px-3 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-500 text-xs font-mono font-bold uppercase flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Tool Filter Chips */}
          {availableTools.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[10px] font-mono font-bold uppercase text-gray-500 dark:text-gray-400 mr-1 flex items-center gap-1">
                <Wrench className="w-3 h-3" /> Tools:
              </span>
              <button
                onClick={() => {
                  setSelectedTool("all");
                  trackEvent("gallery_filter", `${category.title} Tool: All`);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                  selectedTool === "all"
                    ? "bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-black"
                    : "bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10"
                }`}
              >
                All ({category.items.length})
              </button>
              {availableTools.map((tool) => (
                <button
                  key={tool}
                  onClick={() => setSelectedTool(tool)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                    selectedTool === tool
                      ? "bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-black"
                      : "bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10"
                  }`}
                >
                  {tool}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* ── Curated Room Highlights 3D Swiper + Artworks Grid OR Empty-State ── */}
        {filteredItems.length === 0 ? (
          <div className="py-16 px-6 rounded-3xl bg-white dark:bg-[#0D111A] border border-gray-200 dark:border-[#2A3441] text-center space-y-4">
            <Layers className="w-10 h-10 text-gray-400 mx-auto" />
            <h2 className="text-xl font-black uppercase text-[#0A0F1D] dark:text-white">
              No Artworks Match Your Filter
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              Try clearing your search query or switching tool filters to see all {category.items.length} works in {category.title}.
            </p>
            <button
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl bg-[#003882] dark:bg-[#00E5FF] text-white dark:text-black font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Clear All Filters</span>
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 px-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
                  Curated Room Highlights • 3D Coverflow
                </span>
                <span className="text-[11px] font-mono text-gray-500 dark:text-gray-400">
                  {Math.min(filteredItems.length, 10)} of {filteredItems.length} works
                </span>
              </div>
              <CinematicSwiper
                key={`${category.id}-${selectedTool}-${sortBy}-${filteredItems.length}-${filteredItems[0]?.id ?? "empty"}`}
                items={filteredItems.slice(0, 10)}
                keyExtractor={(item) => item.id}
                variant="coverflow"
                ariaLabel={`${category.title} Highlights Carousel`}
                renderSlide={(item, idx, isActive) =>
                  renderArtworkCard(item, idx, { isActive, compact: true })
                }
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredItems.map((item, idx) => (
                <FlyInCard key={item.id} index={idx} className="h-full">
                  {renderArtworkCard(item, idx)}
                </FlyInCard>
              ))}
            </div>
          </div>
        )}

        {/* ── Related Disciplines (Continuous Discovery) ── */}
        <section className="pt-8 border-t border-gray-200 dark:border-white/10 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white">
              Continue Exploring Other Disciplines
            </h2>
            <Link
              href="/gallery"
              className="text-xs font-mono font-bold uppercase text-[#003882] dark:text-[#00E5FF] hover:underline flex items-center gap-1"
            >
              <span>All 13 Galleries</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedCategories.map((rel) => (
              <Link
                key={rel.id}
                href={`/gallery/${rel.id}`}
                className="p-4 rounded-2xl bg-white dark:bg-[#0D111A] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF] flex items-center gap-4 group transition-all shadow-sm"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-black shrink-0 border border-white/10">
                  <Image
                    src={rel.coverImage}
                    alt={rel.title}
                    fill
                    sizes="64px"
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#003882] dark:text-[#00E5FF] block">
                    {rel.items.length} Works
                  </span>
                  <h3 className="text-sm font-black uppercase text-[#0A0F1D] dark:text-white truncate group-hover:text-[#003882] dark:group-hover:text-[#00E5FF]">
                    {rel.title}
                  </h3>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
                    {rel.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Interactive Lightbox Modal */}
      <CinematicCategoryGalleryModal
        category={category}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialItemIndex={modalIndex}
        onOpenScrollableFlyer={() => {
          setModalOpen(false);
          setFlyerOverlayOpen(true);
        }}
      />

      {/* Scrollable Flyer Viewer */}
      <FlyerScrollOverlay
        isOpen={flyerOverlayOpen}
        onClose={() => setFlyerOverlayOpen(false)}
      />
    </div>
  );
}
