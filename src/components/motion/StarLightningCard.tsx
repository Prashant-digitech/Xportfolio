"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePortfolio } from "@/components/PortfolioContext";
import { useFlyInFlash } from "@/components/motion/FlyInCard";

export type LightningAccent = "cyan" | "gold" | "violet" | "pink" | "emerald";

export interface StarLightningCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: LightningAccent;
  activeFlash?: boolean;
  maxTilt?: number;
  disableTilt?: boolean;
}

const ACCENT_MAP: Record<LightningAccent, { hex: string; glow: string; soft: string }> = {
  cyan: { hex: "#00E5FF", glow: "rgba(0, 229, 255, 0.35)", soft: "rgba(0, 229, 255, 0.14)" },
  gold: { hex: "#F5BA42", glow: "rgba(245, 186, 66, 0.35)", soft: "rgba(245, 186, 66, 0.14)" },
  violet: { hex: "#A855F7", glow: "rgba(168, 85, 247, 0.35)", soft: "rgba(168, 85, 247, 0.14)" },
  pink: { hex: "#EC4899", glow: "rgba(236, 72, 153, 0.35)", soft: "rgba(236, 72, 153, 0.14)" },
  emerald: { hex: "#10B981", glow: "rgba(16, 185, 129, 0.35)", soft: "rgba(16, 185, 129, 0.14)" },
};

const SPARKS = [
  { top: "10%", left: "12%", x: "-16px", y: "-18px", dur: "1.35s", delay: "0s" },
  { top: "18%", left: "86%", x: "18px", y: "-14px", dur: "1.5s", delay: "0.22s" },
  { top: "48%", left: "92%", x: "20px", y: "10px", dur: "1.25s", delay: "0.4s" },
  { top: "82%", left: "80%", x: "14px", y: "18px", dur: "1.45s", delay: "0.15s" },
  { top: "86%", left: "16%", x: "-18px", y: "16px", dur: "1.3s", delay: "0.35s" },
  { top: "44%", left: "6%", x: "-20px", y: "-8px", dur: "1.4s", delay: "0.55s" },
];

export default function StarLightningCard({
  children,
  className = "",
  accent = "cyan",
  activeFlash = false,
  maxTilt = 5,
  disableTilt = false,
}: StarLightningCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { preferences, mounted } = usePortfolio();
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const fxDisabled = mounted && (Boolean(prefersReduced) || preferences.motion === "minimal");
  const palette = ACCENT_MAP[accent];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (fxDisabled || disableTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: -(ny - 0.5) * maxTilt * 2,
      rotateY: (nx - 0.5) * maxTilt * 2,
    });
    setSpot({ x: nx * 100, y: ny * 100 });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const arrivalFlash = useFlyInFlash();
  const showTrail = !fxDisabled && (hovered || activeFlash || arrivalFlash);

  return (
    <motion.div
      ref={ref}
      data-star-lightning="true"
      data-accent={accent}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={fxDisabled || disableTilt ? undefined : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      style={{ transformStyle: "preserve-3d" }}
      className={`relative group/sl ${className}`}
    >
      {/* Pointer-tracking radial energy sheen */}
      {!fxDisabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover/sl:opacity-100 group-focus-within/sl:opacity-100 transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, ${palette.soft}, transparent 68%)`,
          }}
        />
      )}

      {/* Electric SVG lightning bolt arcs around perimeter */}
      {!fxDisabled && (
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className={`pointer-events-none absolute inset-0 w-full h-full z-20 transition-opacity duration-300 ${
            showTrail ? "opacity-100" : "opacity-0 group-hover/sl:opacity-100 group-focus-within/sl:opacity-100"
          }`}
        >
          <path
            d="M 2,18 L 8,10 L 4,6 L 18,2 M 82,2 L 90,7 L 87,11 L 98,18"
            fill="none"
            stroke={palette.hex}
            strokeWidth="1.2"
            strokeLinecap="round"
            className={showTrail ? "lightning-arc-active" : ""}
            style={{ filter: `drop-shadow(0 0 4px ${palette.glow})` }}
          />
          <path
            d="M 2,82 L 9,91 L 6,95 L 18,98 M 82,98 L 91,92 L 88,88 L 98,82"
            fill="none"
            stroke={palette.hex}
            strokeWidth="1.2"
            strokeLinecap="round"
            className={showTrail ? "lightning-arc-active" : ""}
            style={{ filter: `drop-shadow(0 0 4px ${palette.glow})` }}
          />
        </svg>
      )}

      {/* Star & spark particle trail */}
      {!fxDisabled && preferences.motion === "full" && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 overflow-visible z-20 transition-opacity duration-300 ${
            showTrail ? "opacity-100" : "opacity-0 group-hover/sl:opacity-100 group-focus-within/sl:opacity-100"
          }`}
        >
          {SPARKS.map((s, i) => (
            <span
              key={i}
              className="star-spark-particle absolute select-none text-[10px] leading-none font-bold"
              style={
                {
                  top: s.top,
                  left: s.left,
                  color: i % 2 === 0 ? palette.hex : "#FFFFFF",
                  textShadow: `0 0 8px ${palette.glow}`,
                  "--spark-x": s.x,
                  "--spark-y": s.y,
                  "--spark-dur": s.dur,
                  "--spark-delay": s.delay,
                } as React.CSSProperties
              }
            >
              ✦
            </span>
          ))}
        </div>
      )}

      {children}
    </motion.div>
  );
}
