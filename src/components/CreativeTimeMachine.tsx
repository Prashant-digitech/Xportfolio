"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowUpRight, SplitSquareHorizontal, ChevronLeft, ChevronRight } from "lucide-react";

interface ArchiveStage {
  stageLabel: string;
  statusTag: string;
  image: string;
  note: string;
  dateNote: string;
}

interface ProjectEvolutionEntry {
  id: string;
  title: string;
  href: string;
  stages: ArchiveStage[];
}

const ARCHIVED_EVOLUTIONS: ProjectEvolutionEntry[] = [
  {
    id: "presentx",
    title: "PresentX — AI Slide Operating System",
    href: "/ux?project=presentx",
    stages: [
      {
        stageLabel: "Early Sketch / Lo-Fi",
        statusTag: "Archive Record",
        image: "/images/ux/presentx/presenterx_lofi_wireframe.png",
        note: "Initial structural canvas layout balancing slide thumbnail rail with AI narrative co-pilot and inspector.",
        dateNote: "Documented Wireframe Phase",
      },
      {
        stageLabel: "Mid-Fi Wireframe",
        statusTag: "Archive Record",
        image: "/images/ux/presentx/presenterx_midfi_wireframe.png",
        note: "Functional workspace containers establishing toolbar grouping, 2px borders, and slide layout hierarchy.",
        dateNote: "Documented Structural Phase",
      },
      {
        stageLabel: "Design System",
        statusTag: "Token Record",
        image: "/images/ux/presentx/presenterx_design_system.png",
        note: "Velvet navy surface palette, Electric Cyan / Purple tokens, and Outfit / Inter typographic scale.",
        dateNote: "Documented Token Phase",
      },
      {
        stageLabel: "Final Interface",
        statusTag: "Prototype Deliverable",
        image: "/images/ux/presentx/presenterx_highfi_dashboard.png",
        note: "High-fidelity dark editorial slide studio pairing narrative outline controls with live canvas rendering.",
        dateNote: "Documented Prototype Output",
      },
    ],
  },
  {
    id: "deepastro",
    title: "DeepAstro — AI Life Platform",
    href: "/ux?project=deepastro",
    stages: [
      {
        stageLabel: "Early Exploration",
        statusTag: "Board 04",
        image: "/images/ux/deepastro/DeepAstro-page-04.png",
        note: "Benchmarking legacy Vedic tables and mapping where user trust broke down across competitor portals.",
        dateNote: "Case Board 04 / 16",
      },
      {
        stageLabel: "Sketch & Ideation",
        statusTag: "Board 10",
        image: "/images/ux/deepastro/DeepAstro-page-10.png",
        note: "Evaluating split-pane cockpit composition vs single vertical scroll across rapid paper & FigJam sketches.",
        dateNote: "Case Board 10 / 16",
      },
      {
        stageLabel: "Wireframe Evolution",
        statusTag: "Board 13",
        image: "/images/ux/deepastro/DeepAstro-page-13.png",
        note: "Progressive Lo-Fi to Mid-Fi validation testing onboarding flow comprehension and 12-column cards.",
        dateNote: "Case Board 13 / 16",
      },
      {
        stageLabel: "Final Design",
        statusTag: "Board 14",
        image: "/images/ux/deepastro/DeepAstro-page-14.png",
        note: "Cosmic Obsidian multi-device interface unifying birth charts, transit timing, and conversational AI guidance.",
        dateNote: "Case Board 14 / 16",
      },
    ],
  },
  {
    id: "tradex",
    title: "TradeX Pro — Fintech Trading Terminal",
    href: "/ux?project=tradex",
    stages: [
      {
        stageLabel: "Wireframe Architecture",
        statusTag: "Archive Record",
        image: "/images/ux/tradex/tradex-desktop-wireframe.png",
        note: "Desktop multi-pane order depth and chart dock structuring dense intraday trading signals.",
        dateNote: "Wireframe Deliverable",
      },
      {
        stageLabel: "Brand & Signal Tokens",
        statusTag: "System Record",
        image: "/images/ux/tradex/tradex-brand-system.png",
        note: "Obsidian contrast matrix calibrating emerald gain signals, crimson risk warnings, and tabular mono fonts.",
        dateNote: "Brand System Deliverable",
      },
      {
        stageLabel: "Final Case Showcase",
        statusTag: "Master Case Board",
        image: "/images/ux/tradex/case-study-preview.png",
        note: "Complete institutional terminal case overview pairing order-book UX with risk protection controls.",
        dateNote: "Final Presentation Board",
      },
    ],
  },
  {
    id: "veronixx",
    title: "VS Veronixx — Client Storefront & POS",
    href: "/experiments#websites",
    stages: [
      {
        stageLabel: "Brand Identity & Collateral",
        statusTag: "Brand Record",
        image: "/images/clients/veronixx/veronixx-brand-identity.png",
        note: "Brand identity marks, typography, and commercial print assets tailored for retail customer trust.",
        dateNote: "Client Identity Suite",
      },
      {
        stageLabel: "Implemented Storefront & POS",
        statusTag: "Implemented Production",
        image: "/images/clients/veronixx/veronixx-web-banner.png",
        note: "Production storefront experience paired with offline SQLite ESC/POS checkout billing workflows.",
        dateNote: "Implemented Delivery",
      },
    ],
  },
];

