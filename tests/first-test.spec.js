import { expect, test } from '@playwright/test';

test('@login basic test', async ({ page }) => {
    await page.goto('https://google.com')
    await page.pause();
    await expect(page).toHaveTitle('Google');
})
 
