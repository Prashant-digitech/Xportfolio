"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { X, ExternalLink, ShieldCheck, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import Breadcrumbs from "@/components/Breadcrumbs";
import { usePortfolio } from "@/components/PortfolioContext";
import {
  JOURNEY_CHAPTERS,
  type JourneyTimelineRecord,
} from "@/data/journey/journeyData";
import JourneyHero from "./JourneyHero";
import JourneyChapterNavigation from "./JourneyChapterNavigation";
import JourneyTimelineNavigator from "./JourneyTimelineNavigator";
import JourneyStoryTimeline from "./JourneyStoryTimeline";
import JourneyEducationSection from "./JourneyEducationSection";
import JourneyCredentialArchive from "./JourneyCredentialArchive";
import JourneyProfessionalExperience from "./JourneyProfessionalExperience";
import JourneyTeachingSection from "./JourneyTeachingSection";
import JourneyCreativeMilestones from "./JourneyCreativeMilestones";
import JourneyRoadmap from "./JourneyRoadmap";
import FinalConvergence from "./FinalConvergence";
import JourneyFinalCTA from "./JourneyFinalCTA";

export default function JourneyPageClient() {
  const [activeChapterId, setActiveChapterId] = useState<string>(
    JOURNEY_CHAPTERS[0].id
  );
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [previewRecord, setPreviewRecord] = useState<JourneyTimelineRecord | null>(null);
  const [modalZoom, setModalZoom] = useState<number>(1);
  const closeModalRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const manualScrollUntilRef = useRef<number>(0);
  const prefersReduced = useReducedMotion();
  const { preferences } = usePortfolio();
  const instantScroll = Boolean(prefersReduced) || preferences.motion !== "full";

  // Native scroll progress tracking without hijacking wheel events
  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        const pct = Math.min(100, Math.max(0, (window.scrollY / total) * 100));
        setScrollProgress(pct);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track currently visible chapter via IntersectionObserver
  useEffect(() => {
    const elements = JOURNEY_CHAPTERS.map((c) =>
      document.getElementById(c.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualScrollUntilRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveChapterId(visible.target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Accessible preview modal focus management & Escape handling
  useEffect(() => {
    if (previewRecord) {
      setModalZoom(1);
      prevFocusRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = "hidden";
      const timer = window.setTimeout(() => closeModalRef.current?.focus(), 0);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setPreviewRecord(null);
      };
      window.addEventListener("keydown", onKey);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("keydown", onKey);
        document.body.style.overflow = "";
      };
    } else if (prevFocusRef.current) {
      prevFocusRef.current.focus();
      prevFocusRef.current = null;
    }
  }, [previewRecord]);

  const scrollToElement = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      if (JOURNEY_CHAPTERS.some((c) => c.id === id)) {
        manualScrollUntilRef.current = Date.now() + 900;
        setActiveChapterId(id);
      }
      el.scrollIntoView({ behavior: instantScroll ? "auto" : "smooth", block: "start" });
    }
  }, [instantScroll]);

  const handleBackToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: instantScroll ? "auto" : "smooth" });
  }, [instantScroll]);

  return (
    <div className="min-h-screen pt-20 pb-16 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-[#F8FAFC] overflow-x-clip">
      <Breadcrumbs items={[{ label: "My Journey" }]} backHref="/" backLabel="Home" />

      {/* 1 & 2: Chapter 00 Cinematic P-Monogram Opening + Achievement Counters */}
      <JourneyHero
        onStartJourney={() => scrollToElement(JOURNEY_CHAPTERS[0].id)}
        onViewRoadmap={() => scrollToElement("journey-roadmap")}
      />

      {/* 3: Sticky Progress & Interactive Chapter Navigation + Floating Desktop Spine */}
      <JourneyChapterNavigation
        activeChapterId={activeChapterId}
        scrollProgress={scrollProgress}
        onSelectChapter={scrollToElement}
      />
      <JourneyTimelineNavigator
        activeChapterId={activeChapterId}
        scrollProgress={scrollProgress}
        onSelectChapter={scrollToElement}
      />

      {/* 4: Five Documentary Chapters with Scroll-Driven ParticleReveal */}
      <JourneyStoryTimeline
        activeChapterId={activeChapterId}
        onNavigateChapter={scrollToElement}
        onPreviewRecord={setPreviewRecord}
      />

      {/* 5: Education Archive */}
      <JourneyEducationSection onPreviewRecord={setPreviewRecord} />

      {/* 6: Certification Archive */}
      <JourneyCredentialArchive onPreviewRecord={setPreviewRecord} />

      {/* 7: Professional Experience */}
      <JourneyProfessionalExperience onPreviewRecord={setPreviewRecord} />

      {/* 8: Teaching & Mentoring */}
      <JourneyTeachingSection />

      {/* 9: Creative Project Milestones */}
      <JourneyCreativeMilestones />

      {/* 10: Journey Roadmap */}
      <JourneyRoadmap onSelectChapter={scrollToElement} />

      {/* 11: Final Particle Convergence -> Unified P Monogram */}
      <FinalConvergence />

      {/* 12: Continuing Horizons + Summit Contact CTA */}
      <JourneyFinalCTA onBackToTop={handleBackToTop} />

      {/* Accessible Certificate / Record Preview Modal with Zoom */}
      {previewRecord && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Verified Credential Preview: ${previewRecord.title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewRecord(null);
          }}
          className="fixed inset-0 z-[1350] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
        >
          <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4 border-b border-gray-200 dark:border-[#2A3441] pb-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  {previewRecord.verificationStatus}
                </span>
                <h3 className="text-base sm:text-xl font-black text-[#0A0F1D] dark:text-[#F8FAFC]">
                  {previewRecord.title}
                </h3>
                <p className="text-xs font-mono text-[#4B5563] dark:text-[#94A3B8]">
                  {previewRecord.institution || previewRecord.organization}
                  {previewRecord.credentialId ? ` · ${previewRecord.credentialId}` : ""}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {previewRecord.image && (
                  <>
                    <button
                      type="button"
                      onClick={() => setModalZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                      aria-label="Zoom out certificate"
                      className="min-w-[36px] min-h-[36px] rounded-xl bg-gray-100 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] flex items-center justify-center cursor-pointer"
                    >
                      <ZoomOut className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
                      aria-label="Zoom in certificate"
                      className="min-w-[36px] min-h-[36px] rounded-xl bg-gray-100 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] flex items-center justify-center cursor-pointer"
                    >
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    </button>
                    {modalZoom > 1 && (
                      <button
                        type="button"
                        onClick={() => setModalZoom(1)}
                        aria-label="Reset certificate zoom"
                        className="min-w-[36px] min-h-[36px] rounded-xl bg-gray-100 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] flex items-center justify-center cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </>
                )}

                <button
                  ref={closeModalRef}
                  type="button"
                  onClick={() => setPreviewRecord(null)}
                  aria-label="Close credential preview"
                  className="min-w-[40px] min-h-[40px] rounded-xl bg-gray-100 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {previewRecord.image ? (
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-auto bg-[#06070A] border border-gray-200 dark:border-[#2A3441]">
                <div
                  className="relative w-full h-full transition-transform duration-200 origin-center"
                  style={{ transform: `scale(${modalZoom})` }}
                >
                  <Image
                    src={previewRecord.image}
                    alt={`Certificate document for ${previewRecord.title}`}
                    fill
                    sizes="(max-width: 768px) 95vw, 820px"
                    className="object-contain p-2"
                  />
                </div>
              </div>
            ) : previewRecord.pdfUrl ? (
              <div className="p-6 rounded-2xl bg-gray-50 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] text-center space-y-3">
                <p className="text-sm text-[#1E293B] dark:text-[#CBD5E1]">
                  This verified credential is stored as an official PDF document in the repository archive.
                </p>
                <a
                  href={previewRecord.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#003882] dark:bg-[#00E5FF] text-white dark:text-[#06070A] font-extrabold text-xs uppercase tracking-wider"
                >
                  <span>Open Certificate PDF</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-200 dark:border-[#2A3441] text-xs">
              <span className="font-mono text-[#4B5563] dark:text-[#94A3B8]">
                Evidence: {previewRecord.evidenceSource}
              </span>
              <div className="flex items-center gap-2">
                {previewRecord.pdfUrl && previewRecord.image && (
                  <a
                    href={previewRecord.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-[#2A3441] font-mono font-bold inline-flex items-center gap-1 hover:border-[#00E5FF]"
                  >
                    <span>PDF</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
                {previewRecord.verificationUrl && (
                  <a
                    href={previewRecord.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 font-mono font-bold inline-flex items-center gap-1"
                  >
                    <span>External Verify</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
