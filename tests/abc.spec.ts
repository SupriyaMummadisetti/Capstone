import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://fint.greythr.com/');
  //await page.pause();
await page.waitForTimeout(5000);
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Greythr/);
});