export default function CreativeTimeMachine() {
  const [selectedProjIdx, setSelectedProjIdx] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [compareMode, setCompareMode] = useState(false);
  const [sliderPos, setSliderPos] = useState(50);

  const project = ARCHIVED_EVOLUTIONS[selectedProjIdx] || ARCHIVED_EVOLUTIONS[0];
  const currentStage = project.stages[stageIdx] || project.stages[0];
  const firstStage = project.stages[0];
  const lastStage = project.stages[project.stages.length - 1];

  return (
    <section
      id="time-machine"
      aria-labelledby="time-machine-heading"
      className="py-16 sm:py-20 border-t border-gray-200 dark:border-[#2A3441] bg-[#FAFAF7] dark:bg-[#06080E]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              Creative Time Machine // Verified Archive Progression
            </span>
            <h2
              id="time-machine-heading"
              className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]"
            >
              Trace Real Design Evolution Over Iterations
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-[#94A3B8]">
              Scrub through authentic documented stages—from early sketches and wireframes to design tokens and final interfaces—without invented dates.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {ARCHIVED_EVOLUTIONS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={idx === selectedProjIdx}
                onClick={() => {
                  setSelectedProjIdx(idx);
                  setStageIdx(0);
                  setCompareMode(false);
                }}
                className={`px-3.5 py-2 rounded-xl border text-xs font-mono font-bold uppercase cursor-pointer transition-colors ${
                  idx === selectedProjIdx
                    ? "bg-[#003882] border-[#003882] text-white dark:bg-[#00E5FF] dark:border-[#00E5FF] dark:text-black"
                    : "bg-white dark:bg-[#111827] border-gray-200 dark:border-[#2A3441] text-[#0A0F1D] dark:text-gray-300"
                }`}
              >
                {p.title.split(" — ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Timeline Controls */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Archived Version Stages">
            {project.stages.map((st, idx) => (
              <button
                key={st.stageLabel}
                type="button"
                role="tab"
                aria-selected={idx === stageIdx && !compareMode}
                onClick={() => {
                  setStageIdx(idx);
                  setCompareMode(false);
                }}
                className={`px-3.5 py-2 rounded-xl border text-xs font-mono font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  idx === stageIdx && !compareMode
                    ? "bg-[#0A0F1D] text-[#00E5FF] border-[#00E5FF]"
                    : "bg-white dark:bg-[#111827] border-gray-200 dark:border-[#2A3441] text-gray-600 dark:text-gray-300"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}. {st.stageLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-pressed={compareMode}
            onClick={() => setCompareMode((v) => !v)}
            className={`px-4 py-2 rounded-xl border text-xs font-mono font-bold uppercase inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              compareMode
                ? "bg-[#00E5FF] text-black border-[#00E5FF]"
                : "bg-white dark:bg-[#1A1F2B] border-gray-200 dark:border-[#2A3441] text-[#0A0F1D] dark:text-white"
            }`}
          >
            <SplitSquareHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{compareMode ? "Exit Early vs Final Compare" : "Compare Earliest vs Final"}</span>
          </button>
        </div>

        {/* Visual Stage / Before-After Compare */}
        <div className="rounded-3xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-lg">
          <div className="lg:col-span-8 space-y-3">
            {compareMode ? (
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#06070A] border border-[#2A3441]">
                  <Image src={lastStage.image} alt={`${project.title} Final`} fill className="object-contain p-1.5" />
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                  >
                    <Image src={firstStage.image} alt={`${project.title} Earliest`} fill className="object-contain p-1.5 bg-[#06070A]" />
                  </div>
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-[#00E5FF] pointer-events-none"
                    style={{ left: `${sliderPos}%` }}
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/80 text-[10px] font-mono font-bold text-[#F5BA42]">
                    {firstStage.stageLabel}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-black/80 text-[10px] font-mono font-bold text-[#00E5FF]">
                    {lastStage.stageLabel}
                  </span>
                </div>
                <label className="flex items-center gap-3 text-xs font-mono text-gray-500 dark:text-[#94A3B8]">
                  <span>Comparison Split ({sliderPos}%)</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={sliderPos}
                    onChange={(e) => setSliderPos(Number(e.target.value))}
                    aria-label="Compare earliest version against final version"
                    className="flex-1 accent-[#00E5FF]"
                  />
                </label>
              </div>
            ) : (
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#06070A] border border-[#2A3441]">
                <Image
                  src={currentStage.image}
                  alt={`${project.title} — ${currentStage.stageLabel}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-contain p-1.5"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/85 border border-white/15 text-[10px] font-mono font-bold text-[#00E5FF] uppercase">
                  {currentStage.dateNote}
                </span>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-4">
            <span className="px-2.5 py-1 rounded-md bg-[#003882]/10 dark:bg-[#00E5FF]/10 text-[#003882] dark:text-[#00E5FF] text-[10px] font-mono font-bold uppercase">
              {compareMode ? "Side-by-Side Evolution" : currentStage.statusTag}
            </span>
            <h3 className="text-xl font-black uppercase text-[#0A0F1D] dark:text-white">
              {compareMode ? `${firstStage.stageLabel} → ${lastStage.stageLabel}` : currentStage.stageLabel}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-[#CBD5E1] leading-relaxed">
              {compareMode ? `Comparing earliest archived board (${firstStage.dateNote}) directly against ${lastStage.dateNote}.` : currentStage.note}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-[#2A3441] gap-2">
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous version stage"
                  onClick={() => {
                    setCompareMode(false);
                    setStageIdx((prev) => (prev - 1 + project.stages.length) % project.stages.length);
                  }}
                  className="px-3 py-2 rounded-xl border border-gray-200 dark:border-[#2A3441] text-xs font-mono font-bold cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next version stage"
                  onClick={() => {
                    setCompareMode(false);
                    setStageIdx((prev) => (prev + 1) % project.stages.length);
                  }}
                  className="px-3 py-2 rounded-xl border border-gray-200 dark:border-[#2A3441] text-xs font-mono font-bold cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <Link
                href={project.href}
                className="px-4 py-2 rounded-xl bg-[#003882] dark:bg-[#00E5FF] text-white dark:text-black font-extrabold text-xs uppercase inline-flex items-center gap-1"
              >
                <span>Inspect Full Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
