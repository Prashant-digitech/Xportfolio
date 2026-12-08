"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { usePortfolio } from "@/components/PortfolioContext";

export type ParticleCanvasMode =
  | "opening-monogram"
  | "chapter-assembly"
  | "convergence-monogram";

interface RawParticleTuple extends Array<number> {
  0: number; // xNorm 0..1
  1: number; // yNorm 0..1
  2: number; // colorIdx 0..3
  3: number; // size
}

interface CompiledParticle {
  tx: number; // target xNorm
  ty: number; // target yNorm
  sx: number; // dispersed start xNorm
  sy: number; // dispersed start yNorm
  phase: number;
  orbitAngle: number;
  orbitRadius: number;
  color: string;
  size: number;
  streamGroup: number;
}

const PALETTE = ["#00E5FF", "#3B82F6", "#8B5CF6", "#F8FAFC"];
const CONVERGENCE_PALETTE = ["#00E5FF", "#F5BA42", "#3B82F6", "#8B5CF6", "#F8FAFC"];

const particleMapCache = new Map<string, RawParticleTuple[]>();
let cachedMonogramTargets: Array<[number, number]> | null = null;

/**
 * Sample deterministic particle targets forming the signature geometric "P" monogram
 * using an offscreen canvas once per session.
 */
function getMonogramTargets(): Array<[number, number]> {
  if (cachedMonogramTargets) return cachedMonogramTargets;
  if (typeof document === "undefined") return [];

  const size = 200;
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const ctx = off.getContext("2d");
  if (!ctx) return [];

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = "#ffffff";

  // Crisp architectural "P" stem + curved upper bowl
  ctx.fillRect(68, 44, 20, 112);
  ctx.beginPath();
  ctx.moveTo(84, 44);
  ctx.lineTo(106, 44);
  ctx.arc(106, 76, 32, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(84, 108);
  ctx.closePath();
  ctx.fill();

  // Punch out crisp inner counter of the P bowl
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.moveTo(88, 60);
  ctx.lineTo(106, 60);
  ctx.arc(106, 76, 16, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(88, 92);
  ctx.closePath();
  ctx.fill();

  // Thin outer orbital halo ring
  ctx.globalCompositeOperation = "source-over";
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 84, 0, Math.PI * 2);
  ctx.stroke();

  const imgData = ctx.getImageData(0, 0, size, size).data;
  const targets: Array<[number, number]> = [];
  for (let y = 0; y < size; y += 3) {
    for (let x = 0; x < size; x += 3) {
      const alpha = imgData[(y * size + x) * 4 + 3];
      if (alpha > 110) {
        targets.push([x / size, y / size]);
      }
    }
  }
  // Deterministic shuffle so uniform stride sampling covers stem, bowl, and halo evenly
  for (let i = targets.length - 1; i > 0; i--) {
    const j = Math.floor(deterministicHash(i, 7) * (i + 1));
    const tmp = targets[i];
    targets[i] = targets[j];
    targets[j] = tmp;
  }
  cachedMonogramTargets = targets;
  return targets;
}

function deterministicHash(i: number, salt: number): number {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function getAdaptiveCount(base: number, viewportWidth: number): number {
  if (viewportWidth < 640) return Math.min(base, 220);
  if (viewportWidth < 1024) return Math.min(base, 560);
  return base;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export interface ParticleCanvasProps {
  mode: ParticleCanvasMode;
  particleMapUrl?: string;
  progressRef?: React.MutableRefObject<number>;
  accentColor?: string;
  secondaryColor?: string;
  className?: string;
}

export default function ParticleCanvas({
  mode,
  particleMapUrl,
  progressRef,
  accentColor = "#00E5FF",
  secondaryColor = "#8B5CF6",
  className = "",
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const { preferences } = usePortfolio();

  const reducedMode = Boolean(prefersReduced) || preferences.motion !== "full";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let cancelled = false;
    let isVisible = true;
    let rafId = 0;
    let particles: CompiledParticle[] = [];
    const startTime = performance.now();

    const buildMonogramParticles = (width: number, isConvergence: boolean) => {
      const rawTargets = getMonogramTargets();
      if (rawTargets.length === 0) return [];
      const maxCount = getAdaptiveCount(isConvergence ? 850 : 720, width);
      const step = Math.max(1, Math.floor(rawTargets.length / maxCount));
      const compiled: CompiledParticle[] = [];
      let idx = 0;
      for (let i = 0; i < rawTargets.length && compiled.length < maxCount; i += step) {
        const [tx, ty] = rawTargets[i];
        const angle = deterministicHash(idx, 1) * Math.PI * 2;
        const radius = 0.28 + deterministicHash(idx, 2) * 0.42;
        const streamGroup = idx % 5;
        compiled.push({
          tx,
          ty,
          sx: 0.5 + Math.cos(angle) * radius,
          sy: 0.5 + Math.sin(angle) * radius,
          phase: deterministicHash(idx, 3) * Math.PI * 2,
          orbitAngle: angle,
          orbitRadius: 0.16 + deterministicHash(idx, 4) * 0.24,
          color: isConvergence
            ? CONVERGENCE_PALETTE[streamGroup]
            : idx % 5 === 0
              ? secondaryColor
              : idx % 7 === 0
                ? "#F8FAFC"
                : accentColor,
          size: 1.2 + deterministicHash(idx, 5) * 1.35,
          streamGroup,
        });
        idx++;
      }
      return compiled;
    };

    const loadChapterParticles = async (url: string, width: number) => {
      let raw = particleMapCache.get(url);
      if (!raw) {
        try {
          const res = await fetch(url);
          if (!res.ok) return [];
          const json = (await res.json()) as { points?: RawParticleTuple[] };
          raw = json.points || [];
          particleMapCache.set(url, raw);
        } catch {
          return [];
        }
      }
      if (cancelled) return [];
      const maxCount = getAdaptiveCount(1350, width);
      const step = Math.max(1, Math.floor(raw.length / maxCount));
      const compiled: CompiledParticle[] = [];
      for (let i = 0; i < raw.length && compiled.length < maxCount; i += step) {
        const [tx, ty, cIdx, sz] = raw[i];
        const ang = deterministicHash(i, 11) * Math.PI * 2;
        const dist = 0.12 + deterministicHash(i, 12) * 0.35;
        compiled.push({
          tx,
          ty,
          sx: Math.max(0.02, Math.min(0.98, tx + Math.cos(ang) * dist)),
          sy: Math.max(0.02, Math.min(0.98, ty + Math.sin(ang) * dist + 0.08)),
          phase: deterministicHash(i, 13) * Math.PI * 2,
          orbitAngle: ang,
          orbitRadius: dist,
          color: PALETTE[cIdx] || accentColor,
          size: sz || 1.4,
          streamGroup: i % 5,
        });
      }
      return compiled;
    };

    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      return { w, h };
    };

    const drawStaticFrame = () => {
      const { w, h } = updateCanvasSize();
      ctx.clearRect(0, 0, w, h);
      if (particles.length === 0) return;

      const box = Math.min(w, h) * 0.72;
      const offsetX = (w - box) / 2;
      const offsetY = (h - box) / 2;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const px = mode === "chapter-assembly" ? p.tx * w : offsetX + p.tx * box;
        const py = mode === "chapter-assembly" ? p.ty * h : offsetY + p.ty * box;
        ctx.globalAlpha = mode === "chapter-assembly" ? 0.25 : 0.75;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const renderFrame = (now: number) => {
      if (cancelled) return;
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      const { w, h } = updateCanvasSize();
      ctx.clearRect(0, 0, w, h);

      const elapsed = (now - startTime) / 1000;

      if (mode === "opening-monogram") {
        // State 01 (0-0.6s): center cyan seed particle
        // State 02 (0.6-1.4s): burst & spiral outward
        // State 03 (1.4-2.3s): controlled circular orbit
        // State 04+ (2.3-3.6s): converge into glowing P monogram + ambient halo
        const box = Math.min(w, h) * 0.72;
        const ox = (w - box) / 2;
        const oy = (h - box) / 2;
        const cx = w / 2;
        const cy = h / 2;

        if (elapsed < 0.7) {
          const pulse = 3.5 + Math.sin(elapsed * 8) * 1.5;
          const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, pulse * 6);
          grad.addColorStop(0, "#FFFFFF");
          grad.addColorStop(0.35, accentColor);
          grad.addColorStop(1, "rgba(0, 229, 255, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, pulse * 6, 0, Math.PI * 2);
          ctx.fill();
        }

        const burstT = easeOutCubic((elapsed - 0.35) / 1.0);
        const assembleT = easeOutCubic((elapsed - 1.85) / 1.5);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const orbitSpin = elapsed * 1.15 + p.orbitAngle;
          const orbX = cx + Math.cos(orbitSpin) * p.orbitRadius * box * burstT;
          const orbY = cy + Math.sin(orbitSpin) * p.orbitRadius * box * burstT;

          const targetX = ox + p.tx * box;
          const targetY = oy + p.ty * box;

          const breatheX = Math.sin(elapsed * 1.4 + p.phase) * 1.5 * assembleT;
          const breatheY = Math.cos(elapsed * 1.2 + p.phase) * 1.5 * assembleT;

          const px = orbX + (targetX - orbX) * assembleT + breatheX;
          const py = orbY + (targetY - orbY) * assembleT + breatheY;

          ctx.globalAlpha = Math.min(0.95, 0.25 + burstT * 0.65);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, p.size * (0.85 + 0.25 * assembleT), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else if (mode === "chapter-assembly") {
        const progress = progressRef ? progressRef.current : 0.65;
        // 0..0.22 approach, 0.22..0.55 assembly, 0.55..0.78 revelation, 0.78..1.0 connection
        const assembleT = easeOutCubic((progress - 0.12) / 0.44);
        const connectT = Math.max(0, Math.min(1, (progress - 0.76) / 0.24));
        const fadeOutParticles = progress > 0.52 ? Math.max(0.24, 1 - (progress - 0.52) * 1.35) : 1;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const driftX = Math.sin(elapsed * 1.1 + p.phase) * (1 - assembleT) * 14;
          const driftY = Math.cos(elapsed * 0.9 + p.phase) * (1 - assembleT) * 14;

          let px = (p.sx + (p.tx - p.sx) * assembleT) * w + driftX;
          let py = (p.sy + (p.ty - p.sy) * assembleT) * h + driftY;

          // Connection stage: outer particles flow downward toward the center spine
          if (connectT > 0 && i % 4 === 0) {
            const spineX = w * 0.5 + Math.sin(elapsed * 3 + p.phase) * 14 * (1 - connectT);
            const spineY = py + (h * 1.04 - py) * connectT;
            px = px + (spineX - px) * connectT;
            py = spineY;
          }

          const alpha =
            Math.min(1, 0.2 + progress * 2.2) *
            (i % 4 === 0 && connectT > 0 ? 0.85 : fadeOutParticles);
          ctx.globalAlpha = Math.max(0.08, alpha);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else if (mode === "convergence-monogram") {
        const progress = progressRef ? progressRef.current : 0.85;
        const convergeT = easeOutCubic((progress - 0.08) / 0.65);
        const box = Math.min(w, h) * 0.72;
        const ox = (w - box) / 2;
        const oy = (h - box) / 2;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const streamAngle = (p.streamGroup / 5) * Math.PI * 2 + elapsed * 0.15;
          const startX = w * 0.5 + Math.cos(streamAngle) * (w * 0.44);
          const startY = h * 0.5 + Math.sin(streamAngle) * (h * 0.42);

          const swirl = (1 - convergeT) * 0.9;
          const curAngle = streamAngle + swirl;
          const radiusScale = 1 - convergeT;
          const midX = w * 0.5 + Math.cos(curAngle) * (startX - w * 0.5) * radiusScale;
          const midY = h * 0.5 + Math.sin(curAngle) * (startY - h * 0.5) * radiusScale;

          const targetX = ox + p.tx * box;
          const targetY = oy + p.ty * box;

          const px = midX + (targetX - midX) * convergeT + Math.sin(elapsed * 1.6 + p.phase) * 1.4;
          const py = midY + (targetY - midY) * convergeT + Math.cos(elapsed * 1.4 + p.phase) * 1.4;

          ctx.globalAlpha = 0.35 + convergeT * 0.6;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (cancelled || reducedMode) {
        drawStaticFrame();
        return;
      }
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const init = async () => {
      const { w } = updateCanvasSize();
      if (mode === "chapter-assembly" && particleMapUrl) {
        particles = await loadChapterParticles(particleMapUrl, w);
      } else {
        particles = buildMonogramParticles(w, mode === "convergence-monogram");
      }
      if (!cancelled) {
        startLoop();
      }
    };

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              isVisible = Boolean(entry?.isIntersecting);
              if (isVisible && !reducedMode) {
                startLoop();
              } else if (!isVisible && rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
              }
            },
            { threshold: 0.02 }
          )
        : null;

    if (intersectionObserver) {
      intersectionObserver.observe(canvas);
    }

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            if (reducedMode) drawStaticFrame();
          })
        : null;
    if (resizeObserver) {
      resizeObserver.observe(canvas);
    }

    const onVisibilityChange = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && isVisible && !reducedMode) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    void init();

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [mode, particleMapUrl, progressRef, accentColor, secondaryColor, reducedMode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-particle-canvas={mode}
      className={`pointer-events-none block w-full h-full ${className}`}
    />
  );
}
