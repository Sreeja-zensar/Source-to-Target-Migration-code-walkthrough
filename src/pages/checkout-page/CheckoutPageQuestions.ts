import { Actor, BrowseTheWeb, Click, Enter, Text, Visibility, actorCalled, task, question, interaction, type Target, type Task, type Question } from '../../screenplay/core';
import { CheckoutPageTargets } from './CheckoutPageTargets';

export const CheckoutPageQuestions = {
  errorMessage: (): Question =>
    question('error message', async (actor) => actor.asks(Text.of(CheckoutPageTargets.errorMessage(BrowseTheWeb.as(actor).page())))),

  itemTotal: (): Question =>
    question('item total', async (actor) => {
      const text = await actor.asks(Text.of(CheckoutPageTargets.itemTotalLabel(BrowseTheWeb.as(actor).page())));
      return Number.parseDouble ? Number.parseDouble(text.substring(text.indexOf('$') + 1)) : parseFloat(text.substring(text.indexOf('$') + 1));
    }),

  totalText: (): Question =>
    question('total text', async (actor) => actor.asks(Text.of(CheckoutPageTargets.totalLabel(BrowseTheWeb.as(actor).page())))),

  completeHeader: (): Question =>
    question('complete header', async (actor) => actor.asks(Text.of(CheckoutPageTargets.completeHeader(BrowseTheWeb.as(actor).page())))),

  orderComplete: (): Question =>
    question('order complete', async (actor) => {
      const header = await actor.asks(Text.of(CheckoutPageTargets.completeHeader(BrowseTheWeb.as(actor).page())));
      const text = await actor.asks(Text.of(CheckoutPageTargets.completeHeader(BrowseTheWeb.as(actor).page())));
      return text === 'Thank you for your order!';
    })
};
