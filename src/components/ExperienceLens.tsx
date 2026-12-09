"use client";

import Link from "next/link";
import {
  Briefcase,
  Layers,
  Palette,
  Handshake,
  Cpu,
  RotateCcw,
  ArrowUpRight,
  Compass,
} from "lucide-react";
import { usePortfolio } from "@/components/PortfolioContext";
import { UNIVERSE_PROJECTS, type ExperienceLensId } from "@/utils/universeCatalog";
import { trackEvent } from "@/utils/telemetry";

interface LensDefinition {
  id: ExperienceLensId;
  label: string;
  roleTag: string;
  headline: string;
  emphasis: string[];
  primaryRoute: { label: string; href: string };
  secondaryRoute: { label: string; href: string };
  icon: React.ComponentType<{ className?: string }>;
}

const LENS_CONFIGS: LensDefinition[] = [
  {
    id: "complete",
    label: "Complete Portfolio",
    roleTag: "All Disciplines · Unfiltered",
    headline: "Full multidisciplinary view across product UX systems, branding, photography, 4K film, and creative engineering.",
    emphasis: ["UX Flagships", "13 Galleries", "4K Motion Lab", "AI & Engineering"],
    primaryRoute: { label: "Explore All 12 UX Studies", href: "/ux" },
    secondaryRoute: { label: "Browse 13 Exhibition Rooms", href: "/gallery" },
    icon: Compass,
  },
  {
    id: "recruiter",
    label: "Recruiter Lens",
    roleTag: "Hiring · Credentials · Fit",
    headline: "Fast-track evaluation: verified MTech academic roots, 3+ years dedicated UX/visual craft, 2,000+ mentored designers, and resume.",
    emphasis: ["Introduction", "3+ Yrs Experience", "Capability DNA", "Selected Work", "Official CV", "Contact"],
    primaryRoute: { label: "Open Recruiter Hiring Cockpit", href: "/recruiter" },
    secondaryRoute: { label: "Download Resume (PDF)", href: "/resume.pdf" },
    icon: Briefcase,
  },
  {
    id: "ux",
    label: "UX Designer Lens",
    roleTag: "Systems · Research · Decisions",
    headline: "Inspect problem statements, affinity synthesis, information architecture, wireframe-to-final progression, and design tokens.",
    emphasis: ["UX Case Studies", "Research & IA", "Decision Replay", "Wireframes", "Design Systems", "Impact Simulator"],
    primaryRoute: { label: "Inspect All 12 UX Case Studies", href: "/ux" },
    secondaryRoute: { label: "Open Decision Replay", href: "/ux#process-explorer" },
    icon: Layers,
  },
  {
    id: "director",
    label: "Creative Director Lens",
    roleTag: "Art Direction · Keyart · Film",
    headline: "Curated visual storytelling: branding identity rules, theatrical movie posters, darkroom compositing, and 4K motion.",
    emphasis: ["Branding", "Cinema Posters", "Compositions", "Art Direction", "Motion Design", "VFX Breakdowns"],
    primaryRoute: { label: "Cinema Posters Screening Wall", href: "/gallery/posters" },
    secondaryRoute: { label: "Enter Motion & 4K VFX Lab", href: "/motion" },
    icon: Palette,
  },
  {
    id: "client",
    label: "Client Lens",
    roleTag: "Services · Delivery · Scope",
    headline: "Commercial execution showcased cleanly: deployed Veronixx commerce + POS, brand collateral, social creatives, and inquiry.",
    emphasis: ["Design Services", "Client Deliverables", "Creative Capabilities", "Collaboration", "Contact Brief"],
    primaryRoute: { label: "Start a Project Brief", href: "/contact" },
    secondaryRoute: { label: "Inspect Veronixx Client System", href: "/experiments#websites" },
    icon: Handshake,
  },
  {
    id: "technical",
    label: "Technical Lens",
    roleTag: "Architecture · AI · Front-End",
    headline: "Creative technology, React/Next.js frontend builds, TypeScript design tokens, OpenRouter AI synthesis, and performance telemetry.",
    emphasis: ["Product Architecture", "Next.js & TypeScript", "AI Experiments", "Design Tokens", "Creative Code"],
    primaryRoute: { label: "Open AI & Creative Tech Lab", href: "/experiments" },
    secondaryRoute: { label: "Open Creative Playground", href: "/experiments#playground" },
    icon: Cpu,
  },
];

