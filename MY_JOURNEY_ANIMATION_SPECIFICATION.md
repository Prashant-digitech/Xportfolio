# XPortfolio — My Journey Animation Specification

## 1. Animation Architecture

All motion on `/journey` uses the repository's existing `framer-motion` + CSS transition primitives without introducing any extra animation framework.

- **Zero Wheel Hijacking:** Native browser scrolling is preserved across all viewports.
- **Reduced Motion Compliance:** Every animated component checks `useReducedMotion()` from `framer-motion`. When `prefers-reduced-motion: reduce` is enabled, parallax/ambient pulses and path drawing transitions are disabled, and all hero and chapter elements render immediately visible.

---

## 2. Implemented Animation Patterns

| ID | Mechanism | Component | Behavior & Timing |
| :--- | :--- | :--- | :--- |
| **ANIM 01 — Hero Reveal** | Framer Motion `initial` -> `animate` (`0.55s` typography, `0.9s` mountain illustration) + subtle ambient path glow pulse | `JourneyHero.tsx` | Immediate readable first paint (`opacity: 0.96 -> 1`), zero blocking splash or intro delay |
| **ANIM 02 — Luminous Journey Path** | Native `scroll` listener + SVG `strokeDasharray` / `strokeDashoffset` + `IntersectionObserver` chapter tracking | `JourneyProgress.tsx` & `JourneyPageClient.tsx` | Path illuminates proportionally (`0–100%`) as user scrolls; completed nodes stay lit in Electric Blue, active node glows in Cyan, future nodes remain subdued |
| **ANIM 03 — Chapter Reveal** | Framer Motion `whileInView` (`viewport={{ once: true, margin: "-80px" }}`, `0.55s`) | `JourneyChapterCard.tsx` | Each chapter animates once on entry without repeated scroll flickering |
| **ANIM 04 — Illustration Micro-Reveal** | `JourneyIllustration.tsx` (`0.7s` subtle scale `0.985 -> 1` + controlled cyan edge gradient) | `JourneyIllustration.tsx` | Artworks remain crisp and balanced as static SVGs when motion is reduced |
| **ANIM 05 — Chapter Transitions** | Smooth anchor `scrollIntoView({ behavior: "smooth" })` with `manualScrollUntilRef` (`900ms`) | `JourneyPageClient.tsx` & `JourneyChapterNavigation.tsx` | Prevents `IntersectionObserver` flicker during smooth jump between chapters |
| **ANIM 06 — Credential Interactions** | Expandable `Details` drawer + accessible Preview Modal (`Escape` close + focus restore) | `JourneyCredentialArchive.tsx` & `JourneyPageClient.tsx` | Crisp hover border illumination with zero distracting 3D card-flip distortion |
| **ANIM 07 — Final Summit CTA** | `whileInView` controlled fade-up (`0.5s`) + `Top` quick-return button | `JourneyFinalCTA.tsx` | Clean emotional closing section leading directly to `/contact` and `/resume.pdf` |
