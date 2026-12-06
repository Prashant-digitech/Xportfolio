"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Activity,
  RotateCcw,
  Sliders,
  Info,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

type DensityOption = "compact" | "balanced" | "airy";
type ValidationOption = "submit-only" | "inline-realtime";
type ContrastOption = "marginal" | "aa" | "aaa";
type LatencyOption = "instant" | "delayed";

export default function ImpactSimulator() {
  const [navComplexity, setNavComplexity] = useState<number>(2); // 1 (flat) .. 5 (deep nested)
  const [flowSteps, setFlowSteps] = useState<number>(3); // 2 .. 7
  const [hierarchyClarity, setHierarchyClarity] = useState<number>(4); // 1 .. 5
  const [density, setDensity] = useState<DensityOption>("balanced");
  const [validation, setValidation] = useState<ValidationOption>("inline-realtime");
  const [contrast, setContrast] = useState<ContrastOption>("aa");
  const [latency, setLatency] = useState<LatencyOption>("instant");

  const resetDefaults = () => {
    setNavComplexity(2);
    setFlowSteps(3);
    setHierarchyClarity(4);
    setDensity("balanced");
    setValidation("inline-realtime");
    setContrast("aa");
    setLatency("instant");
  };

  const applyAntiPatternPreset = () => {
    setNavComplexity(5);
    setFlowSteps(7);
    setHierarchyClarity(2);
    setDensity("compact");
    setValidation("submit-only");
    setContrast("marginal");
    setLatency("delayed");
  };

  const sim = useMemo(() => {
    // Transparent deterministic educational scoring model (0–100 illustrative heuristics)
    let cognitiveLoad = 18 + navComplexity * 11 + (flowSteps - 2) * 5 + (5 - hierarchyClarity) * 7;
    if (density === "compact") cognitiveLoad += 10;
    if (density === "airy") cognitiveLoad -= 6;
    if (latency === "delayed") cognitiveLoad += 8;
    cognitiveLoad = Math.max(8, Math.min(96, cognitiveLoad));

    let taskClarity = 36 + hierarchyClarity * 9 - (navComplexity - 1) * 6;
    if (validation === "inline-realtime") taskClarity += 14;
    if (contrast === "aa") taskClarity += 10;
    if (contrast === "aaa") taskClarity += 16;
    if (contrast === "marginal") taskClarity -= 14;
    if (density === "balanced") taskClarity += 6;
    taskClarity = Math.max(12, Math.min(98, taskClarity));

    const frictionScore =
      (flowSteps - 2) * 12 +
      (validation === "submit-only" ? 18 : 0) +
      (latency === "delayed" ? 16 : 0) +
      (contrast === "marginal" ? 12 : 0);

    const frictionLabel =
      frictionScore <= 24 ? "Low Friction" : frictionScore <= 52 ? "Moderate Friction" : "Elevated Friction Risk";

    const insights: string[] = [];
    if (navComplexity >= 4) {
      insights.push("Hick's Law penalty: high choice depth increases decision latency before action.");
    } else {
      insights.push("Shallow top-level grouping minimizes working-memory overhead (Hick's Law).");
    }
    if (flowSteps >= 5) {
      insights.push("Extended multi-step funnels compound abandonment when progressive disclosure is missing.");
    } else {
      insights.push("Focused 2–3 step flows keep perceived effort low and completion predictable.");
    }
    if (validation === "inline-realtime") {
      insights.push("Inline validation prevents form-submit surprise and reduces error recovery effort.");
    } else {
      insights.push("Post-submit error batching forces users to scan upward and re-orient context.");
    }
    if (contrast === "marginal") {
      insights.push("Low contrast reduces scan speed under glare, fatigue, and assistive viewing.");
    } else {
      insights.push("WCAG AA/AAA foreground-to-surface contrast sustains effortless focal scanning.");
    }

    return {
      cognitiveLoad,
      taskClarity,
      frictionScore: Math.min(95, frictionScore),
      frictionLabel,
      insights,
    };
  }, [navComplexity, flowSteps, hierarchyClarity, density, validation, contrast, latency]);

  return (
    <section
      id="impact-simulator"
      aria-label="Interactive UX Heuristic and Impact Simulator"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="rounded-3xl bg-white dark:bg-[#111827]/95 border border-gray-200 dark:border-[#2A3441] p-6 sm:p-8 shadow-xl space-y-6">
        {/* Header & Model Notice */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-200 dark:border-[#2A3441] pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
              <Activity className="w-4 h-4" aria-hidden="true" />
              <span>Interactive UX Simulator // Heuristic Model</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#111318] dark:text-white tracking-tight mt-1">
              UX Trade-Off &amp; Friction Lab
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-[#94A3B8] mt-1 max-w-2xl">
              Adjust navigation depth, flow length, layout density, validation timing, and contrast to observe how product design decisions shift cognitive load and task clarity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={applyAntiPatternPreset}
              className="px-3 py-2 rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-mono font-bold uppercase hover:bg-amber-500/20 transition-colors cursor-pointer"
            >
              Test High-Friction Flow
            </button>
            <button
              type="button"
              onClick={resetDefaults}
              className="px-3 py-2 rounded-xl border border-gray-200 dark:border-[#2A3441] bg-gray-100 dark:bg-[#1A1F2B] text-[#111318] dark:text-gray-200 text-xs font-mono font-bold uppercase flex items-center gap-1.5 hover:border-[#00E5FF] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Optimal</span>
            </button>
          </div>
        </div>

        {/* Truthfulness Disclaimer Banner */}
        <div className="p-3.5 rounded-2xl bg-[#00E5FF]/5 border border-[#00E5FF]/25 flex items-start gap-2.5 text-xs text-[#374151] dark:text-[#CBD5E1]">
          <Info className="w-4 h-4 text-[#003882] dark:text-[#00E5FF] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="font-mono uppercase text-[#003882] dark:text-[#00E5FF]">
              Illustrative Educational Model:
            </strong>{" "}
            Indices below are simulated heuristic responses based on Hick&apos;s Law, cognitive load, and WCAG principles — not real client analytics or historical product metrics.
          </p>
        </div>

        {/* Main Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Navigation Depth */}
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#1A1F2B]/80 border border-gray-200 dark:border-[#2A3441] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sim-nav" className="font-bold text-[#111318] dark:text-white flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#00E5FF]" aria-hidden="true" />
                  Navigation Depth
                </label>
                <span className="font-mono font-bold text-[#003882] dark:text-[#00E5FF]">
                  Level {navComplexity}/5
                </span>
              </div>
              <input
                id="sim-nav"
                type="range"
                min={1}
                max={5}
                value={navComplexity}
                onChange={(e) => setNavComplexity(Number(e.target.value))}
                className="w-full accent-[#00E5FF] cursor-pointer"
              />
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                {navComplexity <= 2 ? "Flat IA (4–6 primary hubs)" : navComplexity === 3 ? "Multi-tier dropdown navigation" : "Deeply nested mega-menus"}
              </p>
            </div>

            {/* Flow Steps */}
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#1A1F2B]/80 border border-gray-200 dark:border-[#2A3441] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sim-steps" className="font-bold text-[#111318] dark:text-white">
                  Task / Checkout Steps
                </label>
                <span className="font-mono font-bold text-[#003882] dark:text-[#00E5FF]">
                  {flowSteps} Steps
                </span>
              </div>
              <input
                id="sim-steps"
                type="range"
                min={2}
                max={7}
                value={flowSteps}
                onChange={(e) => setFlowSteps(Number(e.target.value))}
                className="w-full accent-[#00E5FF] cursor-pointer"
              />
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                {flowSteps <= 3 ? "Streamlined fast path" : "Progressive multi-screen sequence"}
              </p>
            </div>

            {/* Hierarchy Clarity */}
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#1A1F2B]/80 border border-gray-200 dark:border-[#2A3441] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sim-hierarchy" className="font-bold text-[#111318] dark:text-white">
                  Visual Hierarchy Contrast
                </label>
                <span className="font-mono font-bold text-[#003882] dark:text-[#00E5FF]">
                  {hierarchyClarity}/5
                </span>
              </div>
              <input
                id="sim-hierarchy"
                type="range"
                min={1}
                max={5}
                value={hierarchyClarity}
                onChange={(e) => setHierarchyClarity(Number(e.target.value))}
                className="w-full accent-[#00E5FF] cursor-pointer"
              />
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                Type scale separation &amp; focal anchor weight
              </p>
            </div>

            {/* Layout Density */}
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#1A1F2B]/80 border border-gray-200 dark:border-[#2A3441] space-y-2">
              <span className="text-xs font-bold text-[#111318] dark:text-white block">
                Surface &amp; Card Density
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {(["compact", "balanced", "airy"] as DensityOption[]).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDensity(opt)}
                    aria-pressed={density === opt}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-mono uppercase font-bold transition-colors cursor-pointer ${
                      density === opt
                        ? "bg-[#00E5FF] text-black"
                        : "bg-white dark:bg-[#0B0E14] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-[#2A3441]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Validation Timing */}
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#1A1F2B]/80 border border-gray-200 dark:border-[#2A3441] space-y-2">
              <span className="text-xs font-bold text-[#111318] dark:text-white block">
                Form Error Validation
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {([
                  { id: "inline-realtime", label: "Inline Early" },
                  { id: "submit-only", label: "Submit Only" },
                ] as const).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setValidation(opt.id)}
                    aria-pressed={validation === opt.id}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-mono uppercase font-bold transition-colors cursor-pointer ${
                      validation === opt.id
                        ? "bg-[#00E5FF] text-black"
                        : "bg-white dark:bg-[#0B0E14] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-[#2A3441]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contrast & Feedback Latency */}
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#1A1F2B]/80 border border-gray-200 dark:border-[#2A3441] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#111318] dark:text-white">Contrast</span>
                <div className="flex gap-1">
                  {(["marginal", "aa", "aaa"] as ContrastOption[]).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setContrast(c)}
                      aria-pressed={contrast === c}
                      className={`px-2 py-1 rounded text-[10px] font-mono font-bold uppercase cursor-pointer ${
                        contrast === c
                          ? "bg-[#00E5FF] text-black"
                          : "bg-white dark:bg-[#0B0E14] text-gray-500 border border-gray-200 dark:border-[#2A3441]"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#111318] dark:text-white">UI Feedback</span>
                <div className="flex gap-1">
                  {(["instant", "delayed"] as LatencyOption[]).map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setLatency(l)}
                      aria-pressed={latency === l}
                      className={`px-2 py-1 rounded text-[10px] font-mono font-bold uppercase cursor-pointer ${
                        latency === l
                          ? "bg-[#00E5FF] text-black"
                          : "bg-white dark:bg-[#0B0E14] text-gray-500 border border-gray-200 dark:border-[#2A3441]"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Readout Column (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0B0E14] border border-[#2A3441] p-5 text-white space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#00E5FF]">
                Simulated Heuristic Readout
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                  sim.frictionScore <= 24
                    ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30"
                    : sim.frictionScore <= 52
                    ? "bg-amber-500/15 text-amber-300 border border-amber-400/30"
                    : "bg-red-500/15 text-red-300 border border-red-400/30"
                }`}
              >
                {sim.frictionLabel}
              </span>
            </div>

            {/* Bars */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-gray-300">Illustrative Task Clarity</span>
                  <span className="text-[#00E5FF] font-bold">{sim.taskClarity} / 100</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#00E5FF] transition-all duration-300"
                    style={{ width: `${sim.taskClarity}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-gray-300">Illustrative Cognitive Load (Lower = Better)</span>
                  <span className="text-amber-300 font-bold">{sim.cognitiveLoad} / 100</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500 transition-all duration-300"
                    style={{ width: `${sim.cognitiveLoad}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Heuristic Takeaways */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400 block">
                Design Principles Active
              </span>
              {sim.insights.map((line, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-gray-200 leading-relaxed">
                  {sim.frictionScore > 52 && i < 2 ? (
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00E5FF] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span>{line}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
              <Link
                href="/ux"
                className="text-[#00E5FF] font-mono font-bold uppercase flex items-center gap-1 hover:underline"
              >
                <span>See These Principles in Real Case Studies</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