export default function ExperienceLens() {
  const { experienceLens, setExperienceLens } = usePortfolio();

  const current = LENS_CONFIGS.find((l) => l.id === experienceLens) || LENS_CONFIGS[0];
  const spotlightProjects = UNIVERSE_PROJECTS.filter((p) => p.lenses.includes(experienceLens)).slice(0, 3);

  const handleSelectLens = (id: ExperienceLensId) => {
    setExperienceLens(id);
    trackEvent("finder_select", `Experience Lens: ${id}`, "/");
  };

  return (
    <section
      id="experience-lens"
      aria-labelledby="experience-lens-heading"
      className="py-12 sm:py-16 border-t border-gray-200 dark:border-[#2A3441] bg-[#FAFAF7] dark:bg-[#070910] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
              Experience Lens // Adaptive Perspective
            </span>
            <h2
              id="experience-lens-heading"
              className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]"
            >
              Choose Your Perspective Across The Universe
            </h2>
          </div>

          {experienceLens !== "complete" && (
            <button
              type="button"
              onClick={() => handleSelectLens("complete")}
              className="self-start lg:self-auto px-3.5 py-2 rounded-xl border border-gray-300 dark:border-[#2A3441] bg-white dark:bg-[#1A1F2B] hover:border-[#00E5FF] text-xs font-mono font-bold uppercase text-[#0A0F1D] dark:text-[#CBD5E1] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#00E5FF]" aria-hidden="true" />
              <span>Reset to Complete Portfolio</span>
            </button>
          )}
        </div>

        {/* Lens Selector Strip */}
        <div role="group" aria-label="Experience Perspective Switcher" className="flex flex-wrap gap-2">
          {LENS_CONFIGS.map((lens) => {
            const Icon = lens.icon;
            const active = lens.id === experienceLens;
            return (
              <button
                key={lens.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectLens(lens.id)}
                className={`px-4 py-2.5 min-h-[44px] rounded-xl border text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-all cursor-pointer ${
                  active
                    ? "bg-[#003882] border-[#003882] text-white dark:bg-[#00E5FF] dark:border-[#00E5FF] dark:text-[#06070A] shadow-md"
                    : "bg-white dark:bg-[#111827] border-gray-200 dark:border-[#2A3441] text-[#1E293B] dark:text-[#CBD5E1] hover:border-[#003882] dark:hover:border-[#00E5FF]"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{lens.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Lens Orientation Panel */}
        <div
          aria-live="polite"
          className="rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#111827]/90 border border-gray-200 dark:border-[#2A3441] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/25 dark:border-[#00E5FF]/30 text-[10px] font-mono font-bold uppercase text-[#003882] dark:text-[#00E5FF]">
                ACTIVE LENS: {current.label}
              </span>
              <span className="text-[11px] font-mono text-gray-500 dark:text-[#94A3B8]">
                {current.roleTag}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#0A0F1D] dark:text-[#F8FAFC] leading-relaxed font-medium">
              {current.headline}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {current.emphasis.map((tag, idx) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] text-[10px] font-mono font-bold text-[#1E293B] dark:text-[#CBD5E1]"
                >
                  {String(idx + 1).padStart(2, "0")} · {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={current.primaryRoute.href}
                className="px-4 py-2.5 min-h-[42px] rounded-xl bg-[#003882] hover:bg-[#002B66] dark:bg-[#00E5FF] dark:hover:bg-[#00C8E0] text-white dark:text-[#06070A] font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 transition-all"
              >
                <span>{current.primaryRoute.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={current.secondaryRoute.href}
                className="px-4 py-2.5 min-h-[42px] rounded-xl bg-gray-50 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] text-xs font-bold uppercase tracking-wider text-[#0A0F1D] dark:text-[#F8FAFC] inline-flex items-center gap-1.5 transition-all"
              >
                <span>{current.secondaryRoute.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 3 Lens-Matched Priority Destinations */}
          <div className="lg:col-span-5 space-y-2.5">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-500 dark:text-[#94A3B8] block">
              Priority Stops For {current.label}
            </span>
            {spotlightProjects.map((proj) => (
              <Link
                key={proj.id}
                href={proj.href}
                onClick={() => trackEvent("project_open", `Lens Highlight: ${proj.title}`, proj.href)}
                className="p-3 rounded-xl bg-gray-50 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] flex items-center justify-between gap-3 group transition-colors"
              >
                <div className="min-w-0">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#003882] dark:text-[#00E5FF] block">
                    {proj.discipline} · {proj.proofStatus}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#0A0F1D] dark:text-white group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] truncate block">
                    {proj.title}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-gray-400 group-hover:text-[#00E5FF]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
