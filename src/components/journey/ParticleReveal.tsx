"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePortfolio } from "@/components/PortfolioContext";
import ParticleCanvas from "./ParticleCanvas";

export interface ParticleRevealProps {
  children: React.ReactNode;
  particleMapUrl: string;
  accentColor?: string;
  secondaryColor?: string;
  className?: string;
}

export default function ParticleReveal({
  children,
  particleMapUrl,
  accentColor = "#00E5FF",
  secondaryColor = "#8B5CF6",
  className = "",
}: ParticleRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentLayerRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0.55);

  const prefersReduced = useReducedMotion();
  const { preferences, mounted } = usePortfolio();
  const reducedMode = Boolean(prefersReduced) || preferences.motion !== "full";
  const showParticles = mounted && !reducedMode;

  useEffect(() => {
    if (reducedMode || !containerRef.current) {
      progressRef.current = 0.72;
      if (contentLayerRef.current) {
        contentLayerRef.current.style.opacity = "1";
        contentLayerRef.current.style.transform = "none";
      }
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 92%",
        end: "bottom 18%",
        scrub: 0.45,
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;

          // State 01-03: Reveal the full 3D illustration gracefully as particles assemble
          if (contentLayerRef.current) {
            const imgOpacity = Math.min(1, Math.max(0.28, (p - 0.15) / 0.4));
            const imgScale = 0.965 + Math.min(1, p * 1.4) * 0.035;
            contentLayerRef.current.style.opacity = imgOpacity.toFixed(3);
            contentLayerRef.current.style.transform = `scale(${imgScale.toFixed(4)})`;
          }

          // State 04-05: Connection beam glowing toward next chapter
          if (beamRef.current) {
            const beamOp = p > 0.62 ? Math.min(0.9, (p - 0.62) / 0.25) : 0;
            beamRef.current.style.opacity = beamOp.toFixed(3);
          }
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMode]);

  return (
    <div
      ref={containerRef}
      data-particle-reveal="true"
      className={`relative overflow-hidden ${className}`}
    >
      {/* Underlying Illustration Layer (always visible for static fallback / SEO / accessibility) */}
      <div
        ref={contentLayerRef}
        className="relative w-full h-full transition-opacity duration-300"
        style={{ willChange: showParticles ? "opacity, transform" : "auto" }}
      >
        {children}
      </div>

      {/* Scroll-Driven Particle Assembly Overlay */}
      {showParticles && (
        <div className="pointer-events-none absolute inset-0 z-10">
          <ParticleCanvas
            mode="chapter-assembly"
            particleMapUrl={particleMapUrl}
            progressRef={progressRef}
            accentColor={accentColor}
            secondaryColor={secondaryColor}
          />
        </div>
      )}

      {/* Glowing Connection Stream Toward Next Chapter */}
      {showParticles && (
        <div
          ref={beamRef}
          aria-hidden="true"
          style={{
            opacity: 0,
            background: `linear-gradient(180deg, transparent 0%, ${accentColor}88 55%, ${secondaryColor}CC 100%)`,
          }}
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[3px] h-16 blur-[1px] z-20"
        />
      )}
    </div>
  );
}
