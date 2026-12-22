import { expect, test } from "./fixtures";

const ROUTES = [
  { path: "/", heading: /Building clean and scalable/ },
  { path: "/projects", heading: "Things I’ve built" },
  { path: "/about", heading: "About Me" },
];

for (const { path, heading } of ROUTES) {
  test(`${path} opens directly with its 3D scene`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    await expect(page.getByTestId("scene").locator("canvas")).toBeVisible();
  });

  test(`${path} has no sideways scrolling on a phone`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("navigation changes page, scrolls to the top and reshapes the scene", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("region", { name: "Contact" }).scrollIntoViewIfNeeded();
  await page.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByTestId("scene")).toHaveAttribute("data-shape", "code");
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test("an unknown address goes to the home page", async ({ page }) => {
  await page.goto("/does-not-exist");
  await expect(page).toHaveURL(/\/$/);
});

test("contact and resume links point to the right places", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByRole("region", { name: "Introduction" });
  await expect(hero.getByRole("link", { name: "Resume" })).toHaveAttribute("href", /drive\.google\.com/);
  await expect(hero.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/gauravtak");
  await expect(hero.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /linkedin\.com\/in\//);
  await expect(hero.getByRole("link", { name: "Email" })).toHaveAttribute("href", /^mailto:/);
});
