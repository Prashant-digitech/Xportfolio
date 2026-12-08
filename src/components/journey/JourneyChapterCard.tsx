"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowLeft, ArrowRight, ArrowUpRight, Eye, Award, Sparkles } from "lucide-react";
import type { JourneyChapter, JourneyTimelineRecord } from "@/data/journey/journeyData";
import { usePortfolio } from "@/components/PortfolioContext";
import FlyInCard from "@/components/motion/FlyInCard";
import StarLightningCard from "@/components/motion/StarLightningCard";
import JourneyIllustration from "./JourneyIllustration";

interface JourneyChapterCardProps {
  chapter: JourneyChapter;
  index: number;
  totalChapters: number;
  linkedRecords: JourneyTimelineRecord[];
  isActive: boolean;
  onNavigateChapter: (chapterId: string) => void;
  prevChapterId?: string;
  nextChapterId?: string;
  onPreviewRecord?: (record: JourneyTimelineRecord) => void;
}

export default function JourneyChapterCard({
  chapter,
  index,
  totalChapters,
  linkedRecords,
  isActive,
  onNavigateChapter,
  prevChapterId,
  nextChapterId,
  onPreviewRecord,
}: JourneyChapterCardProps) {
  const prefersReduced = useReducedMotion();
  const { preferences, mounted } = usePortfolio();
  const instant = mounted && (Boolean(prefersReduced) || preferences.motion !== "full");

  const isWide = chapter.layout === "wide" || chapter.layout === "ecosystem";
  const isLeftIllustration = chapter.layout === "left";

  const narrativeBlock = (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className="px-3 py-1 rounded-full bg-[#06070A]/90 border border-[#00E5FF]/35 text-[11px] font-mono font-bold uppercase tracking-wider"
          style={{ color: chapter.accentColor }}
        >
          {chapter.chapterBadge}
        </span>
        <span className="text-xs font-mono font-bold text-[#94A3B8]">
          {chapter.period}
        </span>
      </div>

      <div className="space-y-1.5">
        <p
          className="text-xs font-mono font-extrabold uppercase tracking-[0.2em]"
          style={{ color: chapter.accentColor }}
        >
          {chapter.themeLine}
        </p>
        <h2
          id={`${chapter.id}-title`}
          className="keep-white text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#F8FAFC]"
          style={{ color: "#F8FAFC" }}
        >
          {chapter.title}
        </h2>
        <p className="text-xs sm:text-sm font-semibold text-[#CBD5E1]">
          {chapter.subtitle}
        </p>
      </div>

      <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
        {chapter.story}
      </p>

      {/* Achievement Pills */}
      {chapter.achievements.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {chapter.achievements.map((ach) => (
            <span
              key={ach}
              className="px-2.5 py-1 rounded-lg bg-[#1A1F2B] border border-[#2A3441] text-[11px] font-mono font-bold text-[#F8FAFC] inline-flex items-center gap-1.5"
            >
              <Award className="w-3.5 h-3.5 text-[#F5BA42] shrink-0" aria-hidden="true" />
              <span>{ach}</span>
            </span>
          ))}
        </div>
      )}

      {/* Verified Milestones List */}
      <ul className="space-y-2 pt-1">
        {chapter.keyPoints.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#CBD5E1]"
          >
            <CheckCircle2
              className="w-4 h-4 shrink-0 mt-0.5"
              style={{ color: chapter.accentColor }}
              aria-hidden="true"
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      {/* Linked Verified Evidence Modal Triggers */}
      {linkedRecords.length > 0 && (
        <div className="pt-2 flex flex-wrap gap-2">
          {linkedRecords
            .filter((rec) => rec.image || rec.pdfUrl)
            .slice(0, 4)
            .map((rec) => (
              <button
                key={rec.id}
                type="button"
                onClick={() => onPreviewRecord?.(rec)}
                className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#1A1F2B] border border-[#2A3441] hover:border-[#00E5FF] text-[11px] font-mono font-bold text-[#F8FAFC] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Eye
                  className="w-3.5 h-3.5 shrink-0"
                  style={{ color: chapter.accentColor }}
                  aria-hidden="true"
                />
                <span>{rec.title.split("—")[0].trim()}</span>
              </button>
            ))}
        </div>
      )}
    </div>
  );

  return (
    <article
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      data-journey-chapter={chapter.number}
      className="scroll-mt-36 relative"
    >
      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: instant ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`rounded-3xl p-6 sm:p-8 lg:p-10 bg-[#111827]/95 border transition-colors shadow-2xl space-y-8 ${
          isActive
            ? "border-[#00E5FF]/70 shadow-[0_0_40px_rgba(0,229,255,0.12)]"
            : "border-[#2A3441]"
        }`}
      >
        {isWide ? (
          <>
            <JourneyIllustration
              src={chapter.illustration}
              mobileSrc={chapter.mobileIllustration}
              particleMapUrl={chapter.particleMapUrl}
              alt={chapter.illustrationAlt}
              chapterNumber={chapter.number}
              themeLine={chapter.themeLine}
              accentColor={chapter.accentColor}
              secondaryAccent={chapter.secondaryAccent}
              aspectClass="aspect-[16/9]"
            />
            {narrativeBlock}
          </>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Illustration Side (sticky on desktop while chapter text reads cleanly) */}
            <div
              className={`lg:col-span-6 lg:sticky lg:top-36 ${
                isLeftIllustration ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <JourneyIllustration
                src={chapter.illustration}
                mobileSrc={chapter.mobileIllustration}
                particleMapUrl={chapter.particleMapUrl}
                alt={chapter.illustrationAlt}
                chapterNumber={chapter.number}
                themeLine={chapter.themeLine}
                accentColor={chapter.accentColor}
                secondaryAccent={chapter.secondaryAccent}
                priority={index === 0}
              />
            </div>

            {/* Narrative Side */}
            <div
              className={`lg:col-span-6 ${
                isLeftIllustration ? "lg:order-2" : "lg:order-1"
              }`}
            >
              {narrativeBlock}
            </div>
          </div>
        )}

        {/* Real Portfolio Project & Artwork Previews (Ch.03, Ch.04, Ch.05) */}
        {chapter.relatedAssets && chapter.relatedAssets.length > 0 && (
          <div className="pt-6 border-t border-[#2A3441] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-[11px] font-mono font-bold uppercase tracking-widest inline-flex items-center gap-1.5"
                style={{ color: chapter.accentColor }}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {chapter.layout === "ecosystem"
                    ? "Real Digital Products & Flagship Ecosystems"
                    : "Real Portfolio Artifacts From This Chapter"}
                </span>
              </span>
              <span className="text-[11px] font-mono text-[#94A3B8]">
                {chapter.relatedAssets.length} Authentic Works
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {chapter.relatedAssets.map((asset, aIdx) => (
                <FlyInCard key={asset.title} index={aIdx} className="h-full">
                  <StarLightningCard
                    accent={chapter.layout === "wide" ? "violet" : "cyan"}
                    className="h-full rounded-2xl"
                  >
                    <Link
                      href={asset.href}
                      className="group h-full rounded-2xl overflow-hidden bg-[#1A1F2B] border border-[#2A3441] hover:border-[#00E5FF] transition-all flex flex-col"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#06070A]">
                        <Image
                          src={asset.image}
                          alt={asset.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />
                        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/80 border border-white/15 text-[10px] font-mono font-bold text-cyan-300 uppercase">
                          {asset.tag}
                        </span>
                      </div>

                      <div className="p-3.5 flex-grow flex flex-col justify-between gap-2">
                        <div>
                          <h3
                            className="keep-white text-sm font-black uppercase tracking-tight text-[#F8FAFC] flex items-center justify-between gap-1.5"
                            style={{ color: "#F8FAFC" }}
                          >
                            <span className="truncate">{asset.title}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
                          </h3>
                          <p className="text-[11px] text-[#94A3B8] mt-1 line-clamp-2 leading-relaxed">
                            {asset.subtitle}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </StarLightningCard>
                </FlyInCard>
              ))}
            </div>
          </div>
        )}

        {/* Storytelling Transition Cue & Chapter Stepper */}
        <div className="pt-4 border-t border-[#2A3441] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs font-mono text-[#94A3B8] italic max-w-xl">
            → {chapter.transitionText}
          </p>

          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            {prevChapterId && (
              <button
                type="button"
                onClick={() => onNavigateChapter(prevChapterId)}
                className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#2A3441] bg-[#1A1F2B] hover:border-[#00E5FF] text-xs font-mono font-bold text-[#F8FAFC] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Prev</span>
              </button>
            )}
            {nextChapterId && (
              <button
                type="button"
                onClick={() => onNavigateChapter(nextChapterId)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#00E5FF] hover:bg-[#38EDFF] text-[#06070A] text-xs font-mono font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>Next Chapter ({index + 2}/{totalChapters})</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </article>
  );
}
