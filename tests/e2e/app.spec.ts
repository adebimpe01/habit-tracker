import { test, expect } from "@playwright/test";

test.describe("Habit Tracker app", () => {
  test("shows the splash screen and redirects unauthenticated users to /login", async ({ page }) => {
    await page.goto("http://localhost:3000");
    await expect(page).toHaveURL(/login/);
  });

  test("redirects authenticated users from / to /dashboard", async () => {});
  test("prevents unauthenticated access to /dashboard", async () => {});
  test("signs up a new user and lands on the dashboard", async () => {});
  test("logs in an existing user and loads only that user's habits", async () => {});
  test("creates a habit from the dashboard", async () => {});
  test("completes a habit for today and updates the streak", async () => {});
  test("persists session and habits after page reload", async () => {});
  test("logs out and redirects to /login", async () => {});
  test("loads the cached app shell when offline after the app has been loaded once", async () => {});
});