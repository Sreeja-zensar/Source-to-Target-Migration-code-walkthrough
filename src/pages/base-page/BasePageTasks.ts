import { Actor, BrowseTheWeb, Click, Enter, Text, Visibility, actorCalled, task, question, interaction, type Target, type Task, type Question } from '../../screenplay/core';
import { BasePageTargets } from './BasePageTargets';

export const BasePageTasks = {
    click: (locator: Target): Task =>
        task('click', async (actor: Actor) => {
            await actor.attemptsTo(Click.on(locator));
        }),

    clear: (locator: Target): Task =>
        task('clear', async (actor: Actor) => {
            await actor.attemptsTo(interaction('clear', async () => {
                await locator(BrowseTheWeb.as(actor)).fill('');
            }));
        }),

    sendKeys: (locator: Target, text: string): Task =>
        task(`type ${text}`, async (actor: Actor) => {
            await actor.attemptsTo(Enter.theValue(text).into(locator));
        }),
};
