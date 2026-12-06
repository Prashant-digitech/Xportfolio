"use client";

import { useState, useRef } from "react";
import {
  Sparkles,
  Type,
  Palette,
  Grid,
  Zap,
  MousePointerClick,
  Layers,
  RotateCcw,
  Download,
  CheckCircle2,
} from "lucide-react";

type LabTabId =
  | "typography"
  | "harmony"
  | "layout"
  | "motion"
  | "micro"
  | "hierarchy";

const HARMONY_PRESETS = [
  { id: "obsidian-cyan", name: "Obsidian & Cyan", bg: "#06070A", surface: "#111827", accent: "#00E5FF", text: "#F8FAFC", ratio: "16.4:1 AAA" },
  { id: "editorial-gold", name: "Cinema Slate & Gold", bg: "#0B0E14", surface: "#1A1F2B", accent: "#D4AF37", text: "#F8FAFC", ratio: "13.2:1 AAA" },
  { id: "nordic-light", name: "Precision Editorial", bg: "#F4F6FB", surface: "#FFFFFF", accent: "#003882", text: "#111318", ratio: "14.8:1 AAA" },
  { id: "veronixx-emerald", name: "Retail POS Emerald", bg: "#081210", surface: "#0E221D", accent: "#10B981", text: "#ECFDF5", ratio: "12.9:1 AAA" },
];

const CURVE_PRESETS = [
  { id: "quint", name: "Ease Out Quint", bezier: "cubic-bezier(0.22, 1, 0.36, 1)", duration: 550, note: "Editorial deceleration without overshoot" },
  { id: "spring", name: "Tactile Detent", bezier: "cubic-bezier(0.34, 1.56, 0.64, 1)", duration: 380, note: "Crisp microinteraction spring impulse" },
  { id: "cinema", name: "Cinema Slow Sweep", bezier: "cubic-bezier(0.16, 1, 0.3, 1)", duration: 900, note: "Ambient atmospheric camera glide" },
];

