# XPortfolio 3.1 — Experience Intelligence & Real-World Audit

**Release Target:** `v3.1.0-experience-intelligence`  
**Baseline Audited:** `v3.0.0-prashant-experience` (`97b5e26f3c523c535a25fa89965b3635738823eb`)  
**Backup Restore Point:** `backup/pre-v3.1-20261205-1522` / tag `v3.1-baseline-20261205-1522`

---

## Key Findings & Remediations

| Area | Finding | Severity | Remediation Applied |
| :--- | :--- | :--- | :--- |
| Modal Focus & Keyboard Return | `CommandPalette`, `UXCaseStudyModal`, and `CinematicCategoryGalleryModal` did not reliably restore keyboard focus back to the invoking button on `Escape` / Close. | High | Added `prevFocusRef` capture + focus restore on close across all three dialogs. |
| Screen-Reader Semantics | `Contact.tsx` inquiry toggles lacked `<fieldset>`/`<legend>` + `aria-pressed`; inputs lacked explicit `htmlFor`/`id` bindings and `aria-invalid`; `UXCaseStudyModal` used `aria-current="page"` on section tabs. | High | Bound semantic `<fieldset>`, `aria-pressed`, explicit `htmlFor`/`id` attributes, and `role="tablist"` / `role="tab"` / `aria-selected`. |
| Lightbox Rapid Zoom Double-Click | Clicking the studio `+` Zoom In button twice quickly triggered parent stage `onDoubleClick`, bouncing zoom immediately back to `100%`. | Medium | Stopped double-click/pointer bubbling on toolbar controls and guarded stage `onDoubleClick` against `.closest("button")`. |
| Lightbox Metadata Alignment & Motion Transform Conflict | Placing Framer Motion `scale` on the same element as pan/zoom `transform` overrode CSS zoom; right panel fixed height could clip header titles when scrolled. | Medium | Separated fade-only `motion.div` wrapper from CSS pan/zoom inner stage, tightened crossfade to `0.14s`, and reset right panel scroll on item navigation. |
| Discovery & Role Routing | Visitors wanted guided discovery across all 9 disciplines and recruiters lacked a permanent `/recruiter` URL alongside the global toggle. | Medium | Built `SmartProjectFinder` (9 tracks), `/recruiter` route, `CreativeProcessExplorer` (8 chapters), and privacy-conscious `Insights & CWV` telemetry. |
