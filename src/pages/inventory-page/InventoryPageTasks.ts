import { Actor, BrowseTheWeb, Click, Enter, Text, Visibility, actorCalled, task, question, interaction, type Target, type Task, type Question } from '../../screenplay/core';
import { InventoryPageTargets } from './InventoryPageTargets';

export const InventoryPageTasks = {
    sortBy: (visibleText: string): Task =>
        task(`sort by ${visibleText}`, async (actor) => {
            const page = BrowseTheWeb.as(actor);
            await interaction(`select ${visibleText}`, async () => {
                await page.locator('.product_sort_container').selectOption({ label: visibleText });
            }).performAs(actor);
        }),
    sortByValue: (value: string): Task =>
        task(`sort by value ${value}`, async (actor) => {
            const page = BrowseTheWeb.as(actor);
            await interaction(`select ${value}`, async () => {
                await page.locator('.product_sort_container').selectOption(value);
            }).performAs(actor);
        }),
    addProductToCart: (productName: string): Task =>
        task(`add ${productName} to cart`, async (actor) => {
            const page = BrowseTheWeb.as(actor);
            await interaction(`click add ${productName}`, async () => {
                await page.locator(`xpath=//div[text()='${productName}']/ancestor::div[@class='inventory_item']//button`).click();
            }).performAs(actor);
        }),
    removeProductFromCart: (productName: string): Task =>
        task(`remove ${productName} from cart`, async (actor) => {
            const page = BrowseTheWeb.as(actor);
            await interaction(`click remove ${productName}`, async () => {
                await page.locator(`xpath=//div[text()='${productName}']/ancestor::div[@class='inventory_item']//button[text()='Remove']`).click();
            }).performAs(actor);
        }),
    openCart: (): Task =>
        task('open cart', async (actor) => {
            await actor.attemptsTo(Click.on(InventoryPageTargets.cartLink(BrowseTheWeb.as(actor))));
        }),
    openProductDetails: (productName: string): Task =>
        task(`open product details for ${productName}`, async (actor) => {
            const page = BrowseTheWeb.as(actor);
            await interaction(`open details ${productName}`, async () => {
                await page.locator(`xpath=//div[contains(@class,'inventory_item_name')][text()='${productName}']`).click();
            }).performAs(actor);
        }),
    backToProducts: (): Task =>
        task('back to products', async (actor) => {
            await actor.attemptsTo(Click.on(InventoryPageTargets.backToProducts(BrowseTheWeb.as(actor))));
        }),
    openMenu: (): Task =>
        task('open menu', async (actor) => {
            await actor.attemptsTo(Click.on(InventoryPageTargets.menuButton(BrowseTheWeb.as(actor))));
        }),
    closeMenu: (): Task =>
        task('close menu', async (actor) => {
            await actor.attemptsTo(Click.on(InventoryPageTargets.closeMenu(BrowseTheWeb.as(actor))));
        }),
    resetAppState: (): Task =>
        task('reset app state', async (actor) => {
            await actor.attemptsTo(
                InventoryPageTasks.openMenu(),
                Click.on(InventoryPageTargets.resetAppLink(BrowseTheWeb.as(actor))),
                InventoryPageTasks.closeMenu()
            );
        }),
    logout: (): Task =>
        task('logout', async (actor) => {
            await actor.attemptsTo(
                InventoryPageTasks.openMenu(),
                interaction('javascript click logout', async () => {
                    await BrowseTheWeb.as(actor).locator('#logout_sidebar_link').evaluate((el) => (el as HTMLElement).click());
                }),
            );
        }),
};