export default function CreativePlayground() {
  const [activeTab, setActiveTab] = useState<LabTabId>("typography");

  // Typography state
  const [typeScale, setTypeScale] = useState<number>(42);
  const [letterSpacing, setLetterSpacing] = useState<number>(-2);
  const [lineHeight, setLineHeight] = useState<number>(115);

  // Harmony state
  const [harmonyIdx, setHarmonyIdx] = useState<number>(0);

  // Layout state
  const [gridMode, setGridMode] = useState<"thirds" | "swiss" | "golden">("thirds");

  // Motion state
  const [curveIdx, setCurveIdx] = useState<number>(0);
  const [motionTriggerCount, setMotionTriggerCount] = useState<number>(0);

  // Microinteraction state
  const [detentScale, setDetentScale] = useState<number>(96);
  const [tactileActive, setTactileActive] = useState<boolean>(false);

  // Visual Hierarchy Challenge state
  const [titleScale, setTitleScale] = useState<number>(28);
  const [ctaContrast, setCtaContrast] = useState<number>(100);
  const [cardGap, setCardGap] = useState<number>(16);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const harmony = HARMONY_PRESETS[harmonyIdx];
  const curve = CURVE_PRESETS[curveIdx];

  const resetStudio = () => {
    setTypeScale(42);
    setLetterSpacing(-2);
    setLineHeight(115);
    setHarmonyIdx(0);
    setGridMode("thirds");
    setCurveIdx(0);
    setDetentScale(96);
    setTitleScale(28);
    setCtaContrast(100);
    setCardGap(16);
  };

  const handleExportSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = 960;
    canvas.height = 540;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = harmony.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = harmony.accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

    ctx.fillStyle = harmony.accent;
    ctx.font = "bold 18px monospace";
    ctx.fillText(`XPORTFOLIO 4.0 // CREATIVE PLAYGROUND (${activeTab.toUpperCase()})`, 52, 72);

    ctx.fillStyle = harmony.text;
    ctx.font = `900 ${Math.min(54, Math.max(24, typeScale))}px sans-serif`;
    ctx.fillText("Precision Craft × Systems Thinking", 52, 165);

    ctx.fillStyle = harmony.text;
    ctx.globalAlpha = 0.78;
    ctx.font = "20px sans-serif";
    ctx.fillText(`Palette: ${harmony.name} · Curve: ${curve.name} · Grid: ${gridMode}`, 52, 225);
    ctx.fillText(`Type Spec: ${typeScale}px · Tracking: ${letterSpacing * 0.01}em · Line: ${lineHeight}%`, 52, 260);
    ctx.globalAlpha = 1;

    const swatches = [harmony.bg, harmony.surface, harmony.accent, harmony.text];
    swatches.forEach((hex, idx) => {
      ctx.fillStyle = hex;
      ctx.fillRect(52 + idx * 110, 340, 88, 88);
      ctx.strokeStyle = "#FFFFFF44";
      ctx.strokeRect(52 + idx * 110, 340, 88, 88);
      ctx.fillStyle = "#94A3B8";
      ctx.font = "12px monospace";
      ctx.fillText(hex, 52 + idx * 110, 452);
    });

    const link = document.createElement("a");
    link.download = `xportfolio-playground-${activeTab}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const hierarchyScore =
    (titleScale >= 26 ? 1 : 0) + (ctaContrast >= 85 ? 1 : 0) + (cardGap >= 14 ? 1 : 0);

  const tabs: { id: LabTabId; label: string; icon: typeof Type }[] = [
    { id: "typography", label: "Typography", icon: Type },
    { id: "harmony", label: "Color Harmony", icon: Palette },
    { id: "layout", label: "Composition Grid", icon: Grid },
    { id: "motion", label: "Motion Curves", icon: Zap },
    { id: "micro", label: "Microinteractions", icon: MousePointerClick },
    { id: "hierarchy", label: "Hierarchy Challenge", icon: Layers },
  ];

  return (
    <section
      id="playground"
      aria-label="Interactive Creative Playground Studio"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

      <div className="rounded-3xl bg-white dark:bg-[#111827]/95 border border-gray-200 dark:border-[#2A3441] p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-200 dark:border-[#2A3441] pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Creative Playground // 6 Design Systems Labs</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#111318] dark:text-white tracking-tight mt-1">
              Interactive Craft Sandbox
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-[#94A3B8] mt-1">
              Inspect typography physics, WCAG color harmonies, composition grids, easing curves, tactile microinteractions, and visual hierarchy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportSnapshot}
              className="px-3.5 py-2 rounded-xl bg-[#00E5FF] hover:bg-[#00CCE5] text-black text-xs font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export Spec PNG</span>
            </button>
            <button
              type="button"
              onClick={resetStudio}
              className="px-3 py-2 rounded-xl border border-gray-200 dark:border-[#2A3441] bg-gray-100 dark:bg-[#1A1F2B] text-xs font-mono font-bold uppercase flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* 6 Lab Tabs */}
        <div role="tablist" aria-label="Creative playground labs" className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold uppercase flex items-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? "bg-[#00E5FF] text-black shadow-md"
                    : "bg-gray-100 dark:bg-[#1A1F2B] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF]/50"
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Controls (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl bg-gray-50 dark:bg-[#1A1F2B]/80 border border-gray-200 dark:border-[#2A3441] p-5 space-y-4">
            {activeTab === "typography" && (
              <>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <label htmlFor="pg-scale">Display Scale</label>
                    <span className="text-[#003882] dark:text-[#00E5FF] font-bold">{typeScale}px</span>
                  </div>
                  <input id="pg-scale" type="range" min={22} max={56} value={typeScale} onChange={(e) => setTypeScale(Number(e.target.value))} className="w-full accent-[#00E5FF]" />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <label htmlFor="pg-track">Tracking</label>
                    <span className="text-[#003882] dark:text-[#00E5FF] font-bold">{(letterSpacing * 0.01).toFixed(2)}em</span>
                  </div>
                  <input id="pg-track" type="range" min={-5} max={12} value={letterSpacing} onChange={(e) => setLetterSpacing(Number(e.target.value))} className="w-full accent-[#00E5FF]" />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <label htmlFor="pg-lh">Line Height</label>
                    <span className="text-[#003882] dark:text-[#00E5FF] font-bold">{(lineHeight / 100).toFixed(2)}</span>
                  </div>
                  <input id="pg-lh" type="range" min={95} max={165} value={lineHeight} onChange={(e) => setLineHeight(Number(e.target.value))} className="w-full accent-[#00E5FF]" />
                </div>
              </>
            )}

            {activeTab === "harmony" && (
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-gray-500 block">Select Accessible Palette</span>
                {HARMONY_PRESETS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setHarmonyIdx(idx)}
                    aria-pressed={harmonyIdx === idx}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between cursor-pointer ${
                      harmonyIdx === idx ? "border-[#00E5FF] bg-[#00E5FF]/10" : "border-gray-200 dark:border-[#2A3441]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded-full border border-white/25" style={{ backgroundColor: p.accent }} />
                      <span className="text-xs font-bold text-[#111318] dark:text-white">{p.name}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#003882] dark:text-[#00E5FF]">{p.ratio}</span>
                  </button>
                ))}
              </div>
            )}

            {activeTab === "layout" && (
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-gray-500 block">Composition Structure</span>
                {(["thirds", "swiss", "golden"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGridMode(g)}
                    aria-pressed={gridMode === g}
                    className={`w-full p-3 rounded-xl border text-left text-xs font-bold uppercase cursor-pointer ${
                      gridMode === g ? "border-[#00E5FF] bg-[#00E5FF]/10 text-[#003882] dark:text-[#00E5FF]" : "border-gray-200 dark:border-[#2A3441]"
                    }`}
                  >
                    {g === "thirds" ? "Rule of Thirds (Editorial)" : g === "swiss" ? "12-Column Swiss Precision Grid" : "1.618 Golden Proportion"}
                  </button>
                ))}
              </div>
            )}

            {activeTab === "motion" && (
              <div className="space-y-3">
                {CURVE_PRESETS.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setCurveIdx(idx);
                      setMotionTriggerCount((n) => n + 1);
                    }}
                    aria-pressed={curveIdx === idx}
                    className={`w-full p-3 rounded-xl border text-left cursor-pointer ${
                      curveIdx === idx ? "border-[#00E5FF] bg-[#00E5FF]/10" : "border-gray-200 dark:border-[#2A3441]"
                    }`}
                  >
                    <div className="text-xs font-bold text-[#111318] dark:text-white">{c.name}</div>
                    <div className="text-[10px] font-mono text-gray-500 mt-0.5">{c.bezier}</div>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setMotionTriggerCount((n) => n + 1)}
                  className="w-full py-2 rounded-xl bg-[#00E5FF] text-black text-xs font-black uppercase cursor-pointer"
                >
                  Trigger Curve Preview
                </button>
              </div>
            )}

            {activeTab === "micro" && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <label htmlFor="pg-detent">Press Detent Scale</label>
                    <span className="text-[#003882] dark:text-[#00E5FF] font-bold">{detentScale}%</span>
                  </div>
                  <input id="pg-detent" type="range" min={88} max={100} value={detentScale} onChange={(e) => setDetentScale(Number(e.target.value))} className="w-full accent-[#00E5FF]" />
                </div>
                <p className="text-xs text-[#4B5563] dark:text-[#94A3B8]">
                  Toggle or press the tactile control on the right stage to evaluate immediate feedback clarity.
                </p>
              </div>
            )}

            {activeTab === "hierarchy" && (
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <label htmlFor="pg-h-title">Headline Scale</label>
                    <span>{titleScale}px</span>
                  </div>
                  <input id="pg-h-title" type="range" min={14} max={36} value={titleScale} onChange={(e) => setTitleScale(Number(e.target.value))} className="w-full accent-[#00E5FF]" />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <label htmlFor="pg-h-cta">Primary CTA Contrast</label>
                    <span>{ctaContrast}%</span>
                  </div>
                  <input id="pg-h-cta" type="range" min={25} max={100} value={ctaContrast} onChange={(e) => setCtaContrast(Number(e.target.value))} className="w-full accent-[#00E5FF]" />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <label htmlFor="pg-h-gap">Breathing Whitespace</label>
                    <span>{cardGap}px</span>
                  </div>
                  <input id="pg-h-gap" type="range" min={4} max={28} value={cardGap} onChange={(e) => setCardGap(Number(e.target.value))} className="w-full accent-[#00E5FF]" />
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-[#0B0E14] border border-gray-200 dark:border-[#2A3441] flex items-center justify-between text-xs font-mono">
                  <span>Heuristics Passed:</span>
                  <span className="font-bold text-[#003882] dark:text-[#00E5FF]">{hierarchyScore} / 3</span>
                </div>
              </div>
            )}
          </div>

          {/* Live Render Preview (7 cols) */}
          <div
            className="lg:col-span-7 rounded-2xl border border-[#2A3441] p-6 sm:p-8 flex flex-col justify-between min-h-[300px] relative overflow-hidden transition-colors"
            style={{ backgroundColor: harmony.bg, color: harmony.text }}
          >
            {activeTab === "typography" && (
              <div className="my-auto space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-widest" style={{ color: harmony.accent }}>
                  Live Type Specimen
                </span>
                <div
                  className="font-black"
                  style={{
                    fontSize: `${typeScale}px`,
                    letterSpacing: `${letterSpacing * 0.01}em`,
                    lineHeight: lineHeight / 100,
                  }}
                >
                  Crafting Intentional Interfaces.
                </div>
                <p className="text-xs opacity-75">
                  Scale {typeScale}px · Tracking {(letterSpacing * 0.01).toFixed(2)}em · Line Height {(lineHeight / 100).toFixed(2)}
                </p>
              </div>
            )}

            {activeTab === "harmony" && (
              <div className="my-auto space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-widest" style={{ color: harmony.accent }}>
                    {harmony.name}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono border" style={{ borderColor: harmony.accent, color: harmony.accent }}>
                    {harmony.ratio}
                  </span>
                </div>
                <div className="p-5 rounded-2xl border border-white/10 space-y-2" style={{ backgroundColor: harmony.surface }}>
                  <div className="text-lg font-black">Surface Elevation + Accent Contrast</div>
                  <p className="text-xs opacity-80">Validated legibility across darkroom slate and high-contrast editorial paper.</p>
                </div>
              </div>
            )}

            {activeTab === "layout" && (
              <div className="relative flex-1 min-h-[240px] rounded-xl border border-white/15 overflow-hidden p-4 flex items-end">
                {gridMode === "thirds" && (
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-y-0 left-1/3 w-px bg-[#00E5FF]/50" />
                    <div className="absolute inset-y-0 left-2/3 w-px bg-[#00E5FF]/50" />
                    <div className="absolute inset-x-0 top-1/3 h-px bg-[#00E5FF]/50" />
                    <div className="absolute inset-x-0 top-2/3 h-px bg-[#00E5FF]/50" />
                  </div>
                )}
                {gridMode === "swiss" && (
                  <div aria-hidden="true" className="absolute inset-0 grid grid-cols-12 gap-2 px-3 pointer-events-none">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div key={i} className="bg-[#00E5FF]/10 border-x border-[#00E5FF]/20 h-full" />
                    ))}
                  </div>
                )}
                {gridMode === "golden" && (
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-y-0 left-[61.8%] w-px bg-[#D4AF37]/70" />
                    <div className="absolute inset-x-0 top-[61.8%] h-px bg-[#D4AF37]/70" />
                  </div>
                )}
                <div className="relative z-10 px-3 py-1.5 rounded-lg bg-black/75 border border-white/15 text-xs font-mono">
                  Active Overlay: {gridMode.toUpperCase()}
                </div>
              </div>
            )}

            {activeTab === "motion" && (
              <div className="my-auto space-y-5">
                <div className="text-xs font-mono text-gray-300">
                  {curve.name} — {curve.note}
                </div>
                <div className="h-16 rounded-2xl bg-white/5 border border-white/10 p-2 flex items-center relative overflow-hidden">
                  <div
                    key={motionTriggerCount}
                    className="w-12 h-12 rounded-xl bg-[#00E5FF] shadow-lg"
                    style={{
                      transform: motionTriggerCount % 2 === 1 ? "translateX(220px)" : "translateX(0px)",
                      transition: `transform ${curve.duration}ms ${curve.bezier}`,
                    }}
                  />
                </div>
              </div>
            )}

            {activeTab === "micro" && (
              <div className="my-auto flex flex-col items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setTactileActive((v) => !v)}
                  style={{ transform: tactileActive ? `scale(${detentScale / 100})` : "scale(1)" }}
                  className="px-6 py-3.5 rounded-2xl bg-[#00E5FF] text-black font-black text-sm uppercase tracking-wider shadow-xl transition-transform duration-150 cursor-pointer flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{tactileActive ? "Detent Engaged (Confirmed)" : "Press Tactile Control"}</span>
                </button>
                <span className="text-[11px] font-mono opacity-75">
                  Press Scale: {detentScale}% · Immediate State Reflection
                </span>
              </div>
            )}

            {activeTab === "hierarchy" && (
              <div
                className="my-auto rounded-2xl border border-white/15 p-5"
                style={{ backgroundColor: harmony.surface, display: "flex", flexDirection: "column", gap: `${cardGap}px` }}
              >
                <div style={{ fontSize: `${titleScale}px` }} className="font-black leading-tight">
                  Modular Design System Architecture
                </div>
                <p className="text-xs opacity-80">
                  Distinct headline dominance, generous whitespace, and clear CTA contrast guide scanning effortlessly.
                </p>
                <button
                  type="button"
                  style={{ opacity: ctaContrast / 100, backgroundColor: harmony.accent }}
                  className="self-start px-4 py-2 rounded-xl text-black text-xs font-black uppercase tracking-wider cursor-pointer"
                >
                  Inspect Artifact
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
