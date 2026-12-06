"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Network, ListFilter, CheckCircle2, 
  ExternalLink, ArrowRight, Layers, Sliders, Laptop, Compass, Cpu
} from "lucide-react";
import { ProfileData } from "@/app/page";
import { useTheme } from "next-themes";
import { UNIVERSE_PROJECTS } from "@/utils/universeCatalog";
import Link from "next/link";

export interface SkillGroup {
  id: string;
  name: string;
  category: "product" | "visual" | "tech";
  categoryLabel: string;
  focusTag: string;
  description: string;
  deliverables: string[];
  tools: string[];
  verifiedContext: string;
  relatedCapabilities: string[];
  accentColor: string;
  x: number;
  y: number;
  r: number;
}

// 10 Interconnected Creative DNA Capabilities (Feature 02)
const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "graphic-design",
    name: "Graphic Design",
    category: "visual",
    categoryLabel: "Visual Arts & Composition",
    focusTag: "112 Curated Artworks",
    description: "Editorial publication grids, commercial advertising keyart, poster typography hierarchy, color balance, and high-resolution compositing.",
    deliverables: ["Magazine Editions", "Commercial Ads", "Print Flyers", "Digital Art"],
    tools: ["Adobe Photoshop", "Camera RAW", "InDesign", "Illustrator"],
    verifiedContext: "9+ print/visual exhibition categories across the production archive",
    relatedCapabilities: ["Branding", "VFX", "Design Systems"],
    accentColor: "#D4AF37",
    x: 90,
    y: 230,
    r: 28
  },
  {
    id: "uiux",
    name: "UI/UX",
    category: "product",
    categoryLabel: "Research & Interaction",
    focusTag: "12 UX Case Studies",
    description: "User research, personas, journey mapping, information architecture, Nielsen Norman heuristics, and WCAG 2.2 AA accessibility compliance.",
    deliverables: ["Case Study Boards", "User Flows", "Wireframes", "Usability Reviews"],
    tools: ["Figma", "FigJam", "Miro", "Maze / Testing"],
    verifiedContext: "DeepAstro 16-board study, TradeX Pro, PathWise, FutureMind & PresentX",
    relatedCapabilities: ["Product Design", "Design Systems", "AI-Assisted Workflows"],
    accentColor: "#00E5FF",
    x: 170,
    y: 110,
    r: 31
  },
  {
    id: "product",
    name: "Product Design",
    category: "product",
    categoryLabel: "End-to-End Architecture",
    focusTag: "Full Product Flows",
    description: "Translating complex multi-domain workflows across AI platforms, fintech terminals, cybersecurity, and retail POS into cohesive products.",
    deliverables: ["Multi-Platform UI", "Merchant POS Console", "Onboarding Flows", "Product Specs"],
    tools: ["Figma", "Interactive Prototypes", "SQLite POS Specs", "Product Strategy"],
    verifiedContext: "Shipped VS Veronixx storefront/POS + 5 flagship product architectures",
    relatedCapabilities: ["UI/UX", "Design Systems", "Creative Technology"],
    accentColor: "#00F5A0",
    x: 330,
    y: 100,
    r: 30
  },
  {
    id: "branding",
    name: "Branding",
    category: "visual",
    categoryLabel: "Identity & Mark Systems",
    focusTag: "Brand Manuals & Logos",
    description: "Logomark geometry, corporate identity guidelines, stationery packaging mockups, CMYK readiness, and cohesive cross-channel branding.",
    deliverables: ["Identity Manuals", "Wordmarks & Monograms", "Stationery Suites", "Pitch Decks"],
    tools: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma"],
    verifiedContext: "VS Veronixx identity, PRASOLAR brand kit, 12 identity & logo folios",
    relatedCapabilities: ["Graphic Design", "Motion Design", "Design Systems"],
    accentColor: "#FF6B00",
    x: 120,
    y: 350,
    r: 27
  },
  {
    id: "motion",
    name: "Motion Design",
    category: "visual",
    categoryLabel: "Kinetic & Brand Motion",
    focusTag: "4K Motion Reels",
    description: "Kinetic typography, vector icon choreography, UI transition curves, and brand commercial sequences synchronized to multi-track sound.",
    deliverables: ["Brand Motion Reels", "HUD Telemetry Graphics", "Title Sequences"],
    tools: ["After Effects", "Cinema 4D", "Lottie / Framer Motion"],
    verifiedContext: "Portfolio Showreel 4K, PRASOLAR Brand Commercial & Graphics Showreel",
    relatedCapabilities: ["VFX", "Video Editing", "Branding"],
    accentColor: "#9D4EDD",
    x: 410,
    y: 220,
    r: 27
  },
  {
    id: "vfx",
    name: "VFX",
    category: "visual",
    categoryLabel: "Compositing & CGI",
    focusTag: "3D Tracking & Keys",
    description: "3D camera match-moving, green-screen chroma extraction, volumetric atmospheric passes, particle simulations, and photo-real matte blends.",
    deliverables: ["3D Camera Composites", "Sci-Fi Trailer Teasers", "Matte Painting Scenes"],
    tools: ["After Effects", "Photoshop CC", "3D Space Tracking", "Wacom Intuos"],
    verifiedContext: "VFX & CGI Showreel 4K, Avatar Teaser, 14 Manipulation works",
    relatedCapabilities: ["Motion Design", "Video Editing", "Graphic Design"],
    accentColor: "#F59E0B",
    x: 390,
    y: 340,
    r: 26
  },
  {
    id: "video",
    name: "Video Editing",
    category: "visual",
    categoryLabel: "Editorial Rhythm & Grade",
    focusTag: "10+ Film Productions",
    description: "Narrative commercial pacing, speed-ramp match cuts, Rec.709 / LUT color grading in DaVinci Resolve, and multi-track sound mastering.",
    deliverables: ["4K Showreels", "Retail Launch Films", "Commercial Ads", "Travel Films"],
    tools: ["Premiere Pro", "DaVinci Resolve", "Soundly", "Audition"],
    verifiedContext: "10+ verified reels & client launch videos in the Motion & Film Lab",
    relatedCapabilities: ["Motion Design", "VFX", "Creative Technology"],
    accentColor: "#EC4899",
    x: 270,
    y: 410,
    r: 27
  },
  {
    id: "creative-tech",
    name: "Creative Technology",
    category: "tech",
    categoryLabel: "Front-End & Systems",
    focusTag: "Next.js · TypeScript",
    description: "Bridging visual design and production implementation using React, Next.js, TypeScript, Tailwind CSS tokens, Canvas/Three.js, and hardware POS UI.",
    deliverables: ["Production Web Apps", "Design Token Contracts", "Canvas Tools"],
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js"],
    verifiedContext: "Built VS Veronixx web commerce + offline ESC/POS terminal & XPortfolio",
    relatedCapabilities: ["Product Design", "Design Systems", "AI-Assisted Workflows"],
    accentColor: "#3B82F6",
    x: 270,
    y: 230,
    r: 30
  },
  {
    id: "ai-workflows",
    name: "AI-Assisted Workflows",
    category: "tech",
    categoryLabel: "Generative UX & Agents",
    focusTag: "Human-in-Loop AI",
    description: "Designing transparent AI interfaces, prompt pipelines, verifiable confidence UX, and deterministic-vs-AI separation patterns.",
    deliverables: ["AI Astrology OS", "AI Slide Workspace", "OpenRouter Sandbox"],
    tools: ["Prompt Systems", "Gemini / OpenRouter", "Human-Centered AI Patterns"],
    verifiedContext: "DeepAstro AI, FutureMind OS, PresentX Copilot & AI Lab playground",
    relatedCapabilities: ["UI/UX", "Creative Technology", "Product Design"],
    accentColor: "#38BDF8",
    x: 190,
    y: 295,
    r: 27
  },
  {
    id: "design-systems",
    name: "Design Systems",
    category: "product",
    categoryLabel: "Tokens & Governance",
    focusTag: "1:1 Figma-to-Code",
    description: "Multi-theme color tokens, semantic typography scales (Satoshi/Geist/Inter), accessible contrast ratios, and documented React component specs.",
    deliverables: ["Color & Type Tokens", "Component Libraries", "WCAG 2.2 AA Contrast Specs"],
    tools: ["Figma Variables", "Auto-Layout", "Tailwind @theme", "CSS Custom Props"],
    verifiedContext: "DeepAstro Obsidian System, TradeX Signal Tokens, PresentX & XPortfolio",
    relatedCapabilities: ["UI/UX", "Product Design", "Branding"],
    accentColor: "#10B981",
    x: 250,
    y: 165,
    r: 29
  }
];

