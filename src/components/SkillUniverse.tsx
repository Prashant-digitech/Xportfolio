"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Network, ListFilter, CheckCircle2, 
  ExternalLink, ArrowRight, Layers, Sliders, Laptop, Compass, Cpu
} from "lucide-react";
import { ProfileData } from "@/app/page";
import { useTheme } from "next-themes";

export interface SkillGroup {
  id: string;
  name: string;
  category: "product" | "visual" | "tech" | "mentorship";
  categoryLabel: string;
  proficiency: string;
  proficiencyScore: number;
  description: string;
  tools: string[];
  projects: { title: string; link?: string }[];
  accentColor: string;
  // Node canvas coordinates (normalized to 500x500 virtual canvas)
  x: number;
  y: number;
  r: number;
}

// 8 Verified Skill Groups (Phase 5 Canonical Specification)
const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "uiux",
    name: "UI/UX Design",
    category: "product",
    categoryLabel: "Product & Research",
    proficiency: "98%",
    proficiencyScore: 98,
    description: "User research, interaction flows, high-fidelity interactive prototypes, Nielsen Norman heuristics, and WCAG 2.1 AA accessibility standards.",
    tools: ["Figma", "FigJam", "User Testing", "WCAG 2.1 AA", "Miro"],
    projects: [
      { title: "DeepAstro AI Life Platform (SUS 91.4)", link: "#work" },
      { title: "TradeX Pro Financial Terminal", link: "#work" },
      { title: "FutureMind Career Elevation OS", link: "#work" }
    ],
    accentColor: "#00F0FF",
    x: 150,
    y: 130,
    r: 32
  },
  {
    id: "product",
    name: "Product Design",
    category: "product",
    categoryLabel: "Systems & Architecture",
    proficiency: "96%",
    proficiencyScore: 96,
    description: "Design systems architecture, multi-platform token pipelines, information architecture, complex SaaS dashboards, and zero-drift engineer handshakes.",
    tools: ["Design Tokens", "Auto-Layout Strictness", "Figma Tokens", "Information Architecture"],
    projects: [
      { title: "Veronixx Retail POS Platform (<450ms)", link: "#work" },
      { title: "PresentX AI Slide System", link: "#work" },
      { title: "CosmosX Orbit Mission Control", link: "#work" }
    ],
    accentColor: "#00F5A0",
    x: 350,
    y: 110,
    r: 30
  },
  {
    id: "graphic",
    name: "Graphic Design",
    category: "visual",
    categoryLabel: "Visual Arts & Composition",
    proficiency: "98%",
    proficiencyScore: 98,
    description: "High-impact theatrical movie posters, photorealistic digital matte painting, complex composites, lighting balance, and editorial publication design.",
    tools: ["Adobe Photoshop", "Camera RAW", "Lightroom", "Wacom Intuos", "Matte Painting"],
    projects: [
      { title: "68-Deliverable Production Archive", link: "/photoshop" },
      { title: "Theatrical Movie Posters & Keyart", link: "#movie-posters" },
      { title: "Editorial Magazine Covers", link: "/photoshop?cat=editorial" }
    ],
    accentColor: "#D4AF37",
    x: 90,
    y: 270,
    r: 30
  },
  {
    id: "brand",
    name: "Brand Identity",
    category: "visual",
    categoryLabel: "Corporate & Identity",
    proficiency: "94%",
    proficiencyScore: 94,
    description: "Corporate visual identities, vector typography, brand style guides, packaging mockups, CMYK print design, and high-impact commercial collateral.",
    tools: ["Adobe Illustrator", "Vector Architecture", "Brand Guidelines", "Packaging Design"],
    projects: [
      { title: "PRASOLAR Brand Identity System", link: "#brand-identity" },
      { title: "Commercial Marketing Collateral Pack", link: "#brand-identity" },
      { title: "Luxury Event Stationery Suite", link: "#brand-identity" }
    ],
    accentColor: "#FF6B00",
    x: 230,
    y: 250,
    r: 28
  },
  {
    id: "motion",
    name: "Motion Graphics",
    category: "visual",
    categoryLabel: "Kinetic & 3D Motion",
    proficiency: "94%",
    proficiencyScore: 94,
    description: "Kinetic typography, 3D camera tracking, vector icon animations, alpha glitch transitions, and cinema-grade brand showreels.",
    tools: ["After Effects", "Cinema 4D", "3D Space Tracking", "Lottie", "Dynamic Typography"],
    projects: [
      { title: "Motion Graphics & Brand Showreel (4K)", link: "#work" },
      { title: "Witch Theatrical Motion Teaser", link: "#work" },
      { title: "Brand Identity Kinetic Reveals", link: "#work" }
    ],
    accentColor: "#9D4EDD",
    x: 410,
    y: 240,
    r: 28
  },
  {
    id: "video",
    name: "Video Editing",
    category: "visual",
    categoryLabel: "Cinematic Film & Audio",
    proficiency: "96%",
    proficiencyScore: 96,
    description: "4K commercial film editing, 140 BPM speed ramping, multi-track audio sound design, and Rec.709 cinema color grading.",
    tools: ["Premiere Pro", "DaVinci Resolve", "Soundly", "Rec.709 Color Science"],
    projects: [
      { title: "Portfolio 4K Master Showreel", link: "#work" },
      { title: "Veronixx Retail Launch Commercial", link: "#work" },
      { title: "Travel Cinema Film (4K)", link: "#work" }
    ],
    accentColor: "#EC4899",
    x: 370,
    y: 380,
    r: 30
  },
  {
    id: "ai",
    name: "AI & Creative Technology",
    category: "tech",
    categoryLabel: "Generative AI & Code",
    proficiency: "92%",
    proficiencyScore: 92,
    description: "Prompt engineering architectures, generative diffusion pipelines, multi-agent workflows, React/Next.js frontend integration, and telemetry HUDs.",
    tools: ["Gemini API", "React", "Next.js", "TypeScript", "Tailwind CSS", "LLM Prompting"],
    projects: [
      { title: "DeepAstro Vedic AI Life Intelligence", link: "#work" },
      { title: "FutureMind AI Career Navigation OS", link: "#work" },
      { title: "DesignOS Knowledge Operating System", link: "#work" }
    ],
    accentColor: "#38BDF8",
    x: 200,
    y: 410,
    r: 32
  },
  {
    id: "mentorship",
    name: "Teaching & Mentorship",
    category: "mentorship",
    categoryLabel: "Pedagogy & Leadership",
    proficiency: "98%",
    proficiencyScore: 98,
    description: "Trained 500+ design students across Ducat Vikaspuri and Arena Animation cohorts in UI/UX heuristics, Figma tokens, Adobe Creative Cloud, and portfolio critique.",
    tools: ["Ducat Curriculum", "Arena Animation Labs", "500+ Alumni", "Design Critiques"],
    projects: [
      { title: "500+ Design Students Trained (Ducat)", link: "#about" },
      { title: "UI/UX & Web Design Cohort Mentorship", link: "#about" },
      { title: "Masterclass Design Reviews & Portfolios", link: "#about" }
    ],
    accentColor: "#10B981",
    x: 250,
    y: 160,
    r: 32
  }
];

