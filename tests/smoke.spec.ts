import { test, expect } from "@playwright/test";
test("homepage, navigation and highlighted MDX work", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Building with Tauri 2",
  );
  await page.getByRole("link", { name: "Explore the documentation" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Build. Understand.",
  );
  await page
    .getByRole("navigation", { name: "Documentation", exact: true })
    .getByRole("link", { name: "Command library" })
    .click();
  await expect(page.locator("pre code").first()).toContainText("pnpm dev");
  await expect(page.locator("pre code span[style]").first()).toBeVisible();
  expect(errors).toEqual([]);
});
test("mobile and reduced motion remain usable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await expect(
    page.getByRole("link", { name: "Explore the documentation" }),
  ).toBeVisible();
});
