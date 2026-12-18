import { expect, test } from '@playwright/test';
import { DBUtil } from '../src/utils/DBUtil';
import { InventoryPage } from '../src/pages/InventoryPage';
import { LoginPage } from '../src/pages/LoginPage';

test.describe('ProductTest', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const users = await DBUtil.getUsersByType('VALID');
    const user = users[0];
    const loginPage = new LoginPage(page);
    inventoryPage = await loginPage.login(user[0], user[1]);
    await expect(inventoryPage.isInventoryPageDisplayed()).toBeTruthy();
  });

  test('product list on the UI matches the products in the database', async ({ page }) => {
    const uiNames = await inventoryPage.getAllProductNames();
    const dbNames = await DBUtil.getAllProductNames();
    await expect(inventoryPage.getProductCount()).toBe(6);
    await expect(uiNames.includes(dbNames as unknown as string)).toBeTruthy();
  });

  test('sort by Name (Z to A)', async ({ page }) => {
    await inventoryPage.sortBy('Name (Z to A)');

    const actual = await inventoryPage.getAllProductNames();
    const expected = [...actual].sort().reverse();
    await expect(actual).toEqual(expected);
  });

  test('sort by Price (low to high)', async ({ page }) => {
    await inventoryPage.sortByValue('lohi');

    const actual = await inventoryPage.getAllProductPrices();
    const expected = [...actual].sort((a, b) => a - b);
    await expect(actual).toEqual(expected);
    await expect(inventoryPage.getSelectedSortOption()).toBe('Price (low to high)');
  });

  test('add and remove products updates the cart badge', async ({ page }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.getCartCount()).toBe(2);

    await inventoryPage.removeProductFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.getCartCount()).toBe(1);
  });

  test('product details page shows the same price as the database', async ({ page }) => {
    const product = 'Sauce Labs Fleece Jacket';
    await inventoryPage.openProductDetails(product);

    await expect(inventoryPage.getDetailsProductName()).toBe(product);
    await expect(inventoryPage.getDetailsProductPrice()).toBe(await DBUtil.getProductPrice(product));
  });
});
