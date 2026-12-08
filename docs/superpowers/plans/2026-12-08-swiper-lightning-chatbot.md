# Cinematic Swiper, Fly-In Star & Lightning Cards, and AI Project-Search Chatbot Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add site-wide off-screen fly-in scroll animations with star & lightning trails attached to cards, interactive 3D Swiper showcases (`swiper`), and a hybrid AI + full-portfolio project-search chatbot with clickable visual result cards.

**Architecture:** Build a composable motion toolkit in `src/components/motion/` (`FlyInCard`, `StarLightningCard`, `CinematicSwiper`) paired with CSS lightning/star keyframes in `src/app/globals.css`, roll it out across Home (`HomeDirectoryHub`, `SmartProjectFinder`), `/ux` (`ProjectShowcase`), `/motion` (`MotionLab`), and `/gallery` & `/gallery/[slug]` (`GalleryCategoryClient`), and upgrade `FloatingAssistant` via a unified `src/lib/portfolioSearch.ts` catalog + dynamic `/api/ai` route with instant local fallback.

**Tech Stack:** Next.js 16.2.9, React 19, TypeScript 5, Tailwind CSS 4, Framer Motion 12, Swiper (`swiper`), Lucide Icons, Playwright (`@playwright/test`).

## Global Constraints

- Every animation must honor `prefers-reduced-motion` and `usePortfolio().preferences.motion` (`"full" | "subtle" | "off"`), rendering immediately without off-screen displacement or particle loops when reduced/off.
- Off-screen fly-in wrappers must never cause horizontal document overflow (`overflow-x-clip`) across `375px`, `768px`, `1280px`, and `1440px` viewports.
- Card star/lightning effects must use GPU-friendly transforms, opacity, and lightweight SVG stroke animations (`<= 8` star/spark nodes per active card).
- `searchPortfolio()` must execute 100% client-side with zero network dependency; `/api/ai` enhances responses when available and falls back gracefully when offline or statically exported.
- All existing grid routes, deep links (`/ux?project=...`, `/gallery/[slug]?item=...`), and shortlist actions must remain intact.

---

### Task 1: Install `swiper` & Add Star/Lightning CSS Keyframes

**Files:**
- Modify: `package.json`
- Modify: `src/app/globals.css` (append at bottom)

**Interfaces:**
- Produces: Installed `swiper` npm package + CSS classes `.star-lightning-spark`, `.lightning-arc-path`, `.swiper-cinematic` in `src/app/globals.css`.

- [ ] **Step 1: Install `swiper`**

Run:
```powershell
cmd /c "npm install swiper"
```
Expected: `package.json` updated with `"swiper": "^11..."` (or latest) and `package-lock.json` updated.

- [ ] **Step 2: Add GPU-accelerated star/lightning & Swiper styling in `src/app/globals.css`**

Append to the end of `src/app/globals.css`:

```css
/* ==========================================================================
   CINEMATIC STAR & LIGHTNING CARD TRAIL + SWIPER OVERRIDES
   ========================================================================== */
@keyframes lightningFlash {
  0% {
    stroke-dashoffset: 320;
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  65% {
    stroke-dashoffset: 0;
    opacity: 0.95;
  }
  100% {
    stroke-dashoffset: -120;
    opacity: 0;
  }
}

@keyframes starSparkDrift {
  0% {
    transform: translate3d(0, 0, 0) scale(0.4) rotate(0deg);
    opacity: 0;
  }
  25% {
    opacity: 1;
  }
  100% {
    transform: translate3d(var(--spark-x, 18px), var(--spark-y, -22px), 0) scale(1.1) rotate(90deg);
    opacity: 0;
  }
}

.lightning-arc-active {
  stroke-dasharray: 320;
  animation: lightningFlash 0.95s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.star-spark-particle {
  animation: starSparkDrift var(--spark-dur, 1.3s) ease-out infinite;
  animation-delay: var(--spark-delay, 0s);
  will-change: transform, opacity;
}

.swiper-cinematic .swiper-pagination-bullet {
  background: rgba(148, 163, 184, 0.55);
  opacity: 1;
  transition: transform 0.25s ease, background-color 0.25s ease;
}

.swiper-cinematic .swiper-pagination-bullet-active {
  background: #00e5ff;
  transform: scale(1.35);
  box-shadow: 0 0 10px rgba(0, 229, 255, 0.7);
}
```

