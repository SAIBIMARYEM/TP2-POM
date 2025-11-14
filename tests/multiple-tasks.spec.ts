import { test } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

test('ajout et suppression de deux tâches', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await page.pause();
    await todoPage.addTask('Acheter du pain');
    await todoPage.addTask('Aller courir');
    await todoPage.deleteTask('Acheter du pain');
    await todoPage.isTaskVisible('Aller courir');
    await todoPage.isTaskNotVisible('Acheter du pain');
    await page.pause();
});
