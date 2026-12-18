import { Actor, BrowseTheWeb, Click, Enter, Text, Visibility, actorCalled, task, question, interaction, type Target, type Task, type Question } from '../../screenplay/core';
import { BasePageTargets } from './BasePageTargets';

export const BasePageQuestions = {
    getText: (locator: Target): Question<string> =>
        question('get text', async (actor: Actor) => {
            return await locator(BrowseTheWeb.as(actor)).innerText();
        }),

    isDisplayed: (locator: Target): Question<boolean> =>
        question('is displayed', async (actor: Actor) => {
            return await locator(BrowseTheWeb.as(actor)).isVisible();
        }),
};
