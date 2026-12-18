import { Actor, BrowseTheWeb, Click, Enter, Text, Visibility, actorCalled, task, question, interaction, type Target, type Task, type Question } from '../../screenplay/core';
import { InventoryPageTargets } from './InventoryPageTargets';

export const InventoryPageQuestions = {
    isInventoryPageDisplayed: (): Question<boolean> =>
        question('inventory page displayed', async (actor) => {
            const page = BrowseTheWeb.as(actor);
            await page.waitForURL(/inventory/);
            return page.locator('.title').innerText().then((text) => text === 'Products');
        }),
    titleText: (): Question<string> =>
        question('title text', async (actor) => {
            return BrowseTheWeb.as(actor).locator('.title').innerText();
        }),
    allProductNames: (): Question<string[]> =>
        question('all product names', async (actor) => {
            const page = BrowseTheWeb.as(actor);
            return Promise.all((await page.locator('.inventory_item_name').all()).map(async (l) => l.innerText()));
        }),
    allProductPrices: (): Question<number[]> =>
        question('all product prices', async (actor) => {
            const page = BrowseTheWeb.as(actor);
            const texts = await Promise.all((await page.locator('.inventory_item_price').all()).map(async (l) => l.innerText()));
            return texts.map((t) => parseFloat(t.replace('$', '')));
        }),
    productCount: (): Question<number> =>
        question('product count', async (actor) => {
            return BrowseTheWeb.as(actor).locator('.inventory_item_name').count();
        }),
    selectedSortOption: (): Question<string> =>
        question('selected sort option', async (actor) => {
            const page = BrowseTheWeb.as(actor);
            return page.locator('.product_sort_container').inputValue();
        }),
    cartCount: (): Question<number> =>
        question('cart count', async (actor) => {
            const page = BrowseTheWeb.as(actor);
            const badge = page.locator('.shopping_cart_badge');
            if ((await badge.count()) === 0) return 0;
            return Number(await badge.innerText());
        }),
    detailsProductName: (): Question<string> =>
        question('details product name', async (actor) => {
            return BrowseTheWeb.as(actor).locator('.inventory_details_name').innerText();
        }),
    detailsProductPrice: (): Question<number> =>
        question('details product price', async (actor) => {
            const text = await BrowseTheWeb.as(actor).locator('.inventory_details_price').innerText();
            return Number(text.replace('$', ''));
        }),
};
