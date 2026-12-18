import { test, expect } from '@playwright/test';
import { DBUtil } from '../src/utils/DBUtil';
import { InventoryPage } from '../src/pages/InventoryPage';
import { LoginPage } from '../src/pages/LoginPage';

test.describe('LoginTest', () => {
    /** Test data comes from the database (test_users table). */
    const invalidUsersRows: [string, string, string][] = [];

    test.beforeAll(async () => {
        const lockedUsers = await DBUtil.getUsersByType('LOCKED');
        const invalidTypeUsers = await DBUtil.getUsersByType('INVALID');
        const rows = [...lockedUsers, ...invalidTypeUsers];
        for (const row of rows) {
            invalidUsersRows.push(row as [string, string, string]);
        }
    });

    test('validLoginTest', async ({ page }) => {
        const validUsers = await DBUtil.getUsersByType('VALID');
        const user = validUsers[0];

        const loginPage = new LoginPage(page);
        expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();

        const inventoryPage = await loginPage.login(user[0], user[1]);
        expect(await inventoryPage.isInventoryPageDisplayed()).toBeTruthy();
        expect(await inventoryPage.getPageTitle()).toBe('Swag Labs');
    });

    for (const row of invalidUsersRows) {
        const [username, password, expectedError] = row;
        test(`invalidLoginTest - ${username}`, async ({ page }) => {
            const loginPage = new LoginPage(page);
            await loginPage.login(username, password);
            expect(await loginPage.getErrorMessage()).toBe(expectedError);
        });
    }

    test('emptyUsernameTest', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.enterPassword('secret_sauce');
        await loginPage.clickLogin();
        expect(await loginPage.getErrorMessage()).toBe('Epic sadface: Username is required');
    });

    test('logoutTest', async ({ page }) => {
        const validUsers = await DBUtil.getUsersByType('VALID');
        const user = validUsers[0];

        const inventoryPage = await new LoginPage(page).login(user[0], user[1]);
        expect(await inventoryPage.isInventoryPageDisplayed()).toBeTruthy();

        const loginPage = await inventoryPage.logout();
        expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
    });
});
