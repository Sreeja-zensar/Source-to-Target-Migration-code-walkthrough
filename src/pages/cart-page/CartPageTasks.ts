import { Actor, BrowseTheWeb, Click, Enter, Text, Visibility, actorCalled, task, question, interaction, type Target, type Task, type Question } from '../../screenplay/core';
import { CartPageTargets } from './CartPageTargets';

export const CartPageTasks = {
  clickCheckout: (): Task =>
    task('click checkout', async (actor) => {
      await actor.attemptsTo(Click.on(CartPageTargets.checkoutButton(BrowseTheWeb.as(actor))));
    }),

  continueShopping: (): Task =>
    task('continue shopping', async (actor) => {
      await actor.attemptsTo(Click.on(CartPageTargets.continueShoppingButton(BrowseTheWeb.as(actor))));
    })
};
