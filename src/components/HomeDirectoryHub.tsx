"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Layers,
  Briefcase,
  Cpu,
  Award,
  Palette,
  BookOpen,
  Compass,
  CheckCircle2,
  GraduationCap,
  Bookmark,
  LayoutGrid,
  Sparkles,
} from "lucide-react";
import { CREATIVE_CATEGORIES } from "@/data/gallery/categories";
import { uxProjectsList } from "@/data/uxProjects";
import SmartProjectFinder from "@/components/SmartProjectFinder";
import { usePortfolio } from "@/components/PortfolioContext";
import { trackEvent } from "@/utils/telemetry";
import FlyInCard from "@/components/motion/FlyInCard";
import StarLightningCard, { type LightningAccent } from "@/components/motion/StarLightningCard";
import CinematicSwiper from "@/components/motion/CinematicSwiper";

const PORTAL_SIGNATURES: Record<string, string> = {
  deepastro: "hover:border-violet-400/70 dark:hover:border-violet-400 hover:shadow-[0_14px_40px_-10px_rgba(139,92,246,0.28)]",
  tradex: "hover:border-amber-500/70 dark:hover:border-amber-400 hover:shadow-[0_14px_40px_-10px_rgba(245,158,11,0.25)]",
  futuremind: "hover:border-cyan-500 dark:hover:border-[#00E5FF] hover:shadow-[0_14px_40px_-10px_rgba(0,229,255,0.25)]",
  cosmosx: "hover:border-indigo-400 dark:hover:border-indigo-400 hover:shadow-[0_14px_40px_-10px_rgba(99,102,241,0.28)]",
  veronixx: "hover:border-emerald-500 dark:hover:border-emerald-400 hover:shadow-[0_14px_40px_-10px_rgba(16,185,129,0.25)]",
};

const FLAGSHIP_ACCENT: Record<string, LightningAccent> = {
  deepastro: "violet",
  tradex: "gold",
  futuremind: "cyan",
  cosmosx: "violet",
  veronixx: "emerald",
};

type ViewMode = "grid" | "swiper";

type FlagshipProject = (typeof FEATURED_UX_FLAGSHIPS)[number];

interface CreativeDiscipline {
  title: string;
  href: string;
  count: string;
  desc: string;
  image: string;
}

