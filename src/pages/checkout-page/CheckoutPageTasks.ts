import { Actor, BrowseTheWeb, Click, Enter, Text, Visibility, actorCalled, task, question, interaction, type Target, type Task, type Question } from '../../screenplay/core';
import { CheckoutPageTargets } from './CheckoutPageTargets';

export const CheckoutPageTasks = {
  enterCustomerDetails: (firstName, lastName, postalCode): Task =>
    task('enter customer details', async (actor) => {
      await actor.attemptsTo(
        Enter.theValue(firstName).into(CheckoutPageTargets.firstNameInput(BrowseTheWeb.as(actor).page())),
        Enter.theValue(lastName).into(CheckoutPageTargets.lastNameInput(BrowseTheWeb.as(actor).page())),
        Enter.theValue(postalCode).into(CheckoutPageTargets.postalCodeInput(BrowseTheWeb.as(actor).page()))
      );
    }),

  clickContinue: (): Task =>
    task('click continue', async (actor) => {
      await actor.attemptsTo(Click.on(CheckoutPageTargets.continueButton(BrowseTheWeb.as(actor).page())));
    }),

  clickFinish: (): Task =>
    task('click finish', async (actor) => {
      await actor.attemptsTo(Click.on(CheckoutPageTargets.finishButton(BrowseTheWeb.as(actor).page())));
    }),

  backHome: (): Task =>
    task('back home', async (actor) => {
      await actor.attemptsTo(Click.on(CheckoutPageTargets.backHomeButton(BrowseTheWeb.as(actor).page())));
    })
};
