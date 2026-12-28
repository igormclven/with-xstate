import { expect, test } from "@playwright/test";

test("loads the demo without browser errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });

  await page.goto("/");

  await expect(page.getByRole("heading", { name: "State machines in React" })).toBeVisible();
  await expect(page.getByText("999", { exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});

test("counter controls preserve the original behavior", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Increase count" }).click();
  await expect(page.getByText("1000", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Decrease count" }).click();
  await expect(page.getByText("999", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Reset" }).click();
  await expect(page.getByText("0", { exact: true })).toBeVisible();
});

test("toggle switches between Off and On", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("Off", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Toggle" }).click();
  await expect(page.getByText("On", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Toggle" }).click();
  await expect(page.getByText("Off", { exact: true })).toBeVisible();
});

test("controls work with the keyboard", async ({ page }) => {
  await page.goto("/");

  const increaseButton = page.getByRole("button", {
    name: "Increase count",
  });
  await increaseButton.focus();
  await expect(increaseButton).toBeFocused();
  await page.keyboard.press("Enter");

  await expect(page.getByText("1000", { exact: true })).toBeVisible();
});

test("does not overflow horizontally on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );

  expect(hasOverflow).toBe(false);
});