- [ ] **Step 3: Verify TypeScript and CSS lint/build readiness**

Run:
```powershell
cmd /c "npx tsc --noEmit"
```
Expected: Exit code 0.

- [ ] **Step 4: Commit**

```powershell
git add package.json package-lock.json src/app/globals.css
git commit -m "chore: install swiper and add star/lightning trail keyframes"
```

---

### Task 2: Build `FlyInCard` and `StarLightningCard` Motion Primitives

**Files:**
- Create: `src/components/motion/FlyInCard.tsx`
- Create: `src/components/motion/StarLightningCard.tsx`

**Interfaces:**
- Consumes: `usePortfolio().preferences.motion` from `src/components/PortfolioContext.tsx`
- Produces:
  - `export type FlyInDirection = "left" | "right" | "diagonal-left" | "diagonal-right" | "bottom" | "auto";`
  - `export default function FlyInCard({ children, index = 0, direction = "auto", delay, className = "", onArrive }: FlyInCardProps)`
  - `export type LightningAccent = "cyan" | "gold" | "violet" | "pink" | "emerald";`
  - `export default function StarLightningCard({ children, className = "", accent = "cyan", activeFlash = false, maxTilt = 5, disableTilt = false }: StarLightningCardProps)`

- [ ] **Step 1: Create `src/components/motion/FlyInCard.tsx`**

```tsx
"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePortfolio } from "@/components/PortfolioContext";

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
  const { preferences } = usePortfolio();
  const [arrived, setArrived] = useState(false);

  const motionDisabled = prefersReduced || preferences.motion === "off";
  const resolvedDir: Exclude<FlyInDirection, "auto"> =
    direction === "auto" ? AUTO_SEQUENCE[index % AUTO_SEQUENCE.length] : direction;

  if (motionDisabled) {
    return (
      <div data-fly-in="static" className={className}>
        {children}
      </div>
    );
  }

  const subtle = preferences.motion === "subtle";
  const offset = subtle
    ? { x: 0, y: 24, rotateZ: 0, rotateY: 0, scale: 0.98 }
    : resolveInitialOffset(resolvedDir);
  const staggerDelay = delay ?? Math.min((index % 6) * 0.07, 0.35);

  return (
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
        if (!arrived) {
          setArrived(true);
          onArrive?.();
        }
      }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 2: Create `src/components/motion/StarLightningCard.tsx`**

```tsx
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
  const { preferences } = usePortfolio();
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const fxDisabled = prefersReduced || preferences.motion === "off";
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

  const showTrail = !fxDisabled && (hovered || activeFlash);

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
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover/sl:opacity-100 transition-opacity duration-300 z-10"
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
            showTrail ? "opacity-100" : "opacity-0 group-hover/sl:opacity-100"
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
            showTrail ? "opacity-100" : "opacity-0 group-hover/sl:opacity-100"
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
```

- [ ] **Step 3: Verify TypeScript compiles cleanly**

Run:
```powershell
cmd /c "npx tsc --noEmit"
```
Expected: Exit code 0.

- [ ] **Step 4: Commit**

```powershell
git add src/components/motion/FlyInCard.tsx src/components/motion/StarLightningCard.tsx
git commit -m "feat(motion): add FlyInCard directional scroll reveal and StarLightningCard trail wrapper"
```

---

### Task 3: Build `CinematicSwiper` Component

**Files:**
- Create: `src/components/motion/CinematicSwiper.tsx`

**Interfaces:**
- Consumes: `swiper/react`, `swiper/modules`, `usePortfolio().preferences.motion`
- Produces:
  - `export interface CinematicSwiperProps<T>`
  - `export default function CinematicSwiper<T>({ items, renderSlide, keyExtractor, variant = "coverflow", autoplay = false, className = "", onSlideChange, ariaLabel = "Interactive project carousel" }: CinematicSwiperProps<T>)`

- [ ] **Step 1: Create `src/components/motion/CinematicSwiper.tsx`**

```tsx
"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import {
  EffectCoverflow,
  EffectCards,
  Navigation,
  Pagination,
  Autoplay,
  Keyboard,
  A11y,
} from "swiper/modules";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { usePortfolio } from "@/components/PortfolioContext";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-cards";
import "swiper/css/pagination";

