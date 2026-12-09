"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Compass, Briefcase, Sparkles, Film, GraduationCap, 
  ArrowRight, X, ChevronRight, CheckCircle2, RotateCcw, 
  Layers, ExternalLink, HelpCircle
} from "lucide-react";
import { soundManager } from "@/utils/audioSystem";

export type VisitorJourneyId = "all" | "recruiter" | "client" | "director" | "student";

export interface JourneyMilestone {
  title: string;
  targetId: string;
  isExternalLink?: boolean;
  href?: string;
  desc: string;
}

export interface VisitorJourneyConfig {
  id: VisitorJourneyId;
  title: string;
  tagline: string;
  roleBadge: string;
  accent: string;
  icon: typeof Briefcase;
  milestones: JourneyMilestone[];
}

export const VISITOR_JOURNEYS: Record<Exclude<VisitorJourneyId, "all">, VisitorJourneyConfig> = {
  recruiter: {
    id: "recruiter",
    title: "Talent Acquisition / Recruiter",
    roleBadge: "Hiring & Credentials Lens",
    tagline: "Experience, verified skills, pedagogy, certified credentials, and executive resume.",
    accent: "#00E5FF",
    icon: Briefcase,
    milestones: [
      { title: "Experience & Background", targetId: "/about", desc: "Multidisciplinary career, MTech silver medal, and 3+ years experience" },
      { title: "Interactive Skill Universe", targetId: "/about#skills", desc: "Core tool competencies across Figma, React, Premiere & UI heuristics" },
      { title: "Selected Product Studies", targetId: "/ux", desc: "High-impact product UX/UI engineering projects" },
      { title: "Certification Vault", targetId: "/about#certifications", desc: "Verified credentials from Google, Cisco, Arena & Academic VTU" },
      { title: "Official Resume (PDF)", targetId: "resume", isExternalLink: true, href: "/resume.pdf", desc: "One-click access to verified curriculum vitae" }
    ]
  },
  client: {
    id: "client",
    title: "Prospective Commercial Client",
    roleBadge: "High-ROI Deliverables Lens",
    tagline: "Brand identity, theatrical keyart, conversion-tested graphics, and 4K commercials.",
    accent: "#D4AF37",
    icon: Sparkles,
    milestones: [
      { title: "Theatrical Movie Posters", targetId: "/gallery/posters", desc: "Original cinematic one-sheets and commercial marketing posters" },
      { title: "Corporate Brand Identity", targetId: "/gallery/branding", desc: "Enterprise identity manuals, logos, stationery, and vector guidelines" },
      { title: "Social Media Suites", targetId: "/gallery/social", desc: "High-CTR Instagram narrative feeds and campaign creatives" },
      { title: "4K Motion & Commercials", targetId: "/motion", desc: "PRASOLAR brand commercial, speed-ramp edits, and video reels" },
      { title: "Project Commissioning", targetId: "/#contact", desc: "Direct inquiry form, scope discussion, and email launch" }
    ]
  },
  director: {
    id: "director",
    title: "Creative Director / Design Lead",
    roleBadge: "Art Direction & Heuristics Lens",
    tagline: "Visual storytelling, surreal matte composites, design evolution, and heuristic rigor.",
    accent: "#8B5CF6",
    icon: Film,
    milestones: [
      { title: "Product Flagship Case Studies", targetId: "/ux", desc: "DeepAstro, TradeX, and JobOS systems architecture" },
      { title: "Surreal Matte Painting", targetId: "/gallery/manipulation", desc: "16-bit compositing, volumetric lighting, and fine-art painting" },
      { title: "Design Evolution (2020-2026)", targetId: "/experiments#evolution", desc: "Chronological craft progression with full 43MB PDF lookbooks" },
      { title: "Design Systems & Token Hierarchy", targetId: "/ux#process", desc: "Figma tokens, Nielsen Norman heuristics, and design processes" },
      { title: "Photoshop 68-Deliverable Vault", targetId: "photoshop-vault", isExternalLink: true, href: "/photoshop", desc: "Full commercial production archive" }
    ]
  },
  student: {
    id: "student",
    title: "Design Student / Learner",
    roleBadge: "Pedagogy & Design Systems Lens",
    tagline: "2,000+ cohort instruction, Figma token workflows, case study anatomy, and career trajectory.",
    accent: "#10B981",
    icon: GraduationCap,
    milestones: [
      { title: "UX Research & Process", targetId: "/ux#process", desc: "Empathy mapping, user flows, and wireframing best practices" },
      { title: "Design Systems & Tokens", targetId: "/ux#figma-lab", desc: "Mathematical grid alignment, color contrast, and component libraries" },
      { title: "2,000+ Student Cohort Pedagogy", targetId: "/about", desc: "Classroom instruction experience at Ducat Vikaspuri" },
      { title: "Skill Map & Knowledge Constellation", targetId: "/about#skills", desc: "Interrelated technical skill vectors and suggested projects" },
      { title: "Canva Design Deck (26 Slides)", targetId: "/experiments#presentation-deck", desc: "Full slide deck breaking down design system ROI" }
    ]
  }
};

