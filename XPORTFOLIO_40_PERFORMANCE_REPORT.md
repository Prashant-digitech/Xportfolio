# XPortfolio 4.0 — Performance & Bundle Architecture Report

## Architecture & Lazy-Loading Optimizations

To keep initial homepage navigation responsive while shipping rich interactive studios across `/`, `/ux`, `/gallery`, and `/experiments`:

1. **Code Splitting via `next/dynamic(..., { ssr: false })`:**
   - `BackgroundParticles` is dynamically loaded inside `SiteChrome.tsx` only when mounted, not in `recruiterMode`, and `motion !== "minimal"` & `visualFx !== "optimized"`.
   - `PortfolioConstellation` is dynamically split on `/` (`previewMode`) and `/gallery`.
   - `CreativePlayground` is dynamically split on `/experiments`.
   - `ImpactSimulator` is dynamically split on `/ux` and `/experiments`.
   - `CreativeTimeMachine` is dynamically split on `/ux`.
2. **Canvas Particle & Visibility Optimization (`BackgroundParticles.tsx`):**
   - Reduced starfield particle budget cleanly (`26` mobile / `36` desktop) and pauses rendering automatically when `document.hidden` is true, when scrolled beyond `1.4×` viewport height, or when `prefers-reduced-motion` matches.
3. **Production Build Verification:**
   - Executed `npx tsc --noEmit && npm run lint && npx next build` (`cmd /c "npx next build"`): compiled cleanly in `5.8s`, TypeScript check passed cleanly, and all `28/28` routes (`/` static, `/gallery/[slug]` 13 SSG rooms, `/api/ai` & `/api/upload` dynamic) generated without errors.
   - Zero failed image assets (`brokenImgs: []`) or console errors detected during Playwright multi-route navigation.
