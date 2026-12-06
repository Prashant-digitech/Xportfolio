# XPortfolio 4.0 — Layered Visual Design System

**Palette Preservation (100% Aligned):**
- Base Canvas: `#06070A` (Dark) / `#FAFAF7` (Light)
- Secondary Surface: `#111827`
- Card Surface: `#1A1F2B`
- Primary Text: `#F8FAFC` (Dark) / `#0A0F1D` (Light)
- Secondary Text: `#94A3B8` (Dark) / `#1E293B` (Light)
- Structural Hairline / Divider: `#2A3441`
- Primary Accent: `#00E5FF`
- Secondary Accent: `#3B82F6`
- Typography: Headings `--font-heading` (Satoshi / Outfit geometric display), Body `--font-geist` (Geist), Interface Labels `--font-inter` (Inter), Monospace Telemetry `--font-geist-mono`.

---

## 6-Layer Background System Architecture

| Layer | Implementation | Accessibility & Performance Guardrail |
| :---: | :--- | :--- |
| **Layer 1 — Tonal Base** | `#06070A` radial subtle elevation (`--bg-radial-base`) | Zero visual noise under body copy. |
| **Layer 2 — Atmospheric Light** | Low-opacity `#00E5FF` (`3.5%`) & `#3B82F6` (`4%`) directional glows | High contrast preserved on center typography regions. |
| **Layer 3 — Lightweight Particles** | `BackgroundParticles.tsx` with `IntersectionObserver` + `data-motion` pause | Automatically disables when `prefers-reduced-motion` or `visualFx="optimized"`. |
| **Layer 4 — Constellation Network** | Canvas / SVG lines localized to `PortfolioConstellation` & `CreativeDNA` (`SkillUniverse`) | Never rendered behind prose articles; keyboard-navigable node list fallback. |
| **Layer 5 — Editorial Grain Texture** | Pure CSS subtle micro-dot SVG data URI (`opacity: 0.025`) in `globals.css` | Zero large raster downloads; never reduces contrast. |
| **Layer 6 — Atmosphere Modes** | CSS `[data-atmosphere="universe" \| "editorial" \| "darkroom" \| "cinema" \| "executive" \| "playground"]` applied cleanly per route | Consistent tokens with subtle domain tone shifts. |
