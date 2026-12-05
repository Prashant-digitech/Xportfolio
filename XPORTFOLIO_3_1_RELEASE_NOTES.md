# Release Notes — XPortfolio 3.1.0 (Experience Intelligence)

**Release Tag:** `v3.1.0-experience-intelligence`  
**Previous Release:** `v3.0.0-prashant-experience` (`97b5e26f3c523c535a25fa89965b3635738823eb`)  
**Rollback Restore Point:** Branch `backup/pre-v3.1-20261205-1522` / Tag `v3.1-baseline-20261205-1522`

---

## What's New in 3.1.0
- **Smart Project Finder (`SmartProjectFinder.tsx`):** Guided 9-track portfolio discovery embedded on `/` and `/gallery` linking straight to verified case studies, exhibition rooms, 4K reels, and AI experiments.
- **Dedicated `/recruiter` Route:** Direct bookmarkable URL serving the Recruiter Hiring Cockpit, official `/resume.pdf` download, JD skill matcher, verified credentials, and instant toggle back to standard view.
- **Interactive Creative Process Explorer (`CreativeProcessExplorer.tsx`):** 8-stage board walkthrough (**Challenge -> Research -> Ideation -> Wireframes -> Visual Exploration -> Design System -> Final Output -> Verified Outcomes**) on `/ux`.
- **Upgraded Artwork Lightbox (`CinematicCategoryGalleryModal.tsx`):** Interactive Zoom (`100%–300%`), pointer-drag Pan, mouse-wheel zoom, rapid-tap zoom fix, snap crossfades, and **Related Artwork** switching while preserving aspect ratios.
- **Privacy-Conscious Analytics & Core Web Vitals (`TelemetryTracker.tsx` + `Insights & CWV` Tab):** Live LCP/INP/CLS measurement and interaction counters with Do-Not-Track enforcement and user opt-out/reset.
- **Accessibility Polish:** Modal focus capture/restoration, `<fieldset>`/`<label htmlFor>` form semantics, and `role="tablist"`/`role="tab"` compliance.

---

## Rollback Instructions
```bash
git checkout backup/pre-v3.1-20261205-1522
# or reset main safely to the pre-v3.1 baseline tag:
git reset --hard v3.1-baseline-20261205-1522
```
