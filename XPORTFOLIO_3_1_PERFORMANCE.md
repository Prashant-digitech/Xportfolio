# XPortfolio 3.1 — Performance Intelligence & Core Web Vitals

---

## Privacy-Conscious Telemetry Design
- **Local-First Storage:** Telemetry metrics are recorded solely in browser `localStorage` (`xportfolio_telemetry_data`) — zero third-party tracking scripts, cookies, or PII transmitted externally.
- **User Consent & DNT:** Respects `navigator.doNotTrack === "1"` automatically and exposes instant **Telemetry ON/OFF** toggle plus **Clear Data** inside **App Settings (`ExperienceControlCenter` -> `Insights & CWV`)**.
- **Tracked Event Categories (`src/utils/telemetry.ts`):** `page_view`, `nav_click`, `project_open`, `gallery_filter`, `contact_cta`, `resume_download`, `finder_select`, and `process_stage`.

---

## Observed Local Production Browser Metrics
Measured via `PerformanceObserver` in `TelemetryTracker.tsx` during local headless Chromium verification (`localhost:3030`):
- **LCP (Largest Contentful Paint):** `260 ms`
- **CLS (Cumulative Layout Shift):** `0.009`
- **INP (Interaction to Next Paint):** Observed `576 ms` under automated rapid multi-click gallery image decoding; fast synchronous UI state updates (`< 100 ms`) during normal navigation.
- **Layout Overflow Stability:** `scrollWidth === clientWidth` across all audited desktop (`1440px`) and mobile (`375px`) viewports.
