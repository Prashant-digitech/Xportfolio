# XPortfolio — My Journey Accessibility Report

**Target Standard:** WCAG 2.2 Level AA  
**Verified Route:** `/journey`  
**Audit Date:** 2026-12-06

---

## 1. Accessibility Implementation Checklist

| Criterion | Implementation Details | Verification Status |
| :--- | :--- | :--- |
| **Semantic Landmarks** | `<main>` inherited from `SiteChrome`; distinct `<section aria-labelledby=...>`, `<nav aria-label="Journey Chapter Navigation">`, `<article>` chapter cards, and `role="progressbar"` | Verified |
| **Keyboard Access & Focus** | All chapter tabs, filter buttons, `Details`/`Preview` triggers, `Previous`/`Next Chapter` links, and `Top` button are native `<button>` or `<a>` elements with `:focus-visible` ring styling | Verified |
| **Modal Focus Management** | Certificate preview modal in `JourneyPageClient.tsx` moves focus into the close button on open, closes on `Escape` or backdrop click, locks body scroll cleanly, and restores focus to the triggering element on close | Verified (Playwright `Escape` close test passed) |
| **SVG Descriptions** | Every SVG in `public/illustrations/journey/` includes `role="img"`, `aria-labelledby`, `<title>`, and `<desc>`; `<Image>` instances also provide descriptive `alt` attributes | Verified |
| **Reduced Motion** | `useReducedMotion()` disables ambient path pulses, scale transitions, and `strokeDashoffset` transitions; verified in Chromium with `reducedMotion: "reduce"` | Verified (Playwright reduced-motion test passed) |
| **Touch Targets** | Interactive controls enforce `min-h-[36px]` to `min-h-[44px]` across chapter tabs, filters, and hero CTAs | Verified |
| **Color Contrast** | Preserves XPortfolio AA/AAA high-contrast pairs (`#F8FAFC` / `#CBD5E1` on `#06070A` & `#111827`; `#0A0F1D` / `#1E293B` on `#FAFAF7` & `#FFFFFF`) | Verified |
| **Responsive & Zoom Integrity** | Zero horizontal overflow across `360×800`, `390×844`, `768×1024`, `1024×768`, `1440×900`, and `1920×1080` | Verified (`6/6` viewports passed) |
