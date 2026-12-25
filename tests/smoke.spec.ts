import { test, expect } from "@playwright/test";

test("homepage explains Tauri architecture interactively", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main.blank-home")).toBeVisible();
  await expect(page.getByRole("img", { name: "Tauri" })).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("background-size", "50px 50px");
  await expect(
    page.getByRole("heading", { name: /Web experience/ }),
  ).toBeVisible();
  await page.getByRole("button", { name: /Rust core/ }).click();
  await expect(page.locator(".layer-detail")).toContainText(
    "The Rust side manages application logic",
  );
  await expect(page.getByRole("button", { name: /Rust core/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator("header")).toBeHidden();
  await expect(page.locator("footer")).toBeHidden();
});

test("documentation and highlighted MDX remain available", async ({ page }) => {
  await page.goto("/docs/");
  await expect(page.locator("body")).toHaveCSS("background-size", "50px 50px");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Build. Understand.",
  );
  await page.goto("/docs/commands/");
  await expect(page.locator("pre code").first()).toContainText("pnpm dev");
});

test("architecture notes fit mobile and respond to keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const bridge = page.getByRole("button", { name: /Tauri IPC/ });
  await bridge.focus();
  await page.keyboard.press("Enter");
  await expect(bridge).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".layer-detail")).toContainText(
    "exchange messages",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("prerequisite checks have individual copyable commands", async ({
  page,
}) => {
  await page.goto("/");
  const checks = page.locator(".check-item");
  await expect(checks).toHaveCount(11);
  await expect(checks.nth(8).locator("code")).toContainText("vswhere.exe");
  await expect(checks.nth(9).locator("code")).toContainText(
    "EdgeUpdate\\Clients",
  );
  await expect(checks.nth(10).locator("code")).toHaveText("rustup show");
  await expect(
    checks.nth(9).getByRole("button", { name: "Copy commands" }),
  ).toBeVisible();
});

test("complete verification block includes every prerequisite", async ({
  page,
}) => {
  await page.goto("/");
  const block = page.locator(".complete-check");
  await expect(
    block.getByRole("heading", { name: /Complete verification commands/ }),
  ).toBeVisible();
  const command = block.locator("code");
  for (let index = 1; index <= 11; index++) {
    await expect(command).toContainText(`[${String(index).padStart(2, "0")}]`);
  }
  await expect(command).toContainText("vswhere.exe");
  await expect(command).toContainText("Format-Table -AutoSize");
  await expect(command).toContainText("rustup show");
  await expect(
    block.getByRole("button", { name: "Copy commands" }),
  ).toBeVisible();
});

test("prerequisite checklist tracks and saves progress", async ({ page }) => {
  await page.goto("/");
  const progress = page.getByLabel("Prerequisite check progress");
  await expect(progress).toContainText("0 of 11 checked");
  await expect(progress).toContainText("Next: Git");
  await page.getByRole("checkbox", { name: "Mark Git as verified" }).check();
  await expect(progress).toContainText("1 of 11 checked");
  await expect(progress).toContainText("Next: Node.js");
  await page.reload();
  await expect(
    page.getByRole("checkbox", { name: "Mark Git as verified" }),
  ).toBeChecked();
  await expect(progress).toContainText("1 of 11 checked");
  await page.getByRole("checkbox", { name: "Mark Git as verified" }).uncheck();
  await expect(progress).toContainText("0 of 11 checked");
});

test("repository request updates with editable project details", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const request = page
    .locator(".phase-section")
    .first()
    .locator(".agent-request");
  const name = page.getByRole("textbox", { name: "Project name" });
  await expect(request).toContainText("Ready to copy");
  await name.fill("my-tauri-app");
  await page
    .getByRole("textbox", { name: "Repository description" })
    .fill(
      "A local-first notes app built with Tauri 2, React, TypeScript, and Rust",
    );
  await expect(request.locator("code")).toContainText(
    "Create a private GitHub repository named `my-tauri-app`.",
  );
  await expect(request.locator("code")).toContainText(
    "Description: A local-first notes app built with Tauri 2, React, TypeScript, and Rust.",
  );
  await request.getByRole("button", { name: "Copy agent request" }).click();
  expect(
    (await page.evaluate(() => navigator.clipboard.readText())).replace(
      /\r\n?/g,
      "\n",
    ),
  ).toBe(await request.locator("code").textContent());
  await name.fill("bad name");
  await expect(request).toContainText("Complete both fields to copy");
  await expect(
    request.getByRole("button", { name: "Copy agent request" }),
  ).toBeDisabled();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await name.fill("my-tauri-app");
  await page.getByRole("textbox", { name: "Repository description" }).fill("");
  await expect(request).toContainText("Complete both fields to copy");
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("phase 02 prepares a safe cloning request", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const phase = page.locator(".repository-phase");
  await expect(
    phase.getByRole("heading", { name: "GitHub repository setup and cloning" }),
  ).toBeVisible();
  const copy = phase.getByRole("button", { name: "Copy clone request" });
  await expect(copy).toBeDisabled();
  await phase
    .getByRole("textbox", { name: "GitHub repository URL" })
    .fill("https://example.com/not-github");
  await phase
    .getByRole("textbox", { name: "Local directory" })
    .fill("relative-folder");
  await expect(copy).toBeDisabled();
  await phase
    .getByRole("textbox", { name: "GitHub repository URL" })
    .fill("https://github.com/example/my-tauri-app");
  await phase
    .getByRole("textbox", { name: "Local directory" })
    .fill("D:\\Projects\\my-tauri-app");
  await expect(copy).toBeEnabled();
  const prompt = phase.locator(".repository-request code");
  await expect(prompt).toContainText("https://github.com/example/my-tauri-app");
  await expect(prompt).toContainText("D:\\Projects\\my-tauri-app");
  await expect(prompt).toContainText(
    "If the repository already exists locally, verify it instead of cloning again.",
  );
  await expect(prompt).toContainText("Do not overwrite existing files");
  await copy.click();
  expect(
    (await page.evaluate(() => navigator.clipboard.readText())).replace(
      /\r\n?/g,
      "\n",
    ),
  ).toBe(await prompt.textContent());
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("phase 03 uses the earlier project name and cloned folder", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const phase = page.locator(".tauri-phase");
  await expect(
    phase.getByRole("heading", { name: "Tauri 2 project initialization" }),
  ).toBeVisible();
  await expect(
    phase.getByRole("link", { name: "Edit project name in Phase 01" }),
  ).toHaveAttribute("href", "#phase-title");
  await expect(
    phase.getByRole("textbox", { name: "Product name" }),
  ).toHaveValue("Prompt Library Studio");
  await expect(
    phase.getByRole("textbox", { name: "Application identifier" }),
  ).toHaveValue("com.promptlibrarystudio.app");
  const copy = phase.getByRole("button", {
    name: "Copy initialization request",
  });
  await expect(copy).toBeDisabled();
  await page
    .getByRole("textbox", { name: "Project name" })
    .fill("my-tauri-app");
  await expect(
    phase.getByRole("textbox", { name: "Product name" }),
  ).toHaveValue("My Tauri App");
  await expect(
    phase.getByRole("textbox", { name: "Application identifier" }),
  ).toHaveValue("com.mytauriapp.app");
  await page
    .locator(".repository-phase")
    .getByRole("textbox", { name: "Local directory" })
    .fill("D:\\Projects\\my-tauri-app");
  const folderRow = phase.getByRole("row", { name: /Cloned project folder/ });
  await expect(folderRow.locator("code")).toHaveText(
    "D:\\Projects\\my-tauri-app",
  );
  await expect(
    phase.getByRole("textbox", { name: "Cloned project folder" }),
  ).toHaveCount(0);
  await expect(
    folderRow.getByRole("link", {
      name: "Edit cloned project folder in Phase 02",
    }),
  ).toHaveAttribute("href", "#repository-phase-title");
  await expect(copy).toBeEnabled();
  const prompt = phase.locator(".agent-request code");
  await expect(prompt).toContainText(
    "inside the existing cloned GitHub repository at D:\\Projects\\my-tauri-app",
  );
  await expect(prompt).toContainText(
    "preserve any existing README and Git configuration",
  );
  await expect(prompt).toContainText("Do not implement application features");
  await copy.click();
  expect(
    (await page.evaluate(() => navigator.clipboard.readText())).replace(
      /\r\n?/g,
      "\n",
    ),
  ).toBe(await prompt.textContent());
  await phase
    .getByRole("textbox", { name: "Application identifier" })
    .fill("invalid identifier");
  await expect(
    phase.getByRole("button", { name: "Copy initialization request" }),
  ).toBeDisabled();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("phase 04 prepares desktop launch verification", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const phase = page.locator(".launch-phase");
  await expect(
    phase.getByRole("heading", { name: "Verify desktop application launch" }),
  ).toBeVisible();
  await expect(phase.locator(".launch-checks li")).toHaveCount(3);
  const copy = phase.getByRole("button", { name: "Copy verification request" });
  await expect(copy).toBeDisabled();
  const manual = phase.locator(".launch-manual");
  await expect(
    manual.getByRole("button", { name: "Copy launch commands" }),
  ).toBeDisabled();
  await expect(phase).toContainText("Set the folder in Phase 02 to copy");
  await page
    .locator(".repository-phase")
    .getByRole("textbox", { name: "Local directory" })
    .fill("D:\\Projects\\my-tauri-app");
  await expect(phase.locator(".launch-target code")).toHaveText(
    "D:\\Projects\\my-tauri-app",
  );
  await expect(copy).toBeEnabled();
  await expect(manual.locator("code")).toHaveText(
    'cd "D:\\Projects\\my-tauri-app"\npnpm tauri dev',
  );
  await expect(
    manual.getByRole("button", { name: "Copy launch commands" }),
  ).toBeEnabled();
  await manual.getByRole("button", { name: "Copy launch commands" }).click();
  expect(
    (await page.evaluate(() => navigator.clipboard.readText())).replace(
      /\r\n?/g,
      "\n",
    ),
  ).toBe(await manual.locator("code").textContent());
  const prompt = phase.locator(".repository-request code");
  await expect(prompt).toContainText(
    "pnpm tauri info, pnpm build, and pnpm tauri dev",
  );
  await expect(prompt).toContainText(
    "desktop application window opens correctly",
  );
  await expect(prompt).toContainText("Fix only initialization-related errors");
  await expect(prompt).toContainText(
    "report launch verification as incomplete",
  );
  await copy.click();
  expect(
    (await page.evaluate(() => navigator.clipboard.readText())).replace(
      /\r\n?/g,
      "\n",
    ),
  ).toBe(await prompt.textContent());
  await page
    .locator(".repository-phase")
    .getByRole("textbox", { name: "Local directory" })
    .fill("D:\\Project's App\\my-tauri-app");
  await expect(manual.locator("code")).toContainText(
    'cd "D:\\Project\'s App\\my-tauri-app"',
  );
  await page
    .locator(".repository-phase")
    .getByRole("textbox", { name: "Local directory" })
    .fill("D:\\Project`$files\\my-tauri-app");
  await expect(manual.locator("code")).toContainText(
    'cd "D:\\Project```$files\\my-tauri-app"',
  );
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("phase 05 adapts architecture guidance to the selected project", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const phase = page.locator(".architecture-phase");
  await expect(phase.getByText("PHASE 05", { exact: true })).toBeVisible();

  const guide = phase.locator(".architecture-guide");
  await expect(guide.locator("summary")).toHaveCount(13);
  await expect(guide.getByText("React presentation")).toBeVisible();
  await guide.getByText("05 / Target folder map").click();
  await expect(phase).not.toContainText("{{local_directory}}");
  await page
    .locator("#local-directory")
    .fill("D:\\Projects\\prompt-library-studio");
  await expect(phase.locator(".repository-request code")).toContainText(
    "dashboard, prompts",
  );
  await page.locator("#local-directory").clear();
  const folderMap = phase.getByRole("button", {
    name: "Copy target folder map",
  });
  await folderMap.click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "prompt-library-studio/",
  );
  const copy = phase.getByRole("button", { name: "Copy architecture request" });
  await expect(copy).toBeDisabled();
  await page
    .getByRole("textbox", { name: "Project name" })
    .fill("future-project");
  await expect(phase.locator(".architecture-guide .code-body")).toContainText(
    "future-project/",
  );
  await expect(
    phase.locator(".architecture-guide .code-body"),
  ).not.toContainText("prompts/");
  await page
    .locator(".repository-phase")
    .getByRole("textbox", { name: "Local directory" })
    .fill("D:\\Projects\\future-project");
  const prompt = phase.locator(".repository-request code");
  await expect(prompt).not.toContainText("dashboard, prompts");
  await expect(prompt).toContainText("future-project");
  await expect(prompt).toContainText("D:\\Projects\\future-project");
  await expect(prompt).toContainText("Do not implement business features");
  await expect(prompt).toContainText("transactional outbox");
  await expect(prompt).toContainText("user opt-in for cloud sync");
  await expect(prompt).toContainText("Do not build the sync engine");
  await expect(copy).toBeEnabled();
  await copy.click();
  expect(
    (await page.evaluate(() => navigator.clipboard.readText())).replace(
      /\r\n?/g,
      "\n",
    ),
  ).toBe(await prompt.textContent());
  await page.setViewportSize({ width: 390, height: 844 });
  await guide
    .locator("details")
    .evaluateAll((items) =>
      items.forEach((item) => item.setAttribute("open", "")),
    );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
