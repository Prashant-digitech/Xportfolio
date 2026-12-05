# XPORTFOLIO 3.0 — VISUAL REGRESSION REPORT (`XPORTFOLIO_V3_VISUAL_REGRESSION_REPORT.md`)

**Inspection Method:** Playwright screenshots (`1440×900` desktop & `390×844` mobile) visually inspected before release.

---

## Visual Surfaces Inspected
| Screenshot Surface | Result & Observations |
| :--- | :--- |
| **Homepage (`1440×900`)** | Clear 3-second positioning (`THE PRASHANT EXPERIENCE` + `PRASHANT SISODHIYA · MULTIDISCIPLINARY DESIGNER`), crisp `#00E5FF` accent contrast on `#06070A` canvas, TradeX live preview HUD widget cleanly linked, 12 balanced discipline portal cards below. |
| **Movie Posters Gallery (`/gallery/posters`)** | Clean breadcrumb trail, `9 Works` indicator, sibling category switcher pills, tool filters, and vertical `aspect-[3/4]` cards avoiding head/poster cropping. |
| **UI/UX Projects (`/ux`) & Case Study Modal** | Visual inspection of `10_ux_case_study_modal.png` caught initial badge overflow where long `statsBadge` text squeezed `h2`. Fixed sticky header pill (`CLIENT PRODUCTION` / `UX CASE STUDY`) + `min-w-0 flex-1`, then re-captured and verified clean title + overview cover rendering. |
| **About, Experiments, Contact & Custom 404** | Verified clear `<h1>` headers, high-contrast cards, balanced spacing, and active pill states in `Navbar`. |
| **Mobile Navigation (`390×844`)** | Verified full-bleed navigation drawer (`390×844`), zero competing bottom-left dock on mobile, and **0px horizontal overflow** across all 36 viewport×route checks (`360px` to `1920px`). |
