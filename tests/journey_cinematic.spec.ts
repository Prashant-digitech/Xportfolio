import { test, expect } from "@playwright/test";
import path from "path";

const SHOTS_DIR =
  "C:\\Users\\sisod\\.gemini\\antigravity\\brain\\af6b85c0-aaa0-4ef6-922a-993f7b5e8d9c\\scratch\\journey-shots";

test.describe("THE JOURNEY — Cinematic Particle Documentary Verification", () => {
  test("Chapter 00 Opening, 5 Chapters, Navigator, Certificates, Convergence & Screenshots (1440px)", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error" || msg.text().includes("Hydration")) {
        errors.push(msg.text());
      }
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("http://localhost:3000/journey", { waitUntil: "networkidle" });
    await page.waitForTimeout(2800);

    // 1. Chapter 00 Opening
    await expect(page.getByText("THE PRASHANT EXPERIENCE").first()).toBeVisible();
    await expect(page.getByRole("heading", { level: 1, name: /EVERY CHAPTER/i })).toBeVisible();
    await expect(page.getByText("10+ YEARS OF EXPERIENCE").first()).toBeVisible();
    await expect(page.locator('[data-particle-canvas="opening-monogram"]')).toBeVisible();
    await expect(page.locator("[data-achievement-counter]").first()).toBeVisible();

    await page.screenshot({
      path: path.join(SHOTS_DIR, "chapter-00-opening.png"),
      fullPage: false,
    });

    // 2. Desktop Floating Navigator (compact 01/05 rail expanding on hover)
    const nav = page.locator('[data-journey-navigator="desktop"]');
    await expect(nav).toBeVisible();
    await expect(nav).toContainText("01/05");
    await nav.hover();
    await expect(nav).toContainText("CHAPTER 01 / 05");

    // 3. Scroll through all 5 chapters, verify WebP images & ParticleReveal, capture screenshots
    const chapterIds = [
      "chapter-01-foundation",
      "chapter-02-educator",
      "chapter-03-creative-evolution",
      "chapter-04-product-thinker",
      "chapter-05-builder",
    ];

    for (let i = 0; i < chapterIds.length; i++) {
      const id = chapterIds[i];
      const chapterEl = page.locator(`#${id}`);
      await chapterEl.scrollIntoViewIfNeeded();
      await page.waitForTimeout(750);

      await expect(chapterEl).toBeVisible();
      await expect(chapterEl.locator('[data-particle-reveal="true"]')).toBeVisible();

      // Verify WebP image loaded cleanly
      const imgLoaded = await chapterEl.locator("img").first().evaluate((img: HTMLImageElement) => {
        return img.complete && img.naturalWidth > 0;
      });
      expect(imgLoaded).toBe(true);

      await page.screenshot({
        path: path.join(SHOTS_DIR, `${id}.png`),
        fullPage: false,
      });
    }

    // 4. Reverse scroll / Navigator jump back to Chapter 02
    await nav.hover();
    await nav.getByRole("button", { name: /02 · Educator/i }).click();
    await page.waitForTimeout(600);
    await expect(nav).toContainText("02/05");

    // 5. Open verified certificate modal, zoom, and close with Escape
    const viewCertBtn = page.getByRole("button", { name: /View Verified Record/i }).first();
    await viewCertBtn.scrollIntoViewIfNeeded();
    await viewCertBtn.click();
    const certDialog = page.getByRole("dialog", { name: /Verified Credential Preview/i });
    await expect(certDialog).toBeVisible();
    await certDialog.getByRole("button", { name: "Zoom in certificate" }).click();
    await page.keyboard.press("Escape");
    await expect(certDialog).toBeHidden();

    // 6. Final Convergence P-Monogram & CTAs
    const convergence = page.locator("#journey-convergence");
    await convergence.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await expect(convergence.getByRole("heading", { name: /NOT JUST A CAREER/i })).toBeVisible();
    await expect(convergence.locator('[data-particle-canvas="convergence-monogram"]')).toBeVisible();
    await expect(convergence.getByRole("link", { name: /EXPLORE MY WORK/i })).toHaveAttribute("href", "/ux");
    await expect(convergence.getByRole("link", { name: /LET'S CONNECT/i })).toHaveAttribute("href", "/contact");

    await page.screenshot({
      path: path.join(SHOTS_DIR, "final-convergence.png"),
      fullPage: false,
    });

    // Zero horizontal overflow
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);
    expect(errors.filter((e) => !e.includes("favicon"))).toEqual([]);
  });

  test("Responsive viewports (1920px, 768px, 375px) & reduced-motion fallback have zero overflow or errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    for (const vp of [
      { width: 1920, height: 1080 },
      { width: 768, height: 1024 },
      { width: 375, height: 812 },
    ]) {
      await page.setViewportSize(vp);
      await page.goto("http://localhost:3000/journey", { waitUntil: "networkidle" });
      await page.waitForTimeout(400);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow, `Overflow at ${vp.width}x${vp.height}`).toBe(false);
    }

    // Reduced-motion mode
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("http://localhost:3000/journey", { waitUntil: "networkidle" });
    await expect(page.locator("#chapter-01-foundation")).toBeVisible();
    await expect(page.locator("#chapter-05-builder")).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("Navigation from About and /journey header link works cleanly", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("http://localhost:3000/about", { waitUntil: "networkidle" });
    const journeyLink = page.locator('a[href="/journey"]').first();
    await expect(journeyLink).toBeVisible();
    await journeyLink.click();
    await expect(page).toHaveURL(/\/journey/);
    await expect(page.getByRole("heading", { level: 1, name: /EVERY CHAPTER/i })).toBeVisible();
  });
});
