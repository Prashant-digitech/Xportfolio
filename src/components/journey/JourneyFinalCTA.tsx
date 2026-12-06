"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, ArrowUpRight, ArrowUp, Mail, FileText } from "lucide-react";
import { FUTURE_ASPIRATIONS } from "@/data/journey/journeyData";

interface JourneyFinalCTAProps {
  onBackToTop: () => void;
}

export default function JourneyFinalCTA({ onBackToTop }: JourneyFinalCTAProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* 11. Continuing the Journey */}
      <section
        id="journey-continuing"
        aria-labelledby="journey-continuing-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-gray-200 dark:border-[#2A3441] space-y-8"
      >
        <div className="max-w-3xl space-y-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF] inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Continuing the Journey · Next Horizon</span>
          </span>
          <h2
            id="journey-continuing-heading"
            className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]"
          >
            Where Design Meets Technology Next
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#94A3B8]">
            Focus areas shaping the next chapter of product craft, engineering collaboration, and creative mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FUTURE_ASPIRATIONS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] space-y-2"
            >
              <h3 className="text-sm font-black uppercase text-[#0A0F1D] dark:text-[#F8FAFC]">
                {item.title}
              </h3>
              <p className="text-xs text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 12. Summit Contact CTA */}
      <section
        id="journey-cta"
        aria-labelledby="journey-cta-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.92, y: 12 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-[#0B1220] via-[#111827] to-[#1A1F2B] border border-[#00E5FF]/35 text-white shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#00E5FF]">
              Summit Reached · Let&apos;s Build Together
            </span>
            <h2
              id="journey-cta-heading"
              className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#F8FAFC]"
            >
              Ready for the Next Chapter?
            </h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Looking for a multidisciplinary Product &amp; UI/UX Designer, Creative Technologist, or Design Mentor? Explore the portfolio or start a conversation directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="min-h-[44px] px-5 py-3 rounded-xl bg-[#00E5FF] hover:bg-[#00CCE5] text-[#06070A] font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-lg transition-all"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-3 rounded-xl border border-white/20 bg-white/5 hover:border-[#00E5FF] text-xs font-bold uppercase tracking-wider text-white inline-flex items-center gap-2 transition-all"
            >
              <FileText className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
              <span>Official Resume</span>
            </a>

            <button
              type="button"
              onClick={onBackToTop}
              aria-label="Back to top of My Journey"
              className="min-h-[44px] px-4 py-3 rounded-xl border border-white/20 bg-white/5 hover:border-[#00E5FF] text-xs font-mono font-bold uppercase text-[#94A3B8] hover:text-white inline-flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </motion.div>
      </section>
    </>
  );
}
