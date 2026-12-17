import { test, expect } from "@playwright/test";

test("homepage displays the Tauri logo", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main.blank-home")).toBeVisible();
  await expect(page.getByRole("img", { name: "Tauri" })).toBeVisible();
  await expect(page.locator(".home-top")).toHaveCSS(
    "background-size",
    "50px 50px",
  );
  await expect(page.getByRole("heading")).toHaveCount(0);
  await expect(page.locator("header")).toBeHidden();
  await expect(page.locator("footer")).toBeHidden();
});

test("documentation and highlighted MDX remain available", async ({ page }) => {
  await page.goto("/docs/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Build. Understand.",
  );
  await page
    .getByRole("navigation", { name: "Documentation", exact: true })
    .getByRole("link", { name: "Command library" })
    .click();
  await expect(page.locator("pre code").first()).toContainText("pnpm dev");
});