// Constellation edges linking interrelated skill groups
const CONSTELLATION_EDGES = [
  [0, 1], // UI/UX <-> Product Design
  [0, 6], // UI/UX <-> AI & Creative Tech
  [0, 7], // UI/UX <-> Mentorship
  [1, 6], // Product Design <-> AI & Creative Tech
  [2, 3], // Graphic Design <-> Brand Identity
  [2, 4], // Graphic Design <-> Motion Graphics
  [3, 4], // Brand Identity <-> Motion Graphics
  [4, 5], // Motion Graphics <-> Video Editing
  [5, 6], // Video Editing <-> AI & Creative Tech
  [0, 2], // UI/UX <-> Graphic Design
  [1, 7], // Product Design <-> Mentorship
  [2, 7], // Graphic Design <-> Mentorship
  [6, 7], // AI & Creative Tech <-> Mentorship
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

        // Tiny percentage badge below node
        if (isSelected || isHovered) {
          ctx.fillStyle = n.accentColor;
          ctx.font = "bold 8px monospace";
          ctx.fillText(n.proficiency, n.x, n.y + n.r + 9);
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
            An interconnected topology of 8 core disciplines mapping product design, visual artistry, systems architecture, generative AI, and professional pedagogy.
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

                  {/* Proficiency Meter */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-baseline justify-between text-xs font-mono font-bold">
                      <span className="text-gray-500 uppercase tracking-wider">Proficiency Level</span>
                      <span className="text-lg font-black" style={{ color: activeGroup.accentColor }}>
                        {activeGroup.proficiency}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-gray-100 dark:bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${activeGroup.proficiencyScore}%` }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: activeGroup.accentColor }}
                      />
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

                  {/* Associated Projects Links */}
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold block mb-2">
                      Verified Case Studies &amp; Artifacts
                    </span>
                    <div className="space-y-2">
                      {activeGroup.projects.map((proj, idx) => (
                        <a
                          key={idx}
                          href={proj.link || "#work"}
                          className="p-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#131926] hover:border-gold text-xs font-semibold text-[#111318] dark:text-gray-200 flex items-center justify-between group transition-all"
                        >
                          <span className="group-hover:text-gold transition-colors">{proj.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-gold group-hover:translate-x-1 transition-all shrink-0" />
                        </a>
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
                aria-label={`Skill group: ${g.name}, proficiency ${g.proficiency}`}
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
                    <span className="text-sm font-black font-mono text-gold">
                      {g.proficiency}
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
                    Related Projects:
                  </span>
                  <ul className="space-y-1">
                    {g.projects.map((p, pIdx) => (
                      <li key={pIdx} className="text-xs text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-gold shrink-0" />
                        <span className="truncate">{p.title}</span>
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