function ViewModeToggle({
  mode,
  onChange,
  swiperFirst = false,
  ariaLabel,
}: {
  mode: ViewMode;
  onChange: (next: ViewMode) => void;
  swiperFirst?: boolean;
  ariaLabel: string;
}) {
  const options: Array<{ id: ViewMode; label: string; icon: ReactNode }> = swiperFirst
    ? [
        { id: "swiper", label: "3D Swiper", icon: <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> },
        { id: "grid", label: "Grid", icon: <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" /> },
      ]
    : [
        { id: "grid", label: "Grid", icon: <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" /> },
        { id: "swiper", label: "3D Swiper", icon: <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> },
      ];

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center rounded-xl bg-gray-100 dark:bg-[#111827] p-1 border border-gray-200 dark:border-[#2A3441]"
    >
      {options.map((opt) => {
        const active = mode === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={active}
            className={`px-3 py-2 min-h-[44px] rounded-lg text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-all cursor-pointer ${
              active
                ? "bg-white dark:bg-[#1A1F2B] text-[#003882] dark:text-[#00E5FF] shadow-sm border border-gray-200/80 dark:border-[#00E5FF]/35"
                : "text-gray-700 dark:text-[#CBD5E1] hover:text-[#0A0F1D] dark:hover:text-white border border-transparent"
            }`}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

const FEATURED_UX_FLAGSHIPS = [
  {
    id: "deepastro",
    num: "01",
    title: "DeepAstro AI Life Platform",
    discipline: "UI/UX & Systems Architecture",
    badge: "16 Boards • Authentic Artifact",
    spec: "11 Product Modules · Tokenized Design System · Web + Mobile",
    summary: "Transformed dense Vedic astrological math into an empowering AI workspace anchored by clear information hierarchy and a complete 16-board case study.",
    image: "/images/ux/deepastro/DeepAstro-page-01.png",
  },
  {
    id: "tradex",
    num: "02",
    title: "TradeX Pro Financial Terminal",
    discipline: "Fintech UX & Data Visualization",
    badge: "4 Case Boards • Authentic Artifact",
    spec: "Obsidian Signal System · Order Depth HUD · Brand Tokens",
    summary: "High-frequency quantitative trading workspace unifying market depth heatmaps, sub-second order entry docking, and WCAG AA contrast tokens.",
    image: "/images/ux/tradex/case-study-preview.png",
  },
  {
    id: "futuremind",
    num: "03",
    title: "FutureMind Career Operating System",
    discipline: "AI EdTech & Skill Architecture",
    badge: "Authentic Artifact · Multi-Flow UI",
    spec: "Adaptive Career Maps · Role Intelligence · Interactive UI",
    summary: "AI-assisted career clarity workspace mapping verified skills to industry growth paths through clean modular card systems.",
    image: "/images/ux/futuremind/overview-case-study.png",
  },
  {
    id: "cosmosx",
    num: "04",
    title: "CosmosX Planetary Mission Control",
    discipline: "Aerospace Telemetry Exploration",
    badge: "10 Case Boards • UX Exploration",
    spec: "3-Tier Alert Hierarchy · Orbit HUD · Dark Mission Tokens",
    summary: "Ten-board UX exploration reimagining aerospace telemetry monitoring with radial orbital arcs and tabular Geist Mono instrumentation.",
    image: "/case-studies/cosmosx/assets/boards/01-overview.png",
  },
  {
    id: "veronixx",
    num: "05",
    title: "VS Veronixx Storefront & POS",
    discipline: "Production Client Flagship",
    badge: "Implemented Production System",
    spec: "Next.js Commerce · Offline SQLite POS · Retail Brand Suite",
    summary: "Commercial retail ecosystem delivered for an operating business—uniting web commerce, offline ESC/POS terminal UI, and print identity collateral.",
    image: "/images/clients/veronixx/veronixx.png",
  },
];

export default function HomeDirectoryHub() {
  const { isInShortlist, toggleShortlist } = usePortfolio();
  const [uxViewMode, setUxViewMode] = useState<ViewMode>("grid");
  const [disciplineViewMode, setDisciplineViewMode] = useState<ViewMode>("swiper");
  const getCat = (id: string) => CREATIVE_CATEGORIES.find((c) => c.id === id);

  // 12 Explicit Creative Disciplines Directory (Section 5.C)
  const creativeDisciplines: CreativeDiscipline[] = [
    {
      title: "UI/UX Design",
      href: "/ux",
      count: `${uxProjectsList.length} Studies`,
      desc: "End-to-end research, IA, wireframes, design systems & interactive Before/After UI.",
      image: "/images/ux/deepastro/DeepAstro-page-01.png",
    },
    {
      title: "Graphic Design",
      href: "/photoshop",
      count: "68 Works",
      desc: "Complete Photoshop archive of commercial campaigns, compositions & print masters.",
      image: getCat("advertising")?.coverImage || "/images/graphics/my-work/ads beelle.png",
    },
    {
      title: "Movie Posters",
      href: "/gallery/posters",
      count: `${getCat("posters")?.items.length || 0} Posters`,
      desc: "Theatrical keyart, chiaroscuro lighting, character keying & studio billing blocks.",
      image: getCat("posters")?.coverImage || "/images/graphics/movie poster.png",
    },
    {
      title: "Photo Manipulation",
      href: "/gallery/manipulation",
      count: `${getCat("manipulation")?.items.length || 0} Works`,
      desc: "Surreal 16-bit compositing, volumetric light integration & atmospheric matte art.",
      image: getCat("manipulation")?.coverImage || "/images/graphics/my-work/magazine1.png",
    },
    {
      title: "Brand Identity",
      href: "/gallery/branding",
      count: `${(getCat("branding")?.items.length || 0) + (getCat("logos")?.items.length || 0)} Assets`,
      desc: "Cohesive identity guidelines, geometric logomarks, color systems & brand stationery.",
      image: getCat("branding")?.coverImage || "/images/illustrator/portfolio-cover.png",
    },
    {
      title: "Social Media Design",
      href: "/gallery/social",
      count: `${getCat("social")?.items.length || 0} Creatives`,
      desc: "Scroll-stopping Instagram carousels, YouTube thumbnails & ad campaign visuals.",
      image: getCat("social")?.coverImage || "/images/graphics/my-work/magazine2.png",
    },
    {
      title: "Illustration & Vector Art",
      href: "/gallery/illustrator",
      count: `${getCat("illustrator")?.items.length || 0} Vectors`,
      desc: "Precision Illustrator vector landscapes, spot illustrations & geometric emblems.",
      image: getCat("illustrator")?.coverImage || "/images/illustrator/image-2.png",
    },
    {
      title: "Print & Editorial",
      href: "/gallery/magazine",
      count: `${(getCat("magazine")?.items.length || 0) + (getCat("flyers")?.items.length || 0)} Editions`,
      desc: "Magazine spreads, Swiss grid publications, tri-fold brochures & scrollable flyers.",
      image: getCat("magazine")?.coverImage || "/images/graphics/my-work/magazine.png",
    },
    {
      title: "Motion Graphics",
      href: "/motion",
      count: "4K Reels",
      desc: "Kinetic brand typography, UI micro-animations, and After Effects motion systems.",
      image: "/images/graphics_showreel_thumbnail.jpg",
    },
    {
      title: "Video Editing & VFX",
      href: "/motion",
      count: "10+ Films",
      desc: "Commercial cuts, movie trailers, 3D camera tracking & DaVinci color grading.",
      image: "/images/vfx_showreel_thumbnail.png",
    },
    {
      title: "AI Experiments",
      href: "/experiments",
      count: "Live Lab",
      desc: "Generative UI synthesis, AI copilot workflows & executive product pitch decks.",
      image: "/images/ux/futuremind/overview-case-study.png",
    },
    {
      title: "Client Websites",
      href: "/experiments#websites",
      count: "Production",
      desc: "Real-world deployed retail web storefronts, offline POS systems & business sites.",
      image: "/images/clients/veronixx/veronixx.png",
    },
  ];

  const renderFlagshipCard = (proj: FlagshipProject, idx: number, isActive = false) => {
    const isLead = idx === 0 && uxViewMode === "grid";
    const saved = isInShortlist(`ux-${proj.id}`);
    const portalClass =
      PORTAL_SIGNATURES[proj.id] || "hover:border-[#003882] dark:hover:border-[#00E5FF]";

    return (
      <StarLightningCard
        accent={FLAGSHIP_ACCENT[proj.id] ?? "cyan"}
        activeFlash={isActive}
        className="h-full rounded-2xl"
      >
        <div
          className={`group relative h-full rounded-2xl overflow-hidden bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] shadow-md transition-all duration-300 ${portalClass} ${
            isLead ? "grid grid-cols-1 lg:grid-cols-12" : "flex flex-col"
          }`}
        >
          <div
            className={`relative overflow-hidden bg-[#0A0E17] ${
              isLead ? "lg:col-span-7 aspect-[16/10] lg:min-h-[340px]" : "aspect-[16/10] w-full"
            }`}
          >
            <Image
              src={proj.image}
              alt={proj.title}
              fill
              sizes={isLead ? "(max-width: 1024px) 100vw, 60vw" : "(max-width: 768px) 100vw, 50vw"}
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />

            <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
              <span className="shrink-0 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold text-cyan-300 uppercase">
                SPEC // {proj.num}
              </span>
              <span className="min-w-0 truncate px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold text-[#F5BA42] uppercase">
                {proj.badge}
              </span>
            </div>

            <button
              type="button"
              onClick={() => toggleShortlist(`ux-${proj.id}`)}
              aria-pressed={saved}
              aria-label={saved ? `Remove ${proj.title} from shortlist` : `Save ${proj.title} to shortlist`}
              className={`absolute bottom-3 right-3 z-30 px-3 py-1.5 rounded-full border backdrop-blur-md text-[10px] font-mono font-bold uppercase flex items-center gap-1 transition-all cursor-pointer ${
                saved
                  ? "bg-[#00E5FF] text-black border-[#00E5FF]"
                  : "bg-black/80 text-gray-200 border-white/20 hover:border-[#00E5FF] hover:text-[#00E5FF]"
              }`}
            >
              <Bookmark className="w-3 h-3" aria-hidden="true" />
              <span>{saved ? "Saved" : "Save"}</span>
            </button>
          </div>

          <div className={`p-6 sm:p-7 flex-grow flex flex-col justify-between space-y-4 ${isLead ? "lg:col-span-5" : ""}`}>
            <div className="space-y-2.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#003882] dark:text-[#00E5FF] block">
                {proj.discipline}
              </span>
              <h3 className={`${isLead ? "text-2xl sm:text-3xl" : "text-xl"} font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC] group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors flex items-center justify-between gap-2`}>
                <Link
                  href={`/ux?project=${proj.id}`}
                  onClick={() => trackEvent("project_open", `Home Flagship: ${proj.title}`, `/ux?project=${proj.id}`)}
                  className="after:absolute after:inset-0 after:z-10"
                >
                  {proj.title}
                </Link>
                <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-[#94A3B8] leading-relaxed">
                {proj.summary}
              </p>
              <div className="pt-2">
                <span className="inline-block px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] text-[10px] font-mono text-gray-700 dark:text-[#CBD5E1]">
                  {proj.spec}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 dark:border-[#2A3441] flex items-center justify-between text-xs font-mono font-bold text-[#003882] dark:text-[#00E5FF] uppercase">
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                Open Case Study Deck
              </span>
              <span>Inspect →</span>
            </div>
          </div>
        </div>
      </StarLightningCard>
    );
  };

  const renderDisciplineCard = (item: CreativeDiscipline, isActive = false) => (
    <StarLightningCard accent="gold" activeFlash={isActive} className="h-full rounded-2xl">
      <Link
        href={item.href}
        className="group h-full rounded-2xl overflow-hidden bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF] shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0E17]">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
          <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-black/80 border border-white/15 text-[10px] font-mono font-extrabold text-cyan-300 uppercase">
            {item.count}
          </div>
        </div>

        <div className="p-4 flex-grow flex flex-col justify-between space-y-2.5">
          <div>
            <h3 className="text-base font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC] group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors flex items-center justify-between gap-2">
              <span>{item.title}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 opacity-70 group-hover:opacity-100" />
            </h3>
            <p className="text-xs text-gray-600 dark:text-[#94A3B8] mt-1 line-clamp-2 leading-relaxed">
              {item.desc}
            </p>
          </div>

          <div className="pt-2.5 border-t border-gray-100 dark:border-[#2A3441] text-[10px] font-mono font-bold uppercase text-[#003882] dark:text-[#00E5FF] flex items-center justify-between">
            <span>Open Section</span>
            <span>View →</span>
          </div>
        </div>
      </Link>
    </StarLightningCard>
  );

  return (
    <div className="bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white font-sans overflow-x-clip">
      {/* ── B. SELECTED WORK (TOP 4 FLAGSHIP PROJECTS) ── */}
      <section
        id="work"
        className="py-16 sm:py-20 border-t border-gray-200 dark:border-[#2A3441]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/20 dark:border-[#00E5FF]/30 text-[#003882] dark:text-[#00E5FF] text-xs font-mono font-bold uppercase tracking-widest">
                <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                <span>01 // Flagship Case Studies</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
                Selected <span className="text-[#003882] dark:text-[#00E5FF]">UI/UX Work</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-[#94A3B8] leading-relaxed">
                Click any flagship card to inspect the full case study—problem statement, research, architecture, Before/After transformations, and verified project deliverables.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ViewModeToggle
                mode={uxViewMode}
                onChange={setUxViewMode}
                ariaLabel="Selected UI/UX Work view mode"
              />
              <Link
                href="/ux"
                className="px-5 py-3 rounded-xl border border-[#003882] dark:border-[#00E5FF] bg-[#003882] hover:bg-[#002B66] dark:bg-[#00E5FF] dark:hover:bg-[#00C8E0] text-white dark:text-[#06070A] font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md transition-all shrink-0"
              >
                <span>Explore All {uxProjectsList.length} UI/UX Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {uxViewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {FEATURED_UX_FLAGSHIPS.map((proj, idx) => (
                <FlyInCard
                  key={proj.id}
                  index={idx}
                  className={idx === 0 ? "md:col-span-2 h-full" : "h-full"}
                >
                  {renderFlagshipCard(proj, idx)}
                </FlyInCard>
              ))}
            </div>
          ) : (
            <CinematicSwiper
              items={FEATURED_UX_FLAGSHIPS}
              keyExtractor={(proj) => proj.id}
              variant="coverflow"
              ariaLabel="Selected UI/UX flagship case studies"
              renderSlide={(proj, idx, isActive) => renderFlagshipCard(proj, idx, isActive)}
            />
          )}
        </div>
      </section>

      {/* ── B2. SMART PROJECT FINDER (GUIDED DISCOVERY ACROSS 9 TRACKS) ── */}
      <SmartProjectFinder />

      {/* ── C. 12 CREATIVE DISCIPLINES DIRECTORY (DIRECT LINKS TO GALLERIES) ── */}
      <section
        id="creative-gallery"
        className="py-16 sm:py-20 border-t border-gray-200 dark:border-[#2A3441] bg-gray-50/70 dark:bg-[#111827]/40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-mono font-bold uppercase tracking-widest">
                <Palette className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Creative Disciplines • Dedicated Galleries</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
                Explore All <span className="text-[#003882] dark:text-[#00E5FF]">Disciplines</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-[#94A3B8] leading-relaxed">
                Every discipline has its own dedicated page and filterable gallery—nothing is buried or duplicated on the homepage. Pick any card to see all projects in that category.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ViewModeToggle
                mode={disciplineViewMode}
                onChange={setDisciplineViewMode}
                swiperFirst
                ariaLabel="Explore All Disciplines view mode"
              />
              <Link
                href="/gallery"
                className="px-5 py-3 rounded-xl border border-gray-300 dark:border-[#2A3441] bg-white dark:bg-[#1A1F2B] hover:border-[#00E5FF] font-extrabold text-xs uppercase tracking-wider text-[#0A0F1D] dark:text-[#F8FAFC] inline-flex items-center gap-2 shadow-sm transition-all shrink-0"
              >
                <Layers className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
                <span>All {CREATIVE_CATEGORIES.length} Exhibition Rooms</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {disciplineViewMode === "swiper" ? (
            <CinematicSwiper
              items={creativeDisciplines}
              keyExtractor={(item) => item.title}
              variant="coverflow"
              autoplay
              ariaLabel="Explore all 12 creative disciplines"
              renderSlide={(item, _idx, isActive) => renderDisciplineCard(item, isActive)}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {creativeDisciplines.map((item, idx) => (
                <FlyInCard key={item.title} index={idx} className="h-full">
                  {renderDisciplineCard(item)}
                </FlyInCard>
              ))}
            </div>
          )}

          {/* Complete 13-Category Deep Links Strip */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-gray-500 dark:text-[#94A3B8] flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
                Direct Index of All {CREATIVE_CATEGORIES.length} Curated Categories
              </span>
              <span className="text-[11px] font-mono text-gray-500 dark:text-[#94A3B8]">
                Preserving 100% of archived projects
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {CREATIVE_CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/gallery/${cat.id}`}
                  className="px-3 py-1.5 rounded-xl bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF] text-xs font-bold text-[#0A0F1D] dark:text-gray-200 hover:text-[#003882] dark:hover:text-[#00E5FF] flex items-center gap-1.5 transition-all"
                >
                  <span>{cat.title}</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10 text-[10px] font-mono text-gray-500 dark:text-[#94A3B8]">
                    {cat.items.length}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── D. COMPACT PROFESSIONAL PROFILE & CREDIBILITY ── */}
      <section className="py-16 sm:py-20 border-t border-gray-200 dark:border-[#2A3441]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="p-6 sm:p-10 rounded-2xl bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-mono font-bold uppercase">
                <Award className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Verified Profile • Experience &amp; Pedagogy</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
                Engineering Rigor Meets Creative Craft
              </h2>
              <p className="text-sm text-gray-600 dark:text-[#94A3B8] leading-relaxed">
                With an MTech in Production Management (University Silver Medalist, VTU), 3+ years of multidisciplinary product &amp; brand design practice, and 2,000+ design students mentored at Ducat Vikaspuri, Prashant connects user empathy, visual systems, and clean frontend delivery.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00E5FF] shrink-0" />
                  <span className="text-xs font-bold">10+ Verified Certs</span>
                </div>
                <div className="p-3 rounded-xl bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] flex items-center gap-2.5">
                  <GraduationCap className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-xs font-bold">2,000+ Students Mentored</span>
                </div>
                <div className="p-3 rounded-xl bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] flex items-center gap-2.5">
                  <Cpu className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-xs font-bold">Figma · Adobe · Next.js</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href="/about"
                className="w-full px-6 py-4 rounded-xl bg-[#003882] hover:bg-[#002B66] dark:bg-[#00E5FF] dark:hover:bg-[#00C8E0] text-white dark:text-[#06070A] font-extrabold text-xs uppercase tracking-wider flex items-center justify-between transition-all shadow-md"
              >
                <span>Open Full About, Career Timeline &amp; Skills</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </Link>
              <Link
                href="/experiments"
                className="w-full px-6 py-4 rounded-xl bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] hover:border-[#D4AF37] text-[#0A0F1D] dark:text-[#F8FAFC] font-extrabold text-xs uppercase tracking-wider flex items-center justify-between transition-all"
              >
                <span>Explore AI Lab, Client Websites &amp; 26-Slide Deck</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </Link>
              <Link
                href="/recruiter"
                onClick={() => trackEvent("project_open", "Recruiter Hiring Cockpit", "/recruiter")}
                className="w-full px-6 py-4 rounded-xl bg-amber-500/10 border border-amber-500/40 hover:border-amber-400 text-[#0A0F1D] dark:text-[#F5BA42] font-extrabold text-xs uppercase tracking-wider flex items-center justify-between transition-all"
              >
                <span>Open Dedicated Recruiter View &amp; JD Matcher</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </Link>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("resume_download", "Home Directory Resume PDF", "/")}
                className="w-full px-6 py-3.5 rounded-xl border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] text-xs font-mono font-bold uppercase tracking-wider text-gray-700 dark:text-[#CBD5E1] flex items-center justify-between transition-all"
              >
                <span>Download Verified Resume (PDF)</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
