"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { usePortfolio } from "@/components/PortfolioContext";

export interface AchievementCounterProps {
  value: number;
  suffix?: string;
  label: string;
  detail?: string;
  durationMs?: number;
  className?: string;
}

export default function AchievementCounter({
  value,
  suffix = "",
  label,
  detail,
  durationMs = 1100,
  className = "",
}: AchievementCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const { preferences } = usePortfolio();
  const instant = Boolean(prefersReduced) || preferences.motion !== "full";

  const [display, setDisplay] = useState<number>(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (instant) {
      setDisplay(value);
      return;
    }
    if (!inView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    setDisplay(0);
    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, value, durationMs, instant]);

  return (
    <div
      ref={ref}
      data-achievement-counter={label}
      className={`rounded-2xl p-4 sm:p-5 bg-[#111827]/90 border border-[#2A3441] hover:border-[#00E5FF]/50 transition-colors ${className}`}
    >
      <div
        className="text-2xl sm:text-3xl font-black font-mono tracking-tight"
        style={{ color: "#00E5FF" }}
      >
        {display}
        {suffix}
      </div>
      <div className="mt-1 text-xs font-mono font-bold uppercase tracking-wider text-[#F8FAFC]">
        {label}
      </div>
      {detail && (
        <p className="mt-1 text-[11px] text-[#94A3B8] leading-relaxed">{detail}</p>
      )}
    </div>
  );
}
