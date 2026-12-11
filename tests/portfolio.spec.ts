import { test, expect } from "@playwright/test";

test.describe("Portfolio E2E", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/formspree.io/**", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true }),
      })
    );
    await page.goto("/");
  });

  test("skip link appears on Tab and targets main content", async ({
    page,
  }) => {
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to content" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();
    await expect(skipLink).toHaveAttribute("href", "#main-content");
  });

  test("nav links scroll to their sections", async ({ page }) => {
    const projectsNav = page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Projects" });
    await projectsNav.click();
    await expect(page.locator("#projects")).toBeInViewport();
  });

  test("theme toggle switches between dark and light", async ({ page }) => {
    const html = page.locator("html");
    const initialClass = (await html.getAttribute("class")) || "";
    const toggle = page.getByRole("button", {
      name: /Switch to (light|dark) theme/,
    });
    await toggle.click();
    const updatedClass = (await html.getAttribute("class")) || "";
    expect(updatedClass).not.toBe(initialClass);
  });

  test("project card opens dialog and Esc closes it", async ({ page }) => {
    const card = page.getByRole("button", {
      name: /View details for MINDFUL AI/i,
    });
    await card.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("What I Built")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("contact form shows validation errors on empty submit and bad email", async ({
    page,
  }) => {
    const submitBtn = page.getByRole("button", { name: /Send Message/i });
    await submitBtn.click();

    await expect(
      page.getByText("Name must be at least 2 characters.")
    ).toBeVisible();
    await expect(
      page.getByText("Please enter a valid email address.")
    ).toBeVisible();
    await expect(
      page.getByText("Subject must be at least 3 characters.")
    ).toBeVisible();
    await expect(
      page.getByText("Message must be at least 10 characters.")
    ).toBeVisible();

    await page.getByLabel("Email").fill("not-an-email");
    await submitBtn.click();
    await expect(
      page.getByText("Please enter a valid email address.")
    ).toBeVisible();
  });

  test("resume buttons point to /resume.pdf", async ({ page }) => {
    const resumeLinks = page.locator('a[href="/resume.pdf"]');
    const count = await resumeLinks.count();
    expect(count).toBeGreaterThanOrEqual(4);
    for (let i = 0; i < count; i++) {
      await expect(resumeLinks.nth(i)).toHaveAttribute("href", "/resume.pdf");
    }
  });
});