// Constellation edges linking all 10 interrelated capability nodes
const CONSTELLATION_EDGES = [
  [0, 3], [0, 5], [0, 9],
  [1, 2], [1, 8], [1, 9],
  [2, 7], [2, 8], [2, 9],
  [3, 4], [3, 9],
  [4, 5], [4, 6],
  [5, 6], [6, 7], [7, 8], [7, 9],
];

interface SkillUniverseProps {
  profile: ProfileData;
}

export default function SkillUniverse({ profile }: SkillUniverseProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"canvas" | "list">("canvas");
  const { resolvedTheme } = useTheme();

  // Floating ambient background particles
  const particlesRef = useRef<Array<{ x: number; y: number; vx: number; vy: number; size: number; alpha: number }>>([]);

  useEffect(() => {
    // Initialize 30 subtle particles
    particlesRef.current = Array.from({ length: 30 }, () => ({
      x: Math.random() * 500,
      y: Math.random() * 500,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2 + 1,
      alpha: Math.random() * 0.4 + 0.1
    }));
  }, []);

  useEffect(() => {
    if (viewMode !== "canvas") return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrameId: number;
    let pulseAngle = 0;
    const mouse = { x: -1000, y: -1000 };

    const updateCanvasScale = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const displayWidth = Math.min(rect.width, 500);
      const displayHeight = displayWidth * (500 / 500); // 1:1 aspect ratio
      const dpr = window.devicePixelRatio || 1;

      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;
      canvas.style.width = `${displayWidth}px`;
      canvas.style.height = `${displayHeight}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0); // reset transform
      ctx.scale(dpr * (displayWidth / 500), dpr * (displayHeight / 500));
    };

    updateCanvasScale();
    window.addEventListener("resize", updateCanvasScale);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = 500 / rect.width;
      const scaleY = 500 / rect.height;
      mouse.x = (e.clientX - rect.left) * scaleX;
      mouse.y = (e.clientY - rect.top) * scaleY;

      let found: number | null = null;
      SKILL_GROUPS.forEach((n, idx) => {
        const dx = n.x - mouse.x;
        const dy = n.y - mouse.y;
        if (Math.sqrt(dx * dx + dy * dy) <= n.r + 6) {
          found = idx;
        }
      });
      setHoveredIdx(found);
    };

    const handleCanvasClick = () => {
      if (hoveredIdx !== null) {
        setSelectedIdx(hoveredIdx);
      }
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("click", handleCanvasClick);

    const draw = () => {
      ctx.clearRect(0, 0, 500, 500);
      pulseAngle += 0.03;
      const pulseFactor = 0.5 + 0.5 * Math.sin(pulseAngle);

      // 1. Draw subtle ambient particles
      const isLight = resolvedTheme === "light";
      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = 500;
        if (p.x > 500) p.x = 0;
        if (p.y < 0) p.y = 500;
        if (p.y > 500) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = isLight 
          ? `rgba(0, 0, 0, ${p.alpha * 0.15})` 
          : `rgba(212, 175, 55, ${p.alpha * 0.25})`;
        ctx.fill();
      });

      // 2. Draw constellation connection edges
      CONSTELLATION_EDGES.forEach(([fromIdx, toIdx]) => {
        const fromNode = SKILL_GROUPS[fromIdx];
        const toNode = SKILL_GROUPS[toIdx];
        const isConnectedToHover = hoveredIdx === fromIdx || hoveredIdx === toIdx;
        const isConnectedToSelected = selectedIdx === fromIdx || selectedIdx === toIdx;

        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);

        if (isConnectedToHover || isConnectedToSelected) {
          ctx.strokeStyle = `rgba(212, 175, 55, ${0.4 + pulseFactor * 0.4})`;
          ctx.lineWidth = 1.8;
        } else {
          ctx.strokeStyle = isLight ? "rgba(0, 0, 0, 0.08)" : "rgba(255, 255, 255, 0.09)";
          ctx.lineWidth = 0.8;
        }
        ctx.stroke();
      });

      // 3. Draw constellation nodes
      SKILL_GROUPS.forEach((n, idx) => {
        const isHovered = hoveredIdx === idx;
        const isSelected = selectedIdx === idx;

        // Ambient outer glow ring
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + (isSelected ? 7 : isHovered ? 5 : 2), 0, Math.PI * 2);
        ctx.fillStyle = isSelected 
          ? `${n.accentColor}33` 
          : isHovered 
          ? `${n.accentColor}26` 
          : `${n.accentColor}0D`;
        ctx.fill();

        // Node stroke border
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.strokeStyle = isSelected 
          ? n.accentColor 
          : isHovered 
          ? n.accentColor 
          : isLight 
          ? "rgba(0, 0, 0, 0.2)" 
          : "rgba(255, 255, 255, 0.25)";
        ctx.lineWidth = isSelected ? 2.4 : isHovered ? 2.0 : 1.2;
        ctx.stroke();

        // Fill background of node
        ctx.fillStyle = isLight ? "#ffffff" : "#0D111A";
        ctx.fill();

        // Node text label
        ctx.fillStyle = isSelected || isHovered 
          ? (isLight ? "#000000" : "#ffffff") 
          : (isLight ? "#4B5563" : "#CBD5E1");
        ctx.font = isSelected ? "bold 10px sans-serif" : "600 9px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // Multi-line wrap for labels with spaces
        const words = n.name.split(" ");
        if (words.length > 1 && n.name.length > 8) {
          ctx.fillText(words[0], n.x, n.y - 5);
          ctx.fillText(words.slice(1).join(" "), n.x, n.y + 6);
        } else {
          ctx.fillText(n.name, n.x, n.y);
        }

        // Verified scope badge below selected/hovered node
        if (isSelected || isHovered) {
          ctx.fillStyle = n.accentColor;
          ctx.font = "bold 8px monospace";
          ctx.fillText(n.focusTag, n.x, n.y + n.r + 9);
        }
      });

      animFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("click", handleCanvasClick);
      window.removeEventListener("resize", updateCanvasScale);
      cancelAnimationFrame(animFrameId);
    };
  }, [hoveredIdx, selectedIdx, viewMode, resolvedTheme]);

  const activeGroup = SKILL_GROUPS[selectedIdx] || SKILL_GROUPS[0];
  const linkedProjects = UNIVERSE_PROJECTS.filter((p) => p.capabilities.includes(activeGroup.name)).slice(0, 4);

  return (
    <section id="skills" className="relative py-24 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white transition-colors duration-300 overflow-hidden">
      <div className="absolute top-[20%] left-[-10%] w-[380px] h-[380px] bg-gold/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[380px] h-[380px] bg-[#00E5FF]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-[#003882] dark:text-[#00E5FF] px-3.5 py-1 rounded-full bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/20 dark:border-[#00E5FF]/20">
            DISCIPLINE GRAPH &amp; PROFICIENCY
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mt-4 text-[#111318] dark:text-white uppercase">
            SKILL <span className="text-gradient-gold">CONSTELLATION</span>
          </h2>
          <div className="w-16 h-[2px] bg-gold mt-4 shadow-[0_0_12px_#D4AF37]" />
          <p className="text-[#4B5563] dark:text-slate-300 mt-4 max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed">
            An interconnected topology of 10 core disciplines mapping product design, visual artistry, systems architecture, creative tech, and professional pedagogy.
          </p>

          {/* View Mode Toggle: Interactive Constellation vs WCAG AA Accessible List */}
          <div className="flex items-center gap-2 mt-6 p-1 rounded-xl bg-white dark:bg-[#131824] border border-gray-200 dark:border-[#2A3441] shadow-sm">
            <button
              onClick={() => setViewMode("canvas")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                viewMode === "canvas"
                  ? "bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-[#06070A] shadow-sm"
                  : "text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              <span>Constellation Graph</span>
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                viewMode === "list"
                  ? "bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-[#06070A] shadow-sm"
                  : "text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
              }`}
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span>Accessible List View</span>
            </button>
          </div>
        </div>

        {/* ── MODE A: INTERACTIVE CONSTELLATION GRAPH ── */}
        {viewMode === "canvas" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Canvas Interactive Viewport (7 cols) */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center">
              <div 
                ref={containerRef}
                className="w-full max-w-[500px] aspect-square rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A0D14] shadow-2xl p-4 relative flex items-center justify-center overflow-hidden"
              >
                <canvas 
                  ref={canvasRef}
                  className="cursor-pointer touch-none"
                  aria-label="Interactive Skill Constellation showing 8 connected skill groups. Click any node to inspect details."
                />

                <div className="absolute bottom-3 left-4 flex items-center space-x-2 text-[10px] font-mono text-gray-500 dark:text-gray-400 select-none">
                  <span className="w-2 h-2 rounded-full bg-gold animate-ping" />
                  <span>CLICK ANY NODE TO INSPECT</span>
                </div>

                <div className="absolute top-3 right-4 text-[10px] font-mono text-gray-400 uppercase">
                  8 Connected Disciplines
                </div>
              </div>

              {/* Quick Node Selector Pills (Mobile Friendly) */}
              <div className="flex flex-wrap justify-center gap-1.5 mt-4 max-w-lg">
                {SKILL_GROUPS.map((g, idx) => (
                  <button
                    key={g.id}
                    onClick={() => setSelectedIdx(idx)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      selectedIdx === idx 
                        ? "bg-gold text-black font-extrabold shadow-sm scale-105" 
                        : "bg-white dark:bg-[#131824] border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-gold hover:text-gold"
                    }`}
                  >
                    {g.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Skill Details Card (5 cols) */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGroup.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0F1420] border border-gray-200 dark:border-[#222A38] shadow-2xl relative overflow-hidden space-y-5"
                >
                  {/* Top glowing line matching skill accent */}
                  <div 
                    className="absolute top-0 left-0 right-0 h-[3px]"
                    style={{ backgroundColor: activeGroup.accentColor }}
                  />

                  {/* Header & Category */}
                  <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-white/10">
                    <span 
                      className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full"
                      style={{ 
                        color: activeGroup.accentColor, 
                        backgroundColor: `${activeGroup.accentColor}1A`,
                        border: `1px solid ${activeGroup.accentColor}4D`
                      }}
                    >
                      {activeGroup.categoryLabel}
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">
                      DISCIPLINE #{selectedIdx + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-[#111318] dark:text-white uppercase tracking-tight">
                      {activeGroup.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">
                      {activeGroup.description}
                    </p>
                  </div>

                  {/* Deliverables & Verified Experience Context */}
                  <div className="space-y-2.5">
                    <div className="p-3 rounded-xl bg-gray-50 dark:bg-[#131926] border border-gray-200 dark:border-white/10 text-xs">
                      <span className="text-[10px] font-mono uppercase text-gray-500 dark:text-gray-400 font-bold block mb-1">
                        Verified Experience &amp; Scope ({activeGroup.focusTag})
                      </span>
                      <span className="text-[#111318] dark:text-gray-200">{activeGroup.verifiedContext}</span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold block mb-1.5">
                        Key Deliverables
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeGroup.deliverables.map((d) => (
                          <span key={d} className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-200">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Related Capabilities (Interactive Jump) */}
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold block mb-1.5">
                      Connected Capabilities
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeGroup.relatedCapabilities.map((capName) => {
                        const targetIdx = SKILL_GROUPS.findIndex((s) => s.name === capName);
                        return (
                          <button
                            key={capName}
                            type="button"
                            onClick={() => targetIdx >= 0 && setSelectedIdx(targetIdx)}
                            className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-[#00E5FF]/10 border border-[#00E5FF]/30 text-[#003882] dark:text-[#00E5FF] hover:bg-[#00E5FF] hover:text-black transition-colors cursor-pointer"
                          >
                            {capName} →
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tools & Core Competencies */}
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold block mb-2">
                      Tools &amp; Workflows
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeGroup.tools.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Associated Projects Links Derived Dynamically from Catalog */}
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold block mb-2">
                      Real Portfolio Projects Demonstrating {activeGroup.name}
                    </span>
                    <div className="space-y-2">
                      {linkedProjects.map((proj) => (
                        <Link
                          key={proj.id}
                          href={proj.href}
                          className="p-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#131926] hover:border-gold text-xs font-semibold text-[#111318] dark:text-gray-200 flex items-center justify-between group transition-all"
                        >
                          <span className="group-hover:text-gold transition-colors truncate">{proj.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-gold group-hover:translate-x-1 transition-all shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        ) : (
          /* ── MODE B: ACCESSIBLE SEMANTIC LIST VIEW (WCAG 2.1 AA) ── */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILL_GROUPS.map((g, idx) => (
              <div
                key={g.id}
                tabIndex={0}
                className="p-6 rounded-2xl bg-white dark:bg-[#0F1420] border border-gray-200 dark:border-[#222A38] hover:border-gold shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between focus:ring-2 focus:ring-gold outline-none"
                aria-label={`Skill group: ${g.name}, ${g.focusTag}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span 
                      className="text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded"
                      style={{ 
                        color: g.accentColor, 
                        backgroundColor: `${g.accentColor}1A`,
                        border: `1px solid ${g.accentColor}33`
                      }}
                    >
                      {g.categoryLabel}
                    </span>
                    <span className="text-[11px] font-black font-mono text-gold">
                      {g.focusTag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#111318] dark:text-white">
                    {g.name}
                  </h3>

                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                    {g.description}
                  </p>

                  <div>
                    <span className="text-[10px] font-mono uppercase text-gray-400 font-bold block mb-1.5">
                      Tools:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {g.tools.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded text-[9px] bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-white/5 mt-4">
                  <span className="text-[10px] font-mono uppercase text-gray-400 font-bold block mb-1">
                    Demonstrated In:
                  </span>
                  <ul className="space-y-1">
                    {UNIVERSE_PROJECTS.filter((p) => p.capabilities.includes(g.name))
                      .slice(0, 3)
                      .map((p) => (
                        <li key={p.id} className="text-xs text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-gold shrink-0" />
                          <Link href={p.href} className="truncate hover:text-[#00E5FF]">
                            {p.title}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