interface VisitorJourneyNavigatorProps {
  currentJourney: VisitorJourneyId;
  onSelectJourney: (id: VisitorJourneyId) => void;
  onOpenRecruiterDossier?: () => void;
}

export default function VisitorJourneyNavigator({
  currentJourney,
  onSelectJourney,
  onOpenRecruiterDossier
}: VisitorJourneyNavigatorProps) {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);

  // Sync step index when journey changes
  useEffect(() => {
    setCurrentStep(0);
  }, [currentJourney]);

  const activeConfig = currentJourney !== "all" ? VISITOR_JOURNEYS[currentJourney] : null;

  const navigateMilestone = (milestone: JourneyMilestone) => {
    if (milestone.isExternalLink && milestone.href) {
      if (milestone.href.startsWith("/") && !milestone.href.endsWith(".pdf")) {
        router.push(milestone.href);
      } else {
        window.open(milestone.href, "_blank", "noopener,noreferrer");
      }
    } else if (milestone.targetId.startsWith("/")) {
      router.push(milestone.targetId);
    } else {
      const el = document.getElementById(milestone.targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleNextStep = () => {
    if (!activeConfig) return;
    soundManager.playClick();
    const nextIdx = (currentStep + 1) % activeConfig.milestones.length;
    setCurrentStep(nextIdx);
    navigateMilestone(activeConfig.milestones[nextIdx]);
  };

  const handleGoToMilestone = (idx: number) => {
    if (!activeConfig) return;
    soundManager.playClick();
    setCurrentStep(idx);
    navigateMilestone(activeConfig.milestones[idx]);
  };

  return (
    <>
      {/* ── Journey Guide Dock (Desktop Only — Mobile uses Experience Control Center to avoid overlapping floating buttons) ── */}
      <aside aria-label="Visitor exploration path" className="hidden md:block fixed bottom-20 left-4 sm:left-6 z-30 font-sans select-none">
        <AnimatePresence>
          {currentJourney !== "all" && activeConfig && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="mb-3 max-w-sm sm:max-w-md w-full rounded-2xl bg-[#090D18]/95 border border-[#2A3441] shadow-[0_15px_40px_rgba(0,0,0,0.85)] p-4 backdrop-blur-xl text-white"
            >
              {/* Top Banner */}
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/10">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full animate-ping" style={{ backgroundColor: activeConfig.accent }} />
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider" style={{ color: activeConfig.accent }}>
                    {activeConfig.roleBadge}
                  </span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="text-[10px] font-mono text-gray-400">
                    Step {currentStep + 1} of {activeConfig.milestones.length}
                  </span>
                  <button
                    onClick={() => {
                      soundManager.playClose();
                      onSelectJourney("all");
                    }}
                    className="p-1 rounded-md text-gray-400 hover:text-white"
                    title="Exit guided journey"
                    aria-label="Exit guided journey"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Current Milestone Detail */}
              <div className="space-y-1">
                <div className="text-xs font-black uppercase tracking-tight text-white flex items-center space-x-1.5">
                  <span>{activeConfig.milestones[currentStep]?.title}</span>
                  {activeConfig.milestones[currentStep]?.isExternalLink && <ExternalLink className="w-3 h-3 text-gold" />}
                </div>
                <p className="text-[11px] text-gray-300 leading-relaxed">
                  {activeConfig.milestones[currentStep]?.desc}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-2 pt-3 mt-2 border-t border-white/5">
                <div className="flex items-center space-x-1">
                  {activeConfig.milestones.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => handleGoToMilestone(i)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        currentStep === i ? "w-6 bg-[#00E5FF]" : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                      aria-label={`Jump to milestone ${i + 1}`}
                    />
                  ))}
                </div>

                <div className="flex items-center space-x-2">
                  {currentJourney === "recruiter" && onOpenRecruiterDossier && (
                    <button
                      onClick={onOpenRecruiterDossier}
                      className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[10px] font-mono font-bold uppercase transition-colors"
                    >
                      Dossier View
                    </button>
                  )}
                  <button
                    onClick={handleNextStep}
                    className="px-3 py-1.5 rounded-xl bg-[#00E5FF] hover:bg-[#38BDF8] text-black font-extrabold text-[11px] uppercase tracking-wider flex items-center space-x-1 transition-transform hover:scale-105 cursor-pointer shadow-md"
                  >
                    <span>Next Stop</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Journey Switcher Pill ── */}
        <div className="relative">
          <button
            onClick={() => {
              soundManager.playClick();
              setIsExpanded(!isExpanded);
            }}
            className={`h-10 px-4 rounded-full border shadow-xl flex items-center space-x-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              currentJourney !== "all"
                ? "bg-[#090D18] border-[#00E5FF] text-white shadow-[0_0_20px_rgba(0,229,255,0.25)]"
                : "bg-[#0A0E1A]/90 hover:bg-[#111827] border-white/15 text-gray-300 hover:text-white"
            }`}
            aria-label="Visitor Journey Lens Switcher"
          >
            <Compass className={`w-4 h-4 ${currentJourney !== "all" ? "text-[#00E5FF] animate-spin-slow" : "text-gold"}`} />
            <span>
              {currentJourney === "all" ? "EXPLORE LENS" : `LENS: ${currentJourney.toUpperCase()}`}
            </span>
            <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? "-rotate-90" : "rotate-0"}`} />
          </button>

          {/* Expanded Journey Options Popover */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute bottom-12 left-0 w-72 sm:w-80 rounded-2xl bg-[#090D18] border border-[#2A3441] p-2 shadow-2xl z-50 text-white font-sans"
              >
                <div className="p-2 border-b border-white/10 text-[10px] font-mono text-gray-400 uppercase tracking-widest flex items-center justify-between">
                  <span>Choose Your Focus Path</span>
                  <span>4 Journeys</span>
                </div>

                <div className="p-1 space-y-1">
                  {/* Default Free Exploration */}
                  <button
                    onClick={() => {
                      soundManager.playClick();
                      onSelectJourney("all");
                      setIsExpanded(false);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                      currentJourney === "all" ? "bg-white/10 text-white font-bold" : "hover:bg-white/5 text-gray-300"
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-gray-400">
                        <Compass className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold">Standard Free Exploration</div>
                        <div className="text-[10px] text-gray-400">Complete unrestricted portfolio experience</div>
                      </div>
                    </div>
                    {currentJourney === "all" && <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />}
                  </button>

                  {/* 4 Dedicated Journeys */}
                  {(Object.keys(VISITOR_JOURNEYS) as Array<Exclude<VisitorJourneyId, "all">>).map((key) => {
                    const cfg = VISITOR_JOURNEYS[key];
                    const Icon = cfg.icon;
                    const isSelected = currentJourney === key;
                    return (
                      <button
                        key={key}
                        onClick={() => {
                          soundManager.playClick();
                          onSelectJourney(key);
                          setIsExpanded(false);
                        }}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                          isSelected ? "bg-white/15 text-white font-bold border border-white/10" : "hover:bg-white/5 text-gray-300"
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${cfg.accent}20`, color: cfg.accent }}>
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-xs font-bold" style={{ color: isSelected ? cfg.accent : "white" }}>
                              {cfg.title}
                            </div>
                            <div className="text-[10px] text-gray-400 line-clamp-1">{cfg.tagline}</div>
                          </div>
                        </div>
                        {isSelected && <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: cfg.accent }} />}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </aside>
    </>
  );
}
