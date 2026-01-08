import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
 
  await page.locator('#loginusername').fill('vaishalimore');

  await page.locator('#loginpassword').fill('Vaisha@123');
  await page.getByRole('button', { name: 'Log in' }).click();
});