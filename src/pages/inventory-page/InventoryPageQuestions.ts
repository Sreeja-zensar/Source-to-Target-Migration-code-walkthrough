import { Actor, BrowseTheWeb, Click, Enter, Text, Visibility, actorCalled, task, question, interaction, type Target, type Task, type Question } from '../../screenplay/core';
import { InventoryPageTargets } from './InventoryPageTargets';

export const InventoryPageQuestions = {
    title: (): Question<string> =>
        question('inventory page title', async (actor: Actor) => {
            const page = BrowseTheWeb.as(actor);
            return await page.locator('.title').innerText();
        }),

    itemCount: (): Question<number> =>
        question('inventory page item count', async (actor: Actor) => {
            const page = BrowseTheWeb.as(actor);
            return await page.locator('.inventory_item').count();
        }),

    cartCount: (): Question<number> =>
        question('shopping cart item count', async (actor: Actor) => {
            const page = BrowseTheWeb.as(actor);
            const text = await page.locator('.shopping_cart_badge').innerText();
            return parseInt(text, 10);
        }),
};