export interface CinematicSwiperProps<T> {
  items: T[];
  renderSlide: (item: T, index: number, isActive: boolean) => React.ReactNode;
  keyExtractor: (item: T, index: number) => string;
  variant?: "coverflow" | "cards";
  autoplay?: boolean;
  className?: string;
  onSlideChange?: (index: number) => void;
  ariaLabel?: string;
}

export default function CinematicSwiper<T>({
  items,
  renderSlide,
  keyExtractor,
  variant = "coverflow",
  autoplay = false,
  className = "",
  onSlideChange,
  ariaLabel = "Interactive project carousel",
}: CinematicSwiperProps<T>) {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const { preferences } = usePortfolio();

  const reduceMotion = prefersReduced || preferences.motion === "off";
  const isCards = variant === "cards";

  if (items.length === 0) return null;

  return (
    <div
      data-cinematic-swiper={variant}
      aria-label={ariaLabel}
      className={`relative swiper-cinematic ${className}`}
    >
      {/* Top status & custom navigation controls */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            3D {isCards ? "Deck" : "Coverflow"} • Slide {activeIndex + 1} / {items.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-full border border-gray-300 dark:border-[#2A3441] bg-white/90 dark:bg-[#111827]/90 hover:border-[#00E5FF] text-[#0A0F1D] dark:text-white flex items-center justify-center transition-all cursor-pointer shadow-sm"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next slide"
            className="w-9 h-9 rounded-full border border-gray-300 dark:border-[#2A3441] bg-white/90 dark:bg-[#111827]/90 hover:border-[#00E5FF] text-[#0A0F1D] dark:text-white flex items-center justify-center transition-all cursor-pointer shadow-sm"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <Swiper
        modules={[EffectCoverflow, EffectCards, Navigation, Pagination, Autoplay, Keyboard, A11y]}
        onSwiper={(sw) => {
          swiperRef.current = sw;
        }}
        onSlideChange={(sw) => {
          setActiveIndex(sw.realIndex);
          onSlideChange?.(sw.realIndex);
        }}
        effect={reduceMotion ? "slide" : isCards ? "cards" : "coverflow"}
        grabCursor
        centeredSlides={!isCards}
        slidesPerView={isCards ? 1 : "auto"}
        spaceBetween={isCards ? 0 : 24}
        keyboard={{ enabled: true }}
        pagination={{ clickable: true }}
        autoplay={
          autoplay && !reduceMotion
            ? { delay: 3800, disableOnInteraction: true, pauseOnMouseEnter: true }
            : false
        }
        coverflowEffect={{
          rotate: 20,
          stretch: 0,
          depth: 130,
          modifier: 1.15,
          slideShadows: false,
        }}
        cardsEffect={{
          perSlideOffset: 8,
          perSlideRotate: 3,
          rotate: true,
          slideShadows: false,
        }}
        className="!pb-12 !overflow-visible"
      >
        {items.map((item, idx) => (
          <SwiperSlide
            key={keyExtractor(item, idx)}
            className={isCards ? "!w-full max-w-md mx-auto" : "!w-[85%] sm:!w-[420px] lg:!w-[480px]"}
          >
            {renderSlide(item, idx, idx === activeIndex)}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles cleanly**

Run:
```powershell
cmd /c "npx tsc --noEmit"
```
Expected: Exit code 0.

- [ ] **Step 3: Commit**

```powershell
git add src/components/motion/CinematicSwiper.tsx
git commit -m "feat(motion): add CinematicSwiper 3D Coverflow and Deck carousel component"
```

---

### Task 4: Wire Fly-In, Star & Lightning Cards, and 3D Swiper Into Home (`HomeDirectoryHub` & `SmartProjectFinder`)

**Files:**
- Modify: `src/components/HomeDirectoryHub.tsx:1-415`
- Modify: `src/components/SmartProjectFinder.tsx:1-386`

**Interfaces:**
- Consumes: `FlyInCard`, `StarLightningCard`, `CinematicSwiper` from `@/components/motion/*`

- [ ] **Step 1: Upgrade `HomeDirectoryHub.tsx`**

In `src/components/HomeDirectoryHub.tsx`:
- Import `useState` from `"react"`, `FlyInCard` from `"@/components/motion/FlyInCard"`, `StarLightningCard` from `"@/components/motion/StarLightningCard"`, and `CinematicSwiper` from `"@/components/motion/CinematicSwiper"`.
- Add `const [uxViewMode, setUxViewMode] = useState<"grid" | "swiper">("grid");` and `const [disciplineViewMode, setDisciplineViewMode] = useState<"grid" | "swiper">("swiper");` (so users immediately see a live 3D Swiper on Home *and* can toggle between Grid and 3D Swiper in both sections!).
- Add a Grid / 3D Swiper toggle button group in both the **Selected UI/UX Work** header and **Explore All Disciplines** header.
- Wrap every flagship card (`FEATURED_UX_FLAGSHIPS`) and every discipline card (`creativeDisciplines`) inside `<FlyInCard index={idx}>` + `<StarLightningCard accent={...} activeFlash={...}>` (keeping the shortlist Save button and `<Link>` behavior unchanged).
- Also add `overflow-x-clip` on the outer `HomeDirectoryHub` wrapper `<div className="... overflow-x-clip">`.

- [ ] **Step 2: Upgrade `SmartProjectFinder.tsx`**

In `src/components/SmartProjectFinder.tsx`:
- Import `FlyInCard` from `"@/components/motion/FlyInCard"` and `StarLightningCard` from `"@/components/motion/StarLightningCard"`.
- Wrap each recommendation card in `recommendations.map((item, idx) => ...)` with `<FlyInCard key={`${selectedTrackId}-${item.id}`} index={idx}>` and `<StarLightningCard accent="cyan" className="h-full rounded-2xl">` (note keying by `selectedTrackId` re-runs the directional fly-in + lightning flash when the user switches tracks!).
- Add `overflow-x-clip` to the `<section>`.

- [ ] **Step 3: Verify TypeScript compiles cleanly**

Run:
```powershell
cmd /c "npx tsc --noEmit"
```
Expected: Exit code 0.

- [ ] **Step 4: Commit**

```powershell
git add src/components/HomeDirectoryHub.tsx src/components/SmartProjectFinder.tsx
git commit -m "feat(home): add off-screen fly-in, star-lightning trails, and 3D Swiper decks to Home"
```

---

### Task 5: Roll Out Fly-In, Star & Lightning Cards, and 3D Swipers Across `/ux`, `/motion`, and `/gallery`

**Files:**
- Modify: `src/components/ProjectShowcase.tsx` (lines 1-45 and lines 985-1285)
- Modify: `src/components/MotionLab.tsx` (lines 1-95 and grid cards section)
- Modify: `src/app/gallery/page.tsx` (lines 1-166)
- Modify: `src/components/GalleryCategoryClient.tsx` (lines 1-60 and lines 320-520)

**Interfaces:**
- Consumes: `FlyInCard`, `StarLightningCard`, `CinematicSwiper` from `@/components/motion/*`

- [ ] **Step 1: Upgrade `src/components/ProjectShowcase.tsx` (`/ux`)**

- Import `FlyInCard`, `StarLightningCard`, `CinematicSwiper`.
- Above the Filtered Grid (`line 998`), render a `<CinematicSwiper>` spotlight of `filteredProjects` (clicking any slide opens `UXCaseStudyModal` or `selectedVideoProject` identically to the grid card).
- Wrap each card in `filteredProjects.map((p, idx) => ...)` with `<FlyInCard key={p.title} index={idx}>` + `<StarLightningCard accent="cyan" className="h-full rounded-2xl">`.

- [ ] **Step 2: Upgrade `src/components/MotionLab.tsx` (`/motion`)**

- Import `FlyInCard`, `StarLightningCard`, `CinematicSwiper`.
- Add a `<CinematicSwiper items={motionProjects} variant="coverflow" ... />` reel switcher synced with `activeProjectIdx` and `openVideoPlayer`.
- Wrap each reel card in the grid with `<FlyInCard index={idx}>` + `<StarLightningCard accent="pink" className="h-full rounded-2xl">`.

- [ ] **Step 3: Upgrade `src/app/gallery/page.tsx` & `src/components/GalleryCategoryClient.tsx` (`/gallery` & `/gallery/[slug]`)**

- In `src/app/gallery/page.tsx`: wrap each category card in `filteredCategories.map((cat, idx) => ...)` with `<FlyInCard key={cat.id} index={idx}>` + `<StarLightningCard accent="gold" className="h-full rounded-3xl">`.
- In `src/components/GalleryCategoryClient.tsx`:
  - Render a `<CinematicSwiper items={filteredItems.slice(0, 10)} variant="coverflow" ... />` "Curated Room Highlights" strip above the main artwork grid that opens `CinematicCategoryGalleryModal` at the clicked index.
  - Wrap each artwork card in the main grid with `<FlyInCard key={item.id} index={idx}>` + `<StarLightningCard accent="violet" className="h-full rounded-2xl">`.

- [ ] **Step 4: Verify TypeScript compiles cleanly**

Run:
```powershell
cmd /c "npx tsc --noEmit"
```
Expected: Exit code 0.

- [ ] **Step 5: Commit**

```powershell
git add src/components/ProjectShowcase.tsx src/components/MotionLab.tsx src/app/gallery/page.tsx src/components/GalleryCategoryClient.tsx
git commit -m "feat(spokes): add FlyInCard, StarLightningCard, and CinematicSwiper across UX, Motion, and Gallery routes"
```

---

### Task 6: Build Unified `portfolioSearch.ts` Engine & Enable Dynamic `/api/ai` Route

**Files:**
- Create: `src/lib/portfolioSearch.ts`
- Modify: `src/app/api/ai/route.ts:1-15`

**Interfaces:**
- Consumes: `uxProjectsList` from `@/data/uxProjects`, `CREATIVE_CATEGORIES` from `@/data/gallery/categories`
- Produces:
  - `export type SearchCategoryFilter = "all" | "product" | "artwork" | "creative_category" | "motion" | "lab";`
  - `export interface PortfolioSearchResult { id: string; title: string; subtitle: string; category: Exclude<SearchCategoryFilter, "all">; categoryBadge: string; description: string; image: string; href: string; tools: string[]; tags: string[]; shortlistId?: string; }`
  - `export function getAllPortfolioItems(): PortfolioSearchResult[]`
  - `export function searchPortfolio(query: string, filter?: SearchCategoryFilter, limit?: number): PortfolioSearchResult[]`

- [ ] **Step 1: Create `src/lib/portfolioSearch.ts`**

Implement `getAllPortfolioItems()` indexing:
1. All `uxProjectsList` entries (`href: /ux?project=${p.id}`, `shortlistId: ux-${p.id}`, `image: p.thumbnail || p.heroImage`, `tools: p.caseStudy?.tools || []`).
2. All `CREATIVE_CATEGORIES` exhibition rooms (`href: /gallery/${cat.id}`, `shortlistId: gal-${cat.id}`, `image: cat.coverImage`).
3. Every individual artwork across `CREATIVE_CATEGORIES` (`href: /gallery/${cat.id}?item=${item.id}`, `image: item.image`, `tools: item.tools || []`).
4. All 10 Motion & VFX projects (`href: /motion`, `image` mapped to `/images/*_thumbnail.*` or `/images/hero-showreel.jpg`).
5. Core Portfolio Sections (`/journey`, `/about`, `/experiments`, `/recruiter`, `/contact`, `/photoshop`).

Implement `searchPortfolio(query, filter = "all", limit = 6)` with weighted scoring:
- Exact / prefix title match (`+20`), partial title match (`+12`), tool/tag/discipline match (`+8`), description match (`+4`), and synonym expansion (`fintech -> tradex`, `trading -> tradex`, `astro -> deepastro`, `pos -> veronixx`, `store -> veronixx`, `poster -> posters`, `trailer -> motion`, `vfx -> motion`, `brand -> branding logos`, `journey -> journey`, `resume -> recruiter`).
- When `query` is empty, return curated flagship results matching `filter`.

- [ ] **Step 2: Update `src/app/api/ai/route.ts` for live Vercel `POST` execution**

Remove `export const dynamic = "force-static";` (or set `export const dynamic = "force-dynamic";`) in `src/app/api/ai/route.ts` so `POST /api/ai` runs dynamically on Vercel when AI credentials are configured, while `GET /api/ai` continues reporting AI health.

- [ ] **Step 3: Verify TypeScript compiles cleanly**

Run:
```powershell
cmd /c "npx tsc --noEmit"
```
Expected: Exit code 0.

- [ ] **Step 4: Commit**

```powershell
git add src/lib/portfolioSearch.ts src/app/api/ai/route.ts
git commit -m "feat(search): add unified portfolioSearch engine and enable dynamic /api/ai route"
```

---

### Task 7: Upgrade `FloatingAssistant` Into a Cool Hybrid AI Project-Search Chatbot

**Files:**
- Modify: `src/components/FloatingAssistant.tsx:1-322`

**Interfaces:**
- Consumes: `searchPortfolio`, `PortfolioSearchResult`, `SearchCategoryFilter` from `@/lib/portfolioSearch`, `usePortfolio` shortlist helpers, `POST /api/ai`
- Produces: Upgraded `FloatingAssistant` supporting:
  - Category filter chips (`All`, `UI/UX`, `Posters & Art`, `Galleries`, `Motion & VFX`, `Sections`)
  - Live instant project search + conversational AI synthesis (with deterministic local fallback if `/api/ai` returns non-200 or network error)
  - Clickable visual project result cards inside bot messages (thumbnail, badge, tools, **Open** route navigation, and **Save** shortlist toggle)
  - Keyboard shortcut `Ctrl+/` or `⌘/` to toggle the chatbot drawer, plus `Escape` to close.

- [ ] **Step 1: Refactor `src/components/FloatingAssistant.tsx`**

Implement:
- `Message` interface with optional `results?: PortfolioSearchResult[]` and `poweredBy?: "ai" | "local"`.
- Star & lightning themed electric header (`PS AI Search Concierge`), animated floating orb button with subtle lightning/spark badge, and responsive drawer (`w-[calc(100vw-2rem)] sm:w-[410px] h-[560px] max-h-[82vh]`).
- `handleSendMessage(text: string)`:
  1. Immediately runs `searchPortfolio(text, activeFilter, 5)`.
  2. Handles special commands (`recruiter mode`, `resume`, `clear`) cleanly.
  3. Attempts `fetch("/api/ai", { method: "POST", ... })` with a 5-second `AbortController` timeout and compact matched project titles/descriptions as system context.
  4. If `/api/ai` returns `{ success: true, content }`, displays the AI reply alongside the clickable `results` cards; otherwise builds a crisp deterministic local response summarizing the matched projects (or skills/education/contact info) alongside the clickable `results` cards.
- Render each `PortfolioSearchResult` as a compact horizontal card inside the message bubble with thumbnail (`<img>` / Next `<Image>`), category badge, tool pills, `Open` button (`router.push(item.href)`), and `Save` button (`toggleShortlist(item.shortlistId)`).

- [ ] **Step 2: Verify TypeScript compiles cleanly**

Run:
```powershell
cmd /c "npx tsc --noEmit"
```
Expected: Exit code 0.

- [ ] **Step 3: Commit**

```powershell
git add src/components/FloatingAssistant.tsx
git commit -m "feat(chatbot): upgrade FloatingAssistant to hybrid AI + full-portfolio visual search"
```

---

### Task 8: Playwright E2E Verification, Build & Lint Check

**Files:**
- Create: `tests/swiper-lightning-chatbot.spec.ts`

- [ ] **Step 1: Write Playwright test `tests/swiper-lightning-chatbot.spec.ts`**

```ts
import { test, expect } from "@playwright/test";

test.describe("Cinematic Swiper, Star/Lightning Cards & AI Project Search Chatbot", () => {
  test("Home renders FlyInCard, StarLightningCard, and 3D Swiper without horizontal overflow", async ({ page }) => {
    await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

    // Verify no horizontal overflow on desktop
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);

    // Scroll down to trigger FlyInCard and StarLightningCard sections
    await page.locator("#work").scrollIntoViewIfNeeded();
    await expect(page.locator("[data-star-lightning='true']").first()).toBeVisible();
    await expect(page.locator("[data-fly-in]").first()).toBeVisible();

    // Verify 3D Swiper renders on Home and advances slides
    const swiper = page.locator("[data-cinematic-swiper]").first();
    await swiper.scrollIntoViewIfNeeded();
    await expect(swiper).toBeVisible();
    await swiper.getByRole("button", { name: "Next slide" }).click();
  });

  test("Chatbot searches UX, Posters, and Motion projects with clickable result cards", async ({ page }) => {
    await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

    await page.getByRole("button", { name: "Open AI Assistant" }).click();
    const dialog = page.getByRole("dialog", { name: /PS AI/i });
    await expect(dialog).toBeVisible();

    const input = dialog.getByPlaceholder(/search any project/i);
    await input.fill("DeepAstro");
    await input.press("Enter");

    await expect(dialog.getByText(/DeepAstro/i).first()).toBeVisible({ timeout: 8000 });
    await expect(dialog.getByRole("link", { name: /open/i }).first()).toBeVisible();

    // Search movie posters
    await input.fill("movie poster");
    await input.press("Enter");
    await expect(dialog.getByText(/Movie Posters/i).first()).toBeVisible({ timeout: 8000 });
  });

  test("Spoke pages (/ux, /motion, /gallery/posters) render Swipers and StarLightning cards", async ({ page }) => {
    for (const route of ["/ux", "/motion", "/gallery/posters"]) {
      await page.goto(`http://localhost:3000${route}`, { waitUntil: "networkidle" });
      await expect(page.locator("[data-star-lightning='true']").first()).toBeVisible();
      await expect(page.locator("[data-cinematic-swiper]").first()).toBeVisible();
    }
  });
});
```

- [ ] **Step 2: Run typecheck, lint, and production build**

Run:
```powershell
cmd /c "npx tsc --noEmit"
cmd /c "npm run lint"
cmd /c "npm run build"
```
Expected: All three exit with code 0.

- [ ] **Step 3: Run Playwright verification against local server**

Start `npm run start` as background daemon, run `cmd /c "npx playwright test tests/swiper-lightning-chatbot.spec.ts"`, then stop server.
Expected: All 3 Playwright test specs pass cleanly.

- [ ] **Step 4: Commit tests**

```powershell
git add tests/swiper-lightning-chatbot.spec.ts
git commit -m "test(e2e): verify FlyInCard, StarLightningCard, CinematicSwiper, and AI search chatbot"
```

---

## Spec Coverage Self-Review
1. **Off-Screen Fly-In Scroll Engine (`FlyInCard`)**: Covered by Task 2 + wired into Tasks 4 & 5.
2. **Star & Lightning Trail Card Wrapper (`StarLightningCard`)**: Covered by Task 1 (keyframes) + Task 2 + wired into Tasks 4 & 5.
3. **3D Coverflow & Card-Deck Swipers (`CinematicSwiper`)**: Covered by Task 1 (`swiper` install) + Task 3 + wired into Tasks 4 & 5.
4. **Hybrid AI Project-Search Chatbot**: Covered by Task 6 (`portfolioSearch.ts` + `/api/ai`) + Task 7 (`FloatingAssistant.tsx`).
5. **Verification & Accessibility/Overflow Constraints**: Covered by Global Constraints + Task 8 Playwright E2E + `tsc` + `lint` + `build`.
