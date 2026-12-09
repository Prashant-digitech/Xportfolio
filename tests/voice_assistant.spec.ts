import { test, expect } from "@playwright/test";

test.describe("Voice AI Assistant & NLP Engine", () => {
  test("Bottom-left Voice AI mic signal trigger opens dialog, resolves NLP commands, and navigates", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    const trigger = page.locator('[data-voice-trigger="true"]');
    await expect(trigger).toBeVisible();

    const musicToggle = page.locator('[data-music-toggle="true"]');
    await expect(musicToggle).toBeVisible();
    await expect(musicToggle).toHaveAttribute("aria-pressed", "true");
    await musicToggle.click();
    await expect(musicToggle).toHaveAttribute("aria-pressed", "false");
    await musicToggle.click();
    await expect(musicToggle).toHaveAttribute("aria-pressed", "true");

    // Verify bottom-left placement
    const box = await trigger.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeLessThan(120);
    expect(box!.y).toBeGreaterThan(700);

    // Open Voice Assistant dialog
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "PS Voice AI Assistant" });
    await expect(dialog).toBeVisible();

    // Test NLP completion query
    const input = dialog.getByLabel("Voice or text command input");
    await input.fill("How many projects remaining?");
    await dialog.getByRole("button", { name: "Send voice command" }).click();
    await expect(dialog).toContainText(/Portfolio Milestone:/i);
    await expect(dialog).toContainText(/remaining/i);

    // Test NLP portfolio search for EduTrack AI
    await input.fill("Show EduTrack AI");
    await dialog.getByRole("button", { name: "Send voice command" }).click();
    await expect(dialog).toContainText("EduTrack AI");

    // Test NLP navigation command
    await input.fill("Open Gallery");
    await dialog.getByRole("button", { name: "Send voice command" }).click();
    await expect(page).toHaveURL(/\/gallery/);

    // Verify mobile viewport bottom-left trigger & zero overflow
    await page.setViewportSize({ width: 375, height: 812 });
    await expect(trigger).toBeVisible();
    const mobileBox = await trigger.boundingBox();
    expect(mobileBox).not.toBeNull();
    expect(mobileBox!.x).toBeLessThan(80);
    expect(mobileBox!.y).toBeGreaterThan(650);

    expect(errors).toEqual([]);
  });
});
