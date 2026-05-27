import { test, expect } from '@playwright/test';
import { skip } from 'node:test';
test.beforeAll(async () => {
  console.log('before all tests');
});

test.skip('test1', async ({ page }) => {
  await page.goto('https://demoqa.com/');
  await page.getByRole('link', { name: 'Elements' }).click();
  await page.getByRole('link', { name: 'Buttons' }).click();
  await page.getByRole('button', { name: 'Right Click Me' }).click();
await page.waitForTimeout(5000);

});



test.fixme('test2', async ({ page }) => {
  await page.goto('https://demoqa.com/');
  await page.getByRole('link', { name: 'Elements' }).click();
  await page.getByRole('link', { name: 'Check Box' }).click();
  await page.getByRole('link', { name: 'Buttons' }).click();
  await page.getByRole('button', { name: 'Double Click Me' }).click();
});