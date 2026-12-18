import { Actor, BrowseTheWeb, Click, Enter, Text, Visibility, actorCalled, task, question, interaction, type Target, type Task, type Question } from '../../screenplay/core';
import { CartPageTargets } from './CartPageTargets';

export const CartPageQuestions = {
  cartItemCount: (): Question<number> =>
    question('cart item count', async (actor) => {
      const items = await CartPageTargets.cartItems(BrowseTheWeb.as(actor)).all();
      return items.length;
    }),

  cartItemNames: (): Question<string[]> =>
    question('cart item names', async (actor) => {
      const names: string[] = [];
      const items = await CartPageTargets.cartItemNames(BrowseTheWeb.as(actor)).all();
      for (const item of items) {
        names.push(await item.innerText());
      }
      return names;
    })
};
