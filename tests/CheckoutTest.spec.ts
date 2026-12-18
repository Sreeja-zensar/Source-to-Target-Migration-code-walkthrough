import { test, expect } from '@playwright/test';
import { CartPage } from '../src/pages/CartPage';
import { CheckoutPage } from '../src/pages/CheckoutPage';
import { DBUtil } from '../src/utils/DBUtil';
import { InventoryPage } from '../src/pages/InventoryPage';
import { LoginPage } from '../src/pages/LoginPage';

export class CheckoutTest {}

test.describe('CheckoutTest', () => {
  test('completeCheckoutTest', async ({ page }) => {
    const users = await DBUtil.getUsersByType('VALID');
    const user = users[0];
    const product = 'Sauce Labs Backpack';

    const inventoryPage = await new LoginPage(page).login(user[0], user[1]);
    expect(await inventoryPage.isInventoryPageDisplayed()).toBeTruthy();

    await inventoryPage.addProductToCart(product);
    expect(await inventoryPage.getCartCount()).toBe(1);

    const cartPage = await inventoryPage.openCart();
    expect(await cartPage.getCartItemCount()).toBe(1);
    expect((await cartPage.getCartItemNames()).includes(product)).toBeTruthy();

    const checkoutPage = await cartPage.clickCheckout();
    await checkoutPage.enterCustomerDetails('Sreeja', 'Demo', '600001');
    await checkoutPage.clickContinue();

    expect(await checkoutPage.getItemTotal()).toBe(await DBUtil.getProductPrice(product));

    await checkoutPage.clickFinish();
    expect(await checkoutPage.isOrderComplete()).toBeTruthy();

    await DBUtil.saveOrder(user[0], 'Sreeja', 'Demo', '600001', 1, 'COMPLETED');
    expect(await DBUtil.getLatestOrderStatus(user[0])).toBe('COMPLETED');
  });

  test('checkoutMissingFirstNameTest', async ({ page }) => {
    const users = await DBUtil.getUsersByType('VALID');
    const user = users[0];

    const inventoryPage = await new LoginPage(page).login(user[0], user[1]);
    await inventoryPage.addProductToCart('Sauce Labs Onesie');
    const checkoutPage = await (await inventoryPage.openCart()).clickCheckout();

    await checkoutPage.enterCustomerDetails('', 'Demo', '600001');
    await checkoutPage.clickContinue();
    expect(await checkoutPage.getErrorMessage()).toBe('Error: First Name is required');
  });
});
