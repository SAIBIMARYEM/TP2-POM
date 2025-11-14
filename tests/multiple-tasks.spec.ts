import { test, expect } from '@playwright/test';

test('ajout et suppression de deux tâches', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    const input = page.getByPlaceholder('What needs to be done?');
    // pause pour voir l'état initial
    await page.pause();
    await input.fill('Acheter du pain');
    await page.keyboard.press('Enter');
    await input.fill('Aller courir');
    await page.keyboard.press('Enter');
    const painTask = page.getByText('Acheter du pain');
    await painTask.hover();
    await painTask.locator('xpath=../button').click();
    await expect(page.getByText('Aller courir')).toBeVisible();
    await expect(page.getByText('Acheter du pain')).not.toBeVisible();
    // pause pour voir l'état final
    await page.pause();
});
