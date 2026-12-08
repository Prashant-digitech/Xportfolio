"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail, Layers, Sparkles } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioContext";
import ParticleCanvas from "./ParticleCanvas";

export default function FinalConvergence() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<number>(0.85);
  const prefersReduced = useReducedMotion();
  const { preferences, mounted } = usePortfolio();
  const instant = mounted && (Boolean(prefersReduced) || preferences.motion !== "full");

  useEffect(() => {
    if (instant || !sectionRef.current) {
      progressRef.current = 0.95;
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 85%",
        end: "center 45%",
        scrub: 0.4,
        onUpdate: (self) => {
          progressRef.current = Math.max(0.1, self.progress);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [instant]);

  return (
    <section
      ref={sectionRef}
      id="journey-convergence"
      aria-labelledby="journey-convergence-heading"
      className="relative overflow-hidden border-t border-[#2A3441] bg-[#06070A] text-[#F8FAFC] py-16 sm:py-24"
    >
      {/* Subtle Convergence Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,229,255,0.12),rgba(139,92,246,0.08)_45%,transparent_72%)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Unified 5-Chapter Constellation -> P Monogram Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-square max-w-[380px] mx-auto w-full rounded-3xl border border-[#2A3441] bg-[#090D16] shadow-2xl overflow-hidden">
              <ParticleCanvas
                mode="convergence-monogram"
                progressRef={progressRef}
                accentColor="#00E5FF"
                secondaryColor="#8B5CF6"
                className="w-full h-full"
              />
              <div className="pointer-events-none absolute bottom-3 inset-x-3 px-3 py-1.5 rounded-xl bg-[#06070A]/85 border border-white/10 text-[10px] font-mono uppercase tracking-widest flex items-center justify-between">
                <span style={{ color: "#00E5FF" }} className="font-bold">
                  5 Streams Converged
                </span>
                <span className="text-[#94A3B8]">P Monogram</span>
              </div>
            </div>
          </div>

          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: instant ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111827] border border-[#00E5FF]/35 text-[11px] font-mono font-bold uppercase tracking-widest"
              style={{ color: "#00E5FF" }}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Final Chapter // Particle Convergence</span>
            </div>

            <h2
              id="journey-convergence-heading"
              className="keep-white text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[1.06]"
              style={{ color: "#F8FAFC" }}
            >
              NOT JUST A CAREER.
              <span className="block" style={{ color: "#00E5FF" }}>
                A CONTINUOUS EVOLUTION.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
              From engineering foundations to creative thinking. From teaching to designing experiences. From designing products to building digital ecosystems. The journey continues.
            </p>

            {/* 5 Motif Legend Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { label: "01 Engineering", dot: "#00E5FF" },
                { label: "02 Teaching", dot: "#F5BA42" },
                { label: "03 Creative Studio", dot: "#3B82F6" },
                { label: "04 Product UX", dot: "#8B5CF6" },
                { label: "05 Digital Builder", dot: "#F8FAFC" },
              ].map((m) => (
                <span
                  key={m.label}
                  className="px-3 py-1 rounded-full bg-[#111827] border border-[#2A3441] text-[11px] font-mono font-bold text-[#CBD5E1] inline-flex items-center gap-1.5"
                >
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: m.dot }}
                  />
                  <span>{m.label}</span>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/ux"
                className="min-h-[44px] px-5 py-3 rounded-xl bg-[#00E5FF] hover:bg-[#38EDFF] text-[#06070A] font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-[0_0_24px_rgba(0,229,255,0.28)] transition-all"
              >
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>EXPLORE MY WORK</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="min-h-[44px] px-5 py-3 rounded-xl border border-[#2A3441] bg-[#111827] hover:border-[#00E5FF] text-[#F8FAFC] font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all"
              >
                <Mail className="w-4 h-4" style={{ color: "#00E5FF" }} aria-hidden="true" />
                <span>LET&apos;S CONNECT</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
