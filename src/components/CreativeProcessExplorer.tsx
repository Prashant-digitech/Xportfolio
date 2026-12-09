"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Target,
  Search,
  Lightbulb,
  LayoutTemplate,
  Sparkles,
  Palette,
  MonitorCheck,
  Award,
  ArrowUpRight,
  ShieldCheck,
  HelpCircle,
  SplitSquareHorizontal,
} from "lucide-react";
import { uxProjectsList } from "@/data/uxProjects";
import { trackEvent } from "@/utils/telemetry";

interface ProcessStage {
  id: string;
  num: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  boardImage: string;
  boardCaption: string;
  evidenceType: "Verified Case Board" | "Product Concept Target";
  headline: string;
  narrative: string;
  bullets: string[];
}

const FLAGSHIP_IDS = ["deepastro", "tradex", "cosmosx", "futuremind", "presentx", "securex"] as const;

export default function CreativeProcessExplorer() {
  const [selectedProjectId, setSelectedProjectId] = useState<string>("deepastro");
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [whyOpen, setWhyOpen] = useState<boolean>(false);
  const [compareToggle, setCompareToggle] = useState<boolean>(false);

  const flagships = useMemo(
    () => uxProjectsList.filter((p) => FLAGSHIP_IDS.includes(p.id as (typeof FLAGSHIP_IDS)[number])),
    []
  );

  const activeProject = useMemo(
    () => flagships.find((p) => p.id === selectedProjectId) || flagships[0],
    [flagships, selectedProjectId]
  );

  const stages: ProcessStage[] = useMemo(() => {
    if (!activeProject) return [];
    const artifacts = activeProject.caseStudy.evidenceArtifacts || [];
    const gal = activeProject.gallery || [];
    const pickBoard = (idx: number, fallbackIdx = 0) => {
      if (artifacts[idx]) return artifacts[idx];
      if (gal[idx]) {
        return {
          image: gal[idx].url,
          title: gal[idx].title,
          badge: "GALLERY ARTIFACT",
          explanation: gal[idx].caption,
          keyInsight: activeProject.summary,
          designDecision: activeProject.caseStudy.overview,
        };
      }
      if (artifacts[fallbackIdx]) return artifacts[fallbackIdx];
      if (gal[fallbackIdx]) {
        return {
          image: gal[fallbackIdx].url,
          title: gal[fallbackIdx].title,
          badge: "CASE ARTIFACT",
          explanation: gal[fallbackIdx].caption,
          keyInsight: activeProject.summary,
          designDecision: activeProject.caseStudy.overview,
        };
      }
      return {
        image: activeProject.image,
        title: activeProject.title,
        badge: activeProject.credibilityBadge || "CASE OVERVIEW",
        explanation: activeProject.summary,
        keyInsight: activeProject.summary,
        designDecision: activeProject.caseStudy.overview,
      };
    };

    if (activeProject.id === "deepastro") {
      return [
        {
          id: "challenge",
          num: "01",
          label: "Challenge",
          icon: Target,
          boardImage: pickBoard(5, 0).image,
          boardCaption: pickBoard(5, 0).title,
          evidenceType: "Verified Case Board",
          headline: "Translating Dense Vedic Mathematics Into Empowering Human Clarity",
          narrative: activeProject.caseStudy.problem.statement,
          bullets: activeProject.caseStudy.problem.points.slice(0, 4),
        },
        {
          id: "research",
          num: "02",
          label: "Research",
          icon: Search,
          boardImage: pickBoard(3, 0).image,
          boardCaption: pickBoard(3, 0).title,
          evidenceType: "Verified Case Board",
          headline: "Affinity Mapping & Seeker Cohort Synthesis",
          narrative: activeProject.caseStudy.research.summary,
          bullets: activeProject.caseStudy.research.personas.map(
            (p) => `${p.name} (${p.age}): ${p.goal}`
          ),
        },
        {
          id: "ideation",
          num: "03",
          label: "Ideation",
          icon: Lightbulb,
          boardImage: pickBoard(9, 0).image,
          boardCaption: pickBoard(9, 0).title,
          evidenceType: "Verified Case Board",
          headline: "Dual-Pane Architecture & Four Cognitive Pillars",
          narrative: activeProject.caseStudy.solution.statement,
          bullets: [
            "Sketching early split-pane desktop cockpit layouts to eliminate modal overload",
            "Grouping 11 sections into Foundation, Timing, Deep Dive & Guidance",
            pickBoard(10, 0).keyInsight || "Four cognitive pillars reduce domain friction.",
          ],
        },
        {
          id: "wireframes",
          num: "04",
          label: "Wireframes",
          icon: LayoutTemplate,
          boardImage: pickBoard(12, 0).image,
          boardCaption: pickBoard(12, 0).title,
          evidenceType: "Verified Case Board",
          headline: "Progressive Fidelity & 3-Input Onboarding Flows",
          narrative: pickBoard(12, 0).explanation,
          bullets: [
            pickBoard(11, 0).designDecision || "Persistent navigation sidebar on desktop with tactile mobile tab bar.",
            pickBoard(12, 0).designDecision || "Standardized 12-column responsive layout grid.",
            "12-column responsive grid verified across desktop and mobile thumb-zones",
          ],
        },
        {
          id: "visual",
          num: "05",
          label: "Visual Exploration",
          icon: Sparkles,
          boardImage: pickBoard(13, 0).image,
          boardCaption: pickBoard(13, 0).title,
          evidenceType: "Verified Case Board",
          headline: "Cosmic Obsidian Interface & Future Intelligence Slider",
          narrative: pickBoard(13, 0).explanation,
          bullets: activeProject.caseStudy.keyFeatures.slice(0, 3).map((f) => `${f.title}: ${f.desc}`),
        },
        {
          id: "design-system",
          num: "06",
          label: "Design System",
          icon: Palette,
          boardImage: pickBoard(14, 0).image,
          boardCaption: pickBoard(14, 0).title,
          evidenceType: "Verified Case Board",
          headline: activeProject.caseStudy.designSystem.theme,
          narrative: `${activeProject.caseStudy.designSystem.typography}. Structured 1:1 token parity between Figma components and Tailwind CSS.`,
          bullets: activeProject.caseStudy.designSystem.principles,
        },
        {
          id: "final-output",
          num: "07",
          label: "Final Output",
          icon: MonitorCheck,
          boardImage: pickBoard(0, 0).image,
          boardCaption: pickBoard(0, 0).title,
          evidenceType: "Verified Case Board",
          headline: "16-Board Master Architecture & Cross-Platform Handoff",
          narrative: activeProject.caseStudy.overview,
          bullets: activeProject.caseStudy.deliverables,
        },
        {
          id: "outcomes",
          num: "08",
          label: "Verified Outcomes",
          icon: Award,
          boardImage: pickBoard(15, 0).image,
          boardCaption: pickBoard(15, 0).title,
          evidenceType: "Verified Case Board",
          headline: "Documented Case Artifacts & Honest Proof Boundaries",
          narrative: activeProject.caseStudy.impact.summary,
          bullets: activeProject.caseStudy.impact.stats.map(
            (s) => `${s.number} — ${s.label}`
          ),
        },
      ];
    }

    const isConceptOrExploration =
      activeProject.id === "cosmosx" ||
      activeProject.id === "presentx" ||
      activeProject.id === "securex";

    // PresentX, FutureMind, SecureX, TradeX & CosmosX mapping from genuine assets
    return [
      {
        id: "challenge",
        num: "01",
        label: "Challenge",
        icon: Target,
        boardImage: pickBoard(1, 0).image,
        boardCaption: pickBoard(1, 0).title,
        evidenceType: isConceptOrExploration ? "Product Concept Target" : "Verified Case Board",
        headline: `Core Product Problem — ${activeProject.title}`,
        narrative: activeProject.caseStudy.problem.statement,
        bullets: activeProject.caseStudy.problem.points.slice(0, 4),
      },
      {
        id: "research",
        num: "02",
        label: "Research",
        icon: Search,
        boardImage: pickBoard(2, 0).image,
        boardCaption: pickBoard(2, 0).title,
        evidenceType: isConceptOrExploration ? "Product Concept Target" : "Verified Case Board",
        headline: "Domain Research & User Personas",
        narrative: activeProject.caseStudy.research.summary,
        bullets: activeProject.caseStudy.research.personas.map(
          (p) => `${p.name}: ${p.goal}`
        ),
      },
      {
        id: "ideation",
        num: "03",
        label: "Ideation",
        icon: Lightbulb,
        boardImage: pickBoard(activeProject.id === "presentx" ? 3 : 4, 0).image,
        boardCaption: pickBoard(activeProject.id === "presentx" ? 3 : 4, 0).title,
        evidenceType: isConceptOrExploration ? "Product Concept Target" : "Verified Case Board",
        headline: "Information Architecture & Signal Hierarchy",
        narrative: activeProject.caseStudy.solution.statement,
        bullets: activeProject.caseStudy.solution.highlights.slice(0, 3).map((h) => `${h.title}: ${h.desc}`),
      },
      {
        id: "wireframes",
        num: "04",
        label: "Wireframes",
        icon: LayoutTemplate,
        boardImage: pickBoard(activeProject.id === "presentx" ? 2 : 5, 1).image,
        boardCaption: pickBoard(activeProject.id === "presentx" ? 2 : 5, 1).title,
        evidenceType: "Verified Case Board",
        headline: "Ergonomic Workspace & Flow Validation",
        narrative: pickBoard(activeProject.id === "presentx" ? 2 : 5, 1).explanation,
        bullets: [
          pickBoard(activeProject.id === "presentx" ? 2 : 5, 1).keyInsight || activeProject.summary || activeProject.subtitle,
          pickBoard(activeProject.id === "presentx" ? 2 : 5, 1).designDecision || activeProject.caseStudy.overview,
        ],
      },
      {
        id: "visual",
        num: "05",
        label: "Visual Exploration",
        icon: Sparkles,
        boardImage: pickBoard(activeProject.id === "presentx" ? 1 : 6, 0).image,
        boardCaption: pickBoard(activeProject.id === "presentx" ? 1 : 6, 0).title,
        evidenceType: "Verified Case Board",
        headline: "High-Fidelity Interaction & Feature Execution",
        narrative: pickBoard(activeProject.id === "presentx" ? 1 : 6, 0).explanation,
        bullets: activeProject.caseStudy.keyFeatures.map((f) => `${f.title}: ${f.desc}`),
      },
      {
        id: "design-system",
        num: "06",
        label: "Design System",
        icon: Palette,
        boardImage: pickBoard(activeProject.id === "presentx" ? 4 : 8, 2).image,
        boardCaption: pickBoard(activeProject.id === "presentx" ? 4 : 8, 2).title,
        evidenceType: "Verified Case Board",
        headline: activeProject.caseStudy.designSystem.theme,
        narrative: activeProject.caseStudy.designSystem.typography,
        bullets: activeProject.caseStudy.designSystem.principles,
      },
      {
        id: "final-output",
        num: "07",
        label: "Final Output",
        icon: MonitorCheck,
        boardImage: pickBoard(0, 0).image,
        boardCaption: pickBoard(0, 0).title,
        evidenceType: "Verified Case Board",
        headline: `${activeProject.title} — Master Deliverable Package`,
        narrative: activeProject.caseStudy.overview,
        bullets: activeProject.caseStudy.deliverables,
      },
      {
        id: "outcomes",
        num: "08",
        label: "Verified Outcomes",
        icon: Award,
        boardImage: pickBoard(9, Math.max(0, artifacts.length - 1)).image,
        boardCaption: pickBoard(9, Math.max(0, artifacts.length - 1)).title,
        evidenceType: activeProject.id === "cosmosx" ? "Verified Case Board" : "Product Concept Target",
        headline: "Measured Architecture & Target Benchmarks",
        narrative: activeProject.caseStudy.impact.summary,
        bullets: activeProject.caseStudy.impact.stats.map(
          (s) => `${s.number} — ${s.label}`
        ),
      },
    ];
  }, [activeProject]);

  const currentStage = stages[activeStageIdx] || stages[0];
  if (!activeProject || !currentStage) return null;

  const StageIcon = currentStage.icon;

  return (
    <section
      id="process-explorer"
      aria-labelledby="process-explorer-heading"
      className="py-16 sm:py-20 border-y border-gray-200 dark:border-[#2A3441] bg-white/60 dark:bg-[#090D16] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header + Project Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-[#F5BA42] text-xs font-mono font-bold uppercase tracking-widest">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Interactive Creative Process Explorer • 8 Chapters</span>
            </div>
            <h2
              id="process-explorer-heading"
              className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]"
            >
              Inspect The{" "}
              <span className="text-[#003882] dark:text-[#00E5FF]">Design Craft Stage by Stage</span>
            </h2>
            <p className="text-sm text-gray-600 dark:text-[#94A3B8] leading-relaxed">
              Step through verified case-study evidence boards across Challenge, Research, Ideation, Wireframes, Visuals, Design System, Final Output, and Outcomes.
            </p>
          </div>

          {/* Flagship Selector */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Select Flagship Project">
            {flagships.map((proj) => {
              const active = proj.id === activeProject.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedProjectId(proj.id);
                    setActiveStageIdx(0);
                    trackEvent("process_stage", `${proj.title}: Challenge`, "/ux");
                  }}
                  className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-mono font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                    active
                      ? "bg-[#003882] border-[#003882] text-white dark:bg-[#00E5FF] dark:border-[#00E5FF] dark:text-[#06070A] shadow-md"
                      : "bg-white dark:bg-[#1A1F2B] border-gray-200 dark:border-[#2A3441] text-[#0A0F1D] dark:text-[#CBD5E1] hover:border-[#00E5FF]"
                  }`}
                >
                  {proj.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8-Stage Horizontal Stepper */}
        <div
          role="tablist"
          aria-label="Creative Process Chapters"
          className="flex items-center gap-2 overflow-x-auto touch-pan-x overscroll-x-contain thin-x-scrollbar pb-2"
        >
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            const active = idx === activeStageIdx;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveStageIdx(idx);
                  trackEvent("process_stage", `${activeProject.title}: ${stage.label}`, "/ux");
                }}
                className={`px-3.5 py-2.5 min-h-[44px] rounded-xl border text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                  active
                    ? "bg-[#0A0F1D] text-white border-[#00E5FF] dark:bg-[#1A2436] dark:text-[#00E5FF] shadow-md"
                    : "bg-white dark:bg-[#111827] border-gray-200 dark:border-[#2A3441] text-gray-600 dark:text-[#94A3B8] hover:text-[#0A0F1D] dark:hover:text-white"
                }`}
              >
                <span className="text-[10px] opacity-70">{stage.num}</span>
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{stage.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Chapter Stage Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white dark:bg-[#111827]/90 border border-gray-200 dark:border-[#2A3441] rounded-3xl p-5 sm:p-7 shadow-xl">
          {/* Left: Real Case Board Artifact (7 cols) with Optional Compare */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-3">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#06070A] border border-gray-200 dark:border-[#2A3441]">
              {compareToggle ? (
                <div className="grid grid-cols-2 gap-1 w-full h-full bg-[#06070A] p-1">
                  <div className="relative w-full h-full rounded-xl overflow-hidden border border-white/10">
                    <Image
                      src={(stages[3] || stages[0]).boardImage}
                      alt={`${activeProject.title} Wireframe / Exploration`}
                      fill
                      sizes="(max-width: 1024px) 50vw, 30vw"
                      className="object-contain"
                    />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[9px] font-mono text-[#F5BA42] uppercase">
                      Wireframe / Stage 04
                    </span>
                  </div>
                  <div className="relative w-full h-full rounded-xl overflow-hidden border border-white/10">
                    <Image
                      src={(stages[6] || stages[stages.length - 1]).boardImage}
                      alt={`${activeProject.title} Final Output`}
                      fill
                      sizes="(max-width: 1024px) 50vw, 30vw"
                      className="object-contain"
                    />
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[9px] font-mono text-[#00E5FF] uppercase">
                      Final UI / Stage 07
                    </span>
                  </div>
                </div>
              ) : (
                <>
                  <Image
                    src={currentStage.boardImage}
                    alt={`${activeProject.title} — ${currentStage.label}: ${currentStage.boardCaption}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-contain p-1.5"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 border border-white/15 text-[10px] font-mono font-bold uppercase text-[#00E5FF]">
                    STAGE {currentStage.num} / 08 • {currentStage.label}
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-gray-500 dark:text-[#94A3B8]">
              <span className="truncate">{currentStage.boardCaption}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-pressed={compareToggle}
                  onClick={() => setCompareToggle((v) => !v)}
                  className="px-2.5 py-1 rounded bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-[#00E5FF] text-[10px] font-bold uppercase text-[#0A0F1D] dark:text-[#CBD5E1] inline-flex items-center gap-1 cursor-pointer"
                >
                  <SplitSquareHorizontal className="w-3 h-3 text-[#00E5FF]" />
                  <span>{compareToggle ? "Single Board" : "Wireframe vs Final"}</span>
                </button>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold uppercase text-[10px]">
                  {currentStage.evidenceType}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Story, Key Points, Tokens (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
                <StageIcon className="w-4 h-4" aria-hidden="true" />
                <span>{activeProject.title} • {activeProject.credibilityBadge || "Verified Case"}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
                {currentStage.headline}
              </h3>

              <p className="text-xs sm:text-sm text-gray-700 dark:text-[#CBD5E1] leading-relaxed">
                {currentStage.narrative}
              </p>

              {/* Stage Evidence Bullets */}
              <ul className="space-y-2 pt-1">
                {currentStage.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="p-2.5 rounded-xl bg-gray-50 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] text-xs text-gray-800 dark:text-[#E2E8F0] flex items-start gap-2.5"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#003882] dark:text-[#00E5FF] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* WHY THIS DECISION? Interactive Reasoning Drawer (Feature 03) */}
              <div className="pt-2">
                <button
                  type="button"
                  aria-expanded={whyOpen}
                  onClick={() => setWhyOpen((prev) => !prev)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/30 dark:border-[#00E5FF]/35 text-[#003882] dark:text-[#00E5FF] font-mono font-extrabold text-xs uppercase tracking-wider flex items-center justify-between cursor-pointer hover:bg-[#003882]/15 dark:hover:bg-[#00E5FF]/15 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WHY THIS DECISION?</span>
                  </span>
                  <span>{whyOpen ? "Hide Rationale ▲" : "Inspect Reasoning ▼"}</span>
                </button>
                {whyOpen && (
                  <div className="mt-2 p-3.5 rounded-xl bg-gray-50 dark:bg-[#080B13] border border-gray-200 dark:border-[#2A3441] text-xs space-y-1.5 leading-relaxed">
                    <span className="text-[10px] font-mono font-bold uppercase text-amber-600 dark:text-[#F5BA42] block">
                      {currentStage.evidenceType === "Verified Case Board"
                        ? "Documented Decision Rationale"
                        : "Explanation of Design Rationale (Architecture Target)"}
                    </span>
                    <p className="text-gray-700 dark:text-[#CBD5E1]">
                      {activeProject.caseStudy.designDecisions?.[0]
                        ? `${activeProject.caseStudy.designDecisions[0].decision} — Chosen to resolve: ${activeProject.caseStudy.designDecisions[0].problem}`
                        : `Structured around ${activeProject.caseStudy.designSystem.principles.join(", ")} to eliminate cognitive noise at the ${currentStage.label.toLowerCase()} stage.`}
                    </p>
                  </div>
                )}
              </div>

              {/* Design System live palette preview on Design System stage */}
              {currentStage.id === "design-system" && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {activeProject.caseStudy.designSystem.colors.slice(0, 5).map((col) => (
                    <div
                      key={col.hex}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-50 dark:bg-[#0B0F17] border border-gray-200 dark:border-[#2A3441] text-[10px] font-mono"
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-white/20"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span className="font-bold text-[#0A0F1D] dark:text-white">{col.hex}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Chapter Controls + Open Full Case Study Link */}
            <div className="pt-4 border-t border-gray-200 dark:border-[#2A3441] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveStageIdx((prev) => (prev - 1 + stages.length) % stages.length)}
                  aria-label="Previous process chapter"
                  className="px-3 py-2 min-h-[40px] rounded-xl bg-gray-100 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] text-xs font-mono font-bold uppercase flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStageIdx((prev) => (prev + 1) % stages.length)}
                  aria-label="Next process chapter"
                  className="px-3 py-2 min-h-[40px] rounded-xl bg-gray-100 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] text-xs font-mono font-bold uppercase flex items-center gap-1 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <Link
                href={`/ux?project=${activeProject.id}`}
                onClick={() => trackEvent("project_open", `${activeProject.title} Full Case Study`, `/ux?project=${activeProject.id}`)}
                className="px-4 py-2.5 min-h-[40px] rounded-xl bg-[#003882] hover:bg-[#002B66] dark:bg-[#00E5FF] dark:hover:bg-[#00C8E0] text-white dark:text-[#06070A] font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm transition-all"
              >
                <span>Open Full Deck</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
