"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePortfolio } from "@/components/PortfolioContext";

const FlyInFlashContext = createContext<boolean>(false);

export function useFlyInFlash(): boolean {
  return useContext(FlyInFlashContext);
}

export type FlyInDirection =
  | "left"
  | "right"
  | "diagonal-left"
  | "diagonal-right"
  | "bottom"
  | "auto";

export interface FlyInCardProps {
  children: React.ReactNode;
  index?: number;
  direction?: FlyInDirection;
  delay?: number;
  className?: string;
  onArrive?: () => void;
}

const AUTO_SEQUENCE: Exclude<FlyInDirection, "auto">[] = [
  "left",
  "right",
  "diagonal-left",
  "diagonal-right",
];

function resolveInitialOffset(dir: Exclude<FlyInDirection, "auto">) {
  switch (dir) {
    case "left":
      return { x: -160, y: 24, rotateZ: -3, rotateY: 12, scale: 0.92 };
    case "right":
      return { x: 160, y: 24, rotateZ: 3, rotateY: -12, scale: 0.92 };
    case "diagonal-left":
      return { x: -120, y: 90, rotateZ: -4, rotateY: 10, scale: 0.9 };
    case "diagonal-right":
      return { x: 120, y: 90, rotateZ: 4, rotateY: -10, scale: 0.9 };
    case "bottom":
    default:
      return { x: 0, y: 80, rotateZ: 0, rotateY: 0, scale: 0.94 };
  }
}

export default function FlyInCard({
  children,
  index = 0,
  direction = "auto",
  delay,
  className = "",
  onArrive,
}: FlyInCardProps) {
  const prefersReduced = useReducedMotion();
  const { preferences, mounted } = usePortfolio();
  const [arrived, setArrived] = useState(false);
  const [flashActive, setFlashActive] = useState(false);
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current) {
        clearTimeout(flashTimerRef.current);
        flashTimerRef.current = null;
      }
    };
  }, []);

  const motionDisabled = mounted && (Boolean(prefersReduced) || preferences.motion === "minimal");
  const resolvedDir: Exclude<FlyInDirection, "auto"> =
    direction === "auto" ? AUTO_SEQUENCE[index % AUTO_SEQUENCE.length] : direction;

  if (motionDisabled) {
    return (
      <FlyInFlashContext.Provider value={false}>
        <div data-fly-in="static" className={className}>
          {children}
        </div>
      </FlyInFlashContext.Provider>
    );
  }

  const subtle = preferences.motion === "reduced";
  const offset = subtle
    ? { x: 0, y: 24, rotateZ: 0, rotateY: 0, scale: 0.98 }
    : resolveInitialOffset(resolvedDir);
  const staggerDelay = delay ?? Math.min((index % 6) * 0.07, 0.35);

  return (
    <FlyInFlashContext.Provider value={flashActive}>
      <motion.div
        data-fly-in={resolvedDir}
        data-arrived={arrived ? "true" : "false"}
        initial={{ opacity: 0, ...offset }}
        whileInView={{ opacity: 1, x: 0, y: 0, rotateZ: 0, rotateY: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          type: "spring",
          stiffness: subtle ? 180 : 135,
          damping: subtle ? 26 : 19,
          mass: 0.9,
          delay: staggerDelay,
        }}
        onAnimationComplete={() => {
          if (!arrived && !motionDisabled) {
            setArrived(true);
            setFlashActive(true);
            if (flashTimerRef.current) {
              clearTimeout(flashTimerRef.current);
            }
            flashTimerRef.current = setTimeout(() => {
              setFlashActive(false);
              flashTimerRef.current = null;
            }, 1050);
            onArrive?.();
          }
        }}
        style={{ transformPerspective: 1000 }}
        className={className}
      >
        {children}
      </motion.div>
    </FlyInFlashContext.Provider>
  );
}
