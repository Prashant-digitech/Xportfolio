"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { 
  MoveHorizontal, Eye, Compass, RotateCcw, 
  Sparkles, CheckCircle2, Sliders, Layers, ArrowLeftRight
} from "lucide-react";

interface ComparisonScenario {
  id: string;
  title: string;
  tagline: string;
  category: string;
  beforeLabel: string;
  beforeSub: string;
  beforeImg: string;
  afterLabel: string;
  afterSub: string;
  afterImg: string;
  notes: string;
}

const SCENARIOS: ComparisonScenario[] = [
  {
    id: "deepastro",
    title: "DeepAstro AI Life Platform",
    tagline: "Figma Grid Architecture → Cosmic Glassmorphism UI",
    category: "FLAGSHIP PRODUCT",
    beforeLabel: "ORIGINAL WIREFRAME & GRID",
    beforeSub: "Structural low-fidelity layout, mathematical zodiac division, and telemetry skeleton",
    beforeImg: "/images/figma-lab/wireframe-deepastro.png",
    afterLabel: "PRODUCTION COSMIC UI",
    afterSub: "Cosmic glassmorphism design system, planetary ephemeris, and dark-mode telemetry",
    afterImg: "/images/ux/deepastro/DeepAstro-page-01.png",
    notes: "Demonstrates progression from foundational 12-column grid and modular cards to the finished 91.4 SUS benchmark interface."
  },
  {
    id: "tradex",
    title: "TradeX Pro Financial Terminal",
    tagline: "Low-Fi Desktop Spec → Live Quantitative Workspace",
    category: "FINTECH TERMINAL",
    beforeLabel: "WIREFRAME SCHEMATIC",
    beforeSub: "Modular workspace wireframe, candlestick slot allocation, and order depth layout",
    beforeImg: "/case-studies/tradex/assets/tradex-desktop-wireframe.png",
    afterLabel: "10-SCREEN PRODUCTION TERMINAL",
    afterSub: "Live order book depth, modular smart-tiles, and sub-second execution ergonomics",
    afterImg: "/images/ux/tradex/case-study-preview.png",
    notes: "Transforms complex algorithmic order routing and latency-critical controls into an intuitive high-density terminal."
  },
  {
    id: "presentx",
    title: "PresentX AI Slide System",
    tagline: "Component Lo-Fi Blueprint → Generative Slide Canvas",
    category: "GENERATIVE AI UX",
    beforeLabel: "LO-FI CANVAS SPECIFICATION",
    beforeSub: "Automated token grid, dynamic layout telemetry boxes, and slide template wireframe",
    beforeImg: "/case-studies/presentx/presenterx_lofi_wireframe.png",
    afterLabel: "PRODUCTION AI SLIDE OS",
    afterSub: "Branded executive deck builder, token typography consistency, and dynamic preview canvas",
    afterImg: "/images/ux/projects/presentX.png",
    notes: "Reduces deck generation friction by 70% while enforcing 100% token consistency across typography and palettes."
  }
];

