import { test, expect, type Page } from "@playwright/test";

const VIEWPORTS = [
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
] as const;

const CONSOLE_CHECK_ROUTES = [
  "/",
  "/ux",
  "/motion",
  "/gallery",
  "/gallery/posters",
] as const;

async function assertNoHorizontalOverflow(page: Page, contextLabel: string) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));

  expect(
    metrics.scrollWidth,
    `Horizontal overflow detected (${contextLabel}): scrollWidth=${metrics.scrollWidth}, clientWidth=${metrics.clientWidth}`
  ).toBeLessThanOrEqual(metrics.clientWidth);
}

test.describe("Swiper, StarLightning, FlyIn & AI Search Chatbot E2E", () => {
  test("zero browser console errors or React hydration warnings on Home and spoke routes", async ({
    page,
  }) => {
    const errors: string[] = [];

    page.on("pageerror", (err) => {
      errors.push(`pageerror: ${err.message}`);
    });

    page.on("console", (msg) => {
      const text = msg.text();
      if (msg.type() === "error" || /hydrat/i.test(text)) {
        errors.push(`console.${msg.type()}: ${text}`);
      }
    });

    await page.setViewportSize({ width: 1440, height: 900 });

    for (const route of CONSOLE_CHECK_ROUTES) {
      errors.length = 0;
      const response = await page.goto(route, { waitUntil: "load" });
      expect(response?.status(), `Unexpected HTTP status on ${route}`).toBe(200);

      await expect(page.locator("main, h1").first()).toBeVisible();
      await page.waitForTimeout(1200);
      expect(
        errors,
        `Console/hydration errors detected on ${route}`
      ).toEqual([]);
    }
  });

  test("no horizontal overflow on Home across mobile, tablet, and desktop viewports", async ({
    page,
  }) => {
    test.setTimeout(60000);

    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "load" });
      await page.waitForTimeout(400);

      await assertNoHorizontalOverflow(page, `${vp.width}x${vp.height} initial load`);

      const workSection = page.locator("#work");
      await workSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await assertNoHorizontalOverflow(page, `${vp.width}x${vp.height} at #work`);

      const smartFinder = page.locator('section[aria-labelledby="smart-finder-heading"]');
      await smartFinder.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await assertNoHorizontalOverflow(
        page,
        `${vp.width}x${vp.height} at SmartProjectFinder`
      );

      const creativeGallery = page.locator("#creative-gallery");
      await creativeGallery.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await assertNoHorizontalOverflow(
        page,
        `${vp.width}x${vp.height} at #creative-gallery`
      );

      // Toggle #work to 3D Swiper and confirm zero horizontal overflow
      await workSection.scrollIntoViewIfNeeded();
      const workModeGroup = page.getByRole("group", {
        name: "Selected UI/UX Work view mode",
      });
      await workModeGroup.getByRole("button", { name: "3D Swiper" }).click();
      await expect(workSection.locator("[data-cinematic-swiper]")).toBeVisible();
      await page.waitForTimeout(500);
      await assertNoHorizontalOverflow(
        page,
        `${vp.width}x${vp.height} after toggling #work to 3D Swiper`
      );
    }
  });

  test("FlyInCard, StarLightningCard, and CinematicSwiper render and advance slides on Home", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "load" });

    const workSection = page.locator("#work");
    await workSection.scrollIntoViewIfNeeded();

    const firstFlyIn = workSection.locator("[data-fly-in]").first();
    await expect(firstFlyIn).toBeVisible();

    const firstStarLightning = workSection.locator('[data-star-lightning="true"]').first();
    await expect(firstStarLightning).toBeVisible();

    // Creative disciplines section starts with CinematicSwiper visible
    const creativeGallery = page.locator("#creative-gallery");
    await creativeGallery.scrollIntoViewIfNeeded();
    const disciplinesSwiper = creativeGallery.locator("[data-cinematic-swiper]");
    await expect(disciplinesSwiper).toBeVisible();

    // Toggle #work to 3D Swiper and test Next slide interaction deterministically
    await workSection.scrollIntoViewIfNeeded();
    await page
      .getByRole("group", { name: "Selected UI/UX Work view mode" })
      .getByRole("button", { name: "3D Swiper" })
      .click();

    const workSwiper = workSection.locator("[data-cinematic-swiper]");
    await expect(workSwiper).toBeVisible();
    await expect(workSwiper).toContainText("Slide 1 /");

    await workSwiper.getByRole("button", { name: "Next slide" }).click();
    await expect(workSwiper).toContainText("Slide 2 /");
  });

  test("AI Search Chatbot filters, searches DeepAstro / movie poster / VFX, saves shortlist items, and navigates cleanly", async ({
    page,
  }) => {
    test.setTimeout(45000);
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "load" });

    const launcher = page.getByRole("button", { name: "Open AI Assistant" });
    await expect(launcher).toBeVisible();
    await launcher.click();

    const dialog = page.getByRole("dialog", {
      name: "PS AI Project Search Assistant",
    });
    await expect(dialog).toBeVisible();

    const filterGroup = dialog.getByRole("group", {
      name: "Filter search results by category",
    });
    const searchInput = dialog.getByRole("textbox", {
      name: "Search any project or ask PS AI Assistant",
    });
    const sendBtn = dialog.getByRole("button", { name: "Send message" });

    // 1. Filter to UI/UX and search "DeepAstro"
    const uxFilterBtn = filterGroup.getByRole("button", { name: "UI/UX", exact: true });
    await uxFilterBtn.click();
    await expect(uxFilterBtn).toHaveAttribute("aria-pressed", "true");

    await searchInput.fill("DeepAstro");
    await sendBtn.click();

    const deepAstroOpen = dialog.getByRole("link", {
      name: "Open DeepAstro",
      exact: true,
    });
    await expect(deepAstroOpen).toBeVisible();
    await expect(deepAstroOpen).toHaveAttribute("href", "/ux?project=deepastro");

    const deepAstroSave = dialog.getByRole("button", {
      name: "Save DeepAstro to shortlist",
      exact: true,
    });
    await expect(deepAstroSave).toBeVisible();
    await deepAstroSave.click();

    await expect(
      dialog.getByRole("button", {
        name: "Remove DeepAstro from shortlist",
        exact: true,
      })
    ).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.getByRole("button", { name: "Open My Shortlist (1 saved)" })
    ).toBeVisible();

    // 2. Search "movie poster" under All, then verify Art & Posters filter chip works
    const allFilterBtn = filterGroup.getByRole("button", { name: "All", exact: true });
    await allFilterBtn.click();
    await expect(allFilterBtn).toHaveAttribute("aria-pressed", "true");

    await searchInput.fill("movie poster");
    await sendBtn.click();

    const postersOpen = dialog
      .getByRole("link", { name: "Open Movie Posters & Theatrical Keyart" })
      .first();
    await expect(postersOpen).toBeVisible();
    await expect(postersOpen).toHaveAttribute("href", "/gallery/posters");

    const postersSave = dialog
      .getByRole("button", {
        name: "Save Movie Posters & Theatrical Keyart to shortlist",
      })
      .first();
    await expect(postersSave).toBeVisible();

    const artFilterBtn = filterGroup.getByRole("button", {
      name: "Art & Posters",
      exact: true,
    });
    await artFilterBtn.click();
    await expect(artFilterBtn).toHaveAttribute("aria-pressed", "true");

    const posterArtworkOpen = dialog
      .locator('a[href^="/gallery/posters?item="]')
      .first();
    await expect(posterArtworkOpen).toBeVisible();

    // 3. Filter to Motion & VFX and search "VFX"
    const motionFilterBtn = filterGroup.getByRole("button", {
      name: "Motion & VFX",
      exact: true,
    });
    await motionFilterBtn.click();
    await expect(motionFilterBtn).toHaveAttribute("aria-pressed", "true");

    await searchInput.fill("VFX");
    await sendBtn.click();

    const vfxOpen = dialog.getByRole("link", {
      name: "Open VFX & CGI Showreel 4K",
    });
    await expect(vfxOpen).toBeVisible();
    await expect(vfxOpen).toHaveAttribute("href", "/motion");

    const vfxSave = dialog.getByRole("button", {
      name: "Save VFX & CGI Showreel 4K to shortlist",
    });
    await expect(vfxSave).toBeVisible();
    await vfxSave.click();

    await expect(
      dialog.getByRole("button", {
        name: "Remove VFX & CGI Showreel 4K from shortlist",
      })
    ).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.getByRole("button", { name: "Open My Shortlist (2 saved)" })
    ).toBeVisible();

    // 4. Navigate cleanly via clickable visual card Open link
    await deepAstroOpen.first().click();
    await expect(page).toHaveURL(/\/ux\?project=deepastro/);
    await expect(dialog).toBeHidden();
  });

  test("spoke routes render StarLightningCard and CinematicSwiper cleanly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    const swiperSpokes = ["/ux", "/motion", "/gallery/posters"] as const;
    for (const route of swiperSpokes) {
      await page.goto(route, { waitUntil: "load" });

      const starCard = page.locator('[data-star-lightning="true"]').first();
      await starCard.scrollIntoViewIfNeeded();
      await expect(starCard, `StarLightningCard missing on ${route}`).toBeVisible();

      const swiper = page.locator("[data-cinematic-swiper]").first();
      await swiper.scrollIntoViewIfNeeded();
      await expect(swiper, `CinematicSwiper missing on ${route}`).toBeVisible();
      await expect(swiper).toContainText("Slide 1 /");

      await swiper.getByRole("button", { name: "Next slide" }).click();
      await expect(swiper).toContainText("Slide 2 /");
    }

    await page.goto("/gallery", { waitUntil: "load" });
    const galleryStarCard = page.locator('[data-star-lightning="true"]').first();
    await galleryStarCard.scrollIntoViewIfNeeded();
    await expect(galleryStarCard).toBeVisible();
    await expect(page.locator("[data-fly-in]").first()).toBeVisible();
  });
});
