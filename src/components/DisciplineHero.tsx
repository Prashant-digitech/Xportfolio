"use client";

import React, { useState } from "react";
import { Copy, Check, Sparkles, ArrowDown } from "lucide-react";

export interface DisciplineHeroStat {
  label: string;
  value: string;
}

export interface DisciplineHeroProps {
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  accentColor?: string;
  stats: DisciplineHeroStat[];
  promptTitle: string;
  promptText: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function DisciplineHero({
  badge,
  title,
  highlight,
  subtitle,
  accentColor = "#00E5FF",
  stats,
  promptTitle,
  promptText,
  ctaLabel = "Explore Projects",
  ctaHref = "#projects",
}: DisciplineHeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
      <div className="relative rounded-3xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#0D1017]/90 backdrop-blur-xl p-6 sm:p-10 overflow-hidden shadow-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20"
          style={{ background: accentColor }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Hero Copy & Stats */}
          <div className="lg:col-span-7 space-y-5">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border"
              style={{
                borderColor: `${accentColor}40`,
                backgroundColor: `${accentColor}15`,
                color: accentColor,
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {badge}
            </span>

            <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC] leading-[1.08]">
              {title}{" "}
              <span style={{ color: accentColor }}>{highlight}</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-600 dark:text-[#94A3B8] max-w-2xl leading-relaxed">
              {subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={ctaHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-black transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: accentColor }}
              >
                {ctaLabel}
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-black/10 dark:border-white/10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-lg sm:text-2xl font-black text-[#0A0F1D] dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Tailored Field Prompt Card */}
          <div className="lg:col-span-5 rounded-2xl border border-black/10 dark:border-white/10 bg-gray-50/90 dark:bg-black/50 p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                {promptTitle}
              </span>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-gray-800 dark:text-gray-200 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Prompt
                  </>
                )}
              </button>
            </div>
            <p className="text-xs sm:text-[13px] font-mono leading-relaxed text-gray-600 dark:text-gray-300 whitespace-pre-line">
              {promptText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
