import { Actor, BrowseTheWeb, Click, Enter, Text, Visibility, actorCalled, task, question, interaction, type Target, type Task, type Question } from '../../screenplay/core';
import { LoginPageTargets } from './LoginPageTargets';

export const LoginPageTasks = {
    enterUsername: (username: string): Task =>
        task(`enter username ${username}`, async (actor) => {
            await actor.attemptsTo(Enter.theValue(username).into(LoginPageTargets.usernameInput));
        }),

    enterPassword: (password: string): Task =>
        task(`enter password ${password}`, async (actor) => {
            await actor.attemptsTo(Enter.theValue(password).into(LoginPageTargets.passwordInput));
        }),

    clickLogin: (): Task =>
        task('click login', async (actor) => {
            await actor.attemptsTo(Click.on(LoginPageTargets.loginButton));
        })
} as const;
