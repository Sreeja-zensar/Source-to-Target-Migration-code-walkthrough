import { Actor, BrowseTheWeb, Click, Enter, Text, Visibility, actorCalled, task, question, interaction, type Target, type Task, type Question } from '../../screenplay/core';
import { InventoryPageTargets } from './InventoryPageTargets';

export const InventoryPageTasks = {
    addToCart: (productId: string): Task =>
        task(`add product ${productId} to cart`, async (actor: Actor) => {
            await actor.attemptsTo(Click.on(InventoryPageTargets.addToCart(productId)));
        }),
};
