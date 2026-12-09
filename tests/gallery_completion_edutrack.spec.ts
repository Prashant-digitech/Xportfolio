import { test, expect } from "@playwright/test";

test.describe("Gallery Completion %, Heuristics & EduTrack AI / Portfolio Assets", () => {
  test("Gallery shows completion %, remaining counts per expertise, and heuristic controls", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/gallery", { waitUntil: "networkidle" });

    const hud = page.locator('[data-expertise-completion-hud="true"]');
    await expect(hud).toBeVisible();
    await expect(hud).toContainText(/Portfolio Milestone Complete/i);
    await expect(hud).toContainText(/Projects Remaining/i);
    await expect(hud).toContainText("UI/UX Product Case Studies");
    await expect(hud).toContainText("Motion, 4K Trailers & VFX");
    await expect(hud).toContainText("remaining");

    // Verify per-card completion % & remaining badge
    await expect(page.getByText(/% Complete/i).first()).toBeVisible();

    // Test "Needs More Works" filter & Progress view mode
    await page.getByRole("button", { name: "Needs More Works" }).click();
    await page.getByRole("button", { name: "Progress" }).click();
    await expect(page.getByRole("link", { name: /Magazine & Editorial/i }).first()).toBeVisible();

    // Test "/" shortcut and Escape reset
    await page.getByRole("button", { name: "Grid", exact: true }).click();
    await page.keyboard.press("/");
    const searchInput = page.getByLabel("Filter disciplines");
    await expect(searchInput).toBeFocused();
    await searchInput.fill("NonexistentQueryXYZ");
    await expect(page.getByText(/No exhibition rooms match/i)).toBeVisible();
    await page.getByRole("button", { name: /Reset All Filters/i }).click();
    await expect(page.getByText(/Showing/i)).toContainText("13 of 13");

    // Zero horizontal overflow on desktop & mobile
    for (const vp of [
      { width: 1440, height: 900 },
      { width: 375, height: 812 },
    ]) {
      await page.setViewportSize(vp);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow, `Overflow at ${vp.width}px`).toBe(false);
    }

    expect(errors).toEqual([]);
  });

  test("Gallery category route displays milestone completion & remaining bar", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/gallery/magazine", { waitUntil: "networkidle" });
    await expect(page.getByText(/Milestone Complete/i)).toBeVisible();
    await expect(page.getByText(/more remaining/i)).toBeVisible();
  });

  test("UX route includes EduTrack AI with real loaded screenshots and JobOS", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/ux", { waitUntil: "networkidle" });

    await expect(page.getByText("EduTrack AI").first()).toBeVisible();
    await expect(page.getByText("JobOS").first()).toBeVisible();

    const edutrackHeading = page.getByText("EduTrack AI").first();
    await edutrackHeading.scrollIntoViewIfNeeded();
    await expect(edutrackHeading).toBeVisible();

    const edutrackImg = page.locator('img[src*="edutrack"]').last();
    await edutrackImg.scrollIntoViewIfNeeded();
    await expect
      .poll(
        () =>
          edutrackImg.evaluate(
            (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
          ),
        { timeout: 10000 }
      )
      .toBe(true);
  });
});
