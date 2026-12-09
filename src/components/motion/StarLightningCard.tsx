"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePortfolio } from "@/components/PortfolioContext";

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

export default function StarLightningCard({
  children,
  className = "",
  accent = "cyan",
  maxTilt = 5,
  disableTilt = false,
}: StarLightningCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { preferences, mounted } = usePortfolio();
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
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      ref={ref}
      data-star-lightning="true"
      data-accent={accent}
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

      {children}
    </motion.div>
  );
}
