import { expect, test } from '@playwright/test';
import { InventoryPage } from '../src/pages/InventoryPage';
import { LoginPage } from '../src/pages/LoginPage';

test.describe('LoginTest', () => {
    test('validUserSeesInventory', async ({ page }) => {
        const inventory: InventoryPage = await new LoginPage(page).loginAs('standard_user', 'secret_sauce');
        expect(await inventory.title()).toBe('Products');
        expect(await inventory.itemCount() > 0).toBeTruthy();
    });

    test('lockedOutUserSeesError', async ({ page }) => {
        const login = new LoginPage(page);
        await login.loginAs('locked_out_user', 'secret_sauce');
        expect((await login.errorText()).includes('locked out')).toBeTruthy();
    });

    test('addingItemsUpdatesCartBadge', async ({ page }) => {
        const inventory: InventoryPage = await new LoginPage(page).loginAs('standard_user', 'secret_sauce');
        await inventory.addToCart('sauce-labs-backpack');
        await inventory.addToCart('sauce-labs-bike-light');
        expect(await inventory.cartCount()).toBe(2);
    });
});