export default function BeforeAfter() {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState<number>(0);
  const [position, setPosition] = useState<number>(50); // percentage 0-100
  const [containerWidth, setContainerWidth] = useState<number>(850);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef<boolean>(false);

  const scenario = SCENARIOS[activeScenarioIdx];

  const updateWidth = useCallback(() => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.clientWidth);
    }
  }, []);

  useEffect(() => {
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [updateWidth]);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(percentage);
  }, []);

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      handleMove(e.clientX);
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging.current) return;
      if (e.touches[0]) handleMove(e.touches[0].clientX);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchend", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [handleMove]);

  // Keyboard accessibility controls (Phase 7 Specification)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((prev) => Math.max(0, prev - (e.shiftKey ? 10 : 2)));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((prev) => Math.min(100, prev + (e.shiftKey ? 10 : 2)));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    } else if (e.key.toLowerCase() === "r" || e.key === "Escape") {
      e.preventDefault();
      setPosition(50);
    }
  };

  const handleReset = () => {
    setPosition(50);
  };

  return (
    <section id="before-after" className="relative py-24 sm:py-32 bg-[#FAFAF7] dark:bg-[#07090E] text-[#111318] dark:text-white transition-colors duration-300 overflow-hidden">
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-[#00E5FF]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-[#003882] dark:text-[#00E5FF] px-3.5 py-1 rounded-full bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/20 dark:border-[#00E5FF]/20">
            INTERFACE EVOLUTION &amp; ITERATION
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mt-4 text-[#111318] dark:text-white uppercase">
            BEFORE <span className="text-gradient-gold">&amp; AFTER</span>
          </h2>
          <div className="w-16 h-[2px] bg-gold mt-4 shadow-[0_0_12px_#D4AF37]" />
          <p className="text-[#4B5563] dark:text-slate-300 mt-4 max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed">
            Drag the interactive divider or use arrow keys to inspect the leap from initial structural wireframes to final production interfaces.
          </p>

          {/* Scenario Selector Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                onClick={() => {
                  setActiveScenarioIdx(idx);
                  setPosition(50);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeScenarioIdx === idx
                    ? "bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-[#06070A] font-extrabold shadow-md scale-105"
                    : "bg-white dark:bg-[#131824] border border-gray-200 dark:border-[#2A3441] text-gray-600 dark:text-gray-300 hover:border-gold hover:text-gold"
                }`}
              >
                {sc.title}
              </button>
            ))}
          </div>
        </div>

        {/* Main Comparison Area */}
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          
          {/* Active Scenario Title & Description Banner */}
          <div className="w-full mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 px-2 text-xs">
            <div>
              <span className="font-mono text-[10px] text-gold uppercase font-bold tracking-wider block">
                {scenario.category} • {scenario.tagline}
              </span>
              <p className="text-gray-500 dark:text-gray-400 text-[11px] mt-0.5">
                {scenario.notes}
              </p>
            </div>
            
            {/* Reset Button & Slider Position Badge */}
            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
              <span className="font-mono text-[11px] text-gray-400">
                Split: <strong className="text-gold">{Math.round(position)}%</strong>
              </span>
              <button
                onClick={handleReset}
                className="px-2.5 py-1 rounded-lg border border-gray-200 dark:border-white/10 hover:border-gold text-[10px] font-mono uppercase text-gray-600 dark:text-gray-300 hover:text-gold flex items-center gap-1 bg-white dark:bg-[#131824] transition-colors"
                title="Reset comparison slider to 50%"
                aria-label="Reset slider to center"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset 50%</span>
              </button>
            </div>
          </div>

          {/* Interactive Comparison Slider Container */}
          <div
            ref={containerRef}
            tabIndex={0}
            role="slider"
            aria-label={`Comparison slider for ${scenario.title}: ${Math.round(position)}%`}
            aria-valuenow={Math.round(position)}
            aria-valuemin={0}
            aria-valuemax={100}
            onKeyDown={handleKeyDown}
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-2xl bg-[#090D14] select-none cursor-ew-resize touch-none focus:ring-2 focus:ring-gold outline-none"
          >
            {/* ── UNDER LAYER: AFTER (High-Fidelity Production UI) ── */}
            <div className="absolute inset-0 w-full h-full bg-[#05070D]">
              <Image
                src={scenario.afterImg}
                alt={`${scenario.title} - Final High-Fidelity Design`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain sm:object-cover"
              />
              
              {/* After Label Badge (Top-Right) */}
              <div className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-xl bg-black/80 backdrop-blur-md border border-[#00E5FF]/40 text-[#00E5FF] text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg">
                <Eye className="w-3.5 h-3.5 text-[#00E5FF]" />
                <span>{scenario.afterLabel}</span>
              </div>

              {/* After Description (Bottom-Right, hidden on extra small screens) */}
              <div className="absolute bottom-4 right-4 z-10 max-w-xs px-3 py-1.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[10px] text-gray-300 text-right hidden sm:block">
                {scenario.afterSub}
              </div>
            </div>

            {/* ── OVER LAYER: BEFORE (Wireframe / Original) ── */}
            <div
              className="absolute inset-0 h-full overflow-hidden bg-[#0A0D14] border-r-2 border-gold shadow-[0_0_20px_rgba(212,175,55,0.4)]"
              style={{ width: `${position}%` }}
            >
              {/* Inner wrapper matching exact measured parent width to avoid image squishing */}
              <div
                className="absolute inset-0 h-full pointer-events-none"
                style={{ width: `${containerWidth}px` }}
              >
                <Image
                  src={scenario.beforeImg}
                  alt={`${scenario.title} - Initial Wireframe Specification`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-contain sm:object-cover"
                />

                {/* Before Label Badge (Top-Left) */}
                <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-xl bg-black/80 backdrop-blur-md border border-gold/40 text-gold text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg">
                  <Compass className="w-3.5 h-3.5 text-gold" />
                  <span>{scenario.beforeLabel}</span>
                </div>

                {/* Before Description (Bottom-Left) */}
                <div className="absolute bottom-4 left-4 z-10 max-w-xs px-3 py-1.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[10px] text-gray-300 hidden sm:block">
                  {scenario.beforeSub}
                </div>
              </div>
            </div>

            {/* ── DRAGGABLE CENTER HANDLE ── */}
            <div
              className="absolute top-0 bottom-0 z-30 -translate-x-1/2 pointer-events-none flex flex-col items-center justify-center"
              style={{ left: `${position}%` }}
            >
              {/* Vertical line glow */}
              <div className="w-[2px] h-full bg-gold shadow-[0_0_12px_#D4AF37]" />

              {/* Center Handle Knob */}
              <div className="absolute top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/90 border-2 border-gold shadow-[0_0_20px_rgba(212,175,55,0.6)] flex items-center justify-center text-gold cursor-ew-resize pointer-events-auto hover:scale-110 active:scale-95 transition-transform">
                <ArrowLeftRight className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
              </div>
            </div>

          </div>

          {/* Keyboard Navigation Tip */}
          <div className="mt-3 text-center text-[10px] font-mono text-gray-400">
            Keyboard navigation: <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/10 border border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-300">←</kbd> / <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/10 border border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-300">→</kbd> to slide • <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/10 border border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-300">Shift</kbd> for 10% steps • <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/10 border border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-300">Home</kbd> / <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/10 border border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-300">End</kbd> • <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/10 border border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-300">R</kbd> to reset
          </div>

        </div>

      </div>
    </section>
  );
}
