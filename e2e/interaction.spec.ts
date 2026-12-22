import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const scrollToSection = (page: Page, name: string) =>
  page.getByRole("region", { name }).evaluate((section) => section.scrollIntoView({ block: "center" }));

test("scrolling and hovering reshape the scene", async ({ page }) => {
  await page.goto("/");
  const scene = page.getByTestId("scene");
  await expect(scene).toHaveAttribute("data-shape", "globe");
  await scrollToSection(page, "Featured projects");
  await expect(scene).toHaveAttribute("data-shape", "code");
  const card = page.getByRole("article").filter({ hasText: "Movooks" });
  // Hovering a card that is still sliding in misses it and makes the browser scroll away
  await expect(card.locator("..")).toHaveCSS("opacity", "1");
  await card.hover();
  await expect(scene).toHaveAttribute("data-shape", "reel");
  await page.mouse.move(5, 300);
  await expect(scene).toHaveAttribute("data-shape", "code");
});

test("each project page section has its own shape", async ({ page }) => {
  await page.goto("/projects");
  const projects = [["Movooks", "reel"], ["AI Expense Tracker", "phone"], ["Squeez", "compress"], ["CCWC", "document"]];
  for (const [name, shape] of projects) {
    await scrollToSection(page, name);
    await expect(page.getByTestId("scene")).toHaveAttribute("data-shape", shape);
  }
});

test("the puzzle can be shuffled and played with the keyboard", async ({ page }) => {
  await page.goto("/");
  await scrollToSection(page, "Puzzle");
  const puzzle = page.getByTestId("puzzle");
  await expect(puzzle.locator("canvas")).toBeVisible();
  await page.getByRole("button", { name: "Shuffle" }).click();
  await expect(page.getByText("Moves: 0")).toBeVisible();
  const before = await puzzle.getAttribute("data-board");
  const cells = before!.split(",");
  await puzzle.press(cells.indexOf("0") % 4 === 0 ? "ArrowLeft" : "ArrowRight");
  await expect(page.getByText("Moves: 1")).toBeVisible();
  await expect(puzzle).not.toHaveAttribute("data-board", before!);
});

test("pausing animations is remembered after a reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Pause animations" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(page.getByRole("button", { name: "Play animations" })).toBeVisible();
});

test("the reduced motion setting starts the page paused", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(page.getByText("Click a tile to play.")).toBeAttached();
});
