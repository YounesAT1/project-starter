import { expect, test } from "@playwright/test";

test.describe("server-rendered homepage", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 640 } });

  test("renders at a narrow viewport without horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: "Project Starter" }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
  });
});

test("follows the system theme and persists a keyboard-selected override", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");

  const html = page.locator("html");
  const body = page.locator("body");
  await expect(html).toHaveClass("dark");
  const darkBackground = await body.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );

  const toggle = page.getByRole("button", { name: "Toggle color theme" });
  await toggle.press("Enter");
  await expect(html).toHaveClass("light");
  await expect(body).not.toHaveCSS("background-color", darkBackground);

  await page.reload();
  await expect(html).toHaveClass("light");
});
