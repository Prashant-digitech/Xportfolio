# XPORTFOLIO 3.0 — RELEASE NOTES (`XPORTFOLIO_V3_RELEASE_NOTES.md`)

**Release Tag:** `v3.0.0-prashant-experience`  
**Previous Verified Baseline:** `v2.0.0-multipage-ia` (`6636383`)  
**Pre-V3 Restore Backup:** Branch `backup/pre-v3-20261205-1500` / Tag `v3-baseline-20261205-1500`

---

## Highlights
1. **Executive Homepage Directory (`/`)**: Focused onboarding with clear positioning, 4 flagship UX case studies, all 12 Creative Discipline cards, compact verified profile summary, and direct Contact CTAs.
2. **Complete Dedicated Routes**: Added `/contact` alongside `/ux`, `/gallery`, all 13 `/gallery/[slug]` routes, `/motion`, `/about`, `/experiments`, `/photoshop`, and custom `/not-found` recovery.
3. **Full Technical SEO**: Added dynamic `/sitemap.xml`, `/robots.txt`, JSON-LD `Person` schema, and unique per-route `<title>`, `<meta description>`, Open Graph, and canonical URLs.
4. **Accessibility & UI Heuristic Polish**: Explicit `<h1>` heading hierarchy on every sub-page, accessible `noValidate` Contact validation alerts, `:focus-visible` outlines, vertical aspect ratios for posters/magazines/flyers, fixed UX modal sticky header layout, and zero overlapping floating controls on mobile.
5. **AVIF/WebP Media Optimization**: Enabled Next.js responsive image optimization in production with zero ESLint warnings and `CLS = 0`.
