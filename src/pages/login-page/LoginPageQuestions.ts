import { Actor, BrowseTheWeb, Click, Enter, Text, Visibility, actorCalled, task, question, interaction, type Target, type Task, type Question } from '../../screenplay/core';
import { LoginPageTargets } from './LoginPageTargets';

export const LoginPageQuestions = {
    isLoginPageDisplayed: (): Question<boolean> =>
        question('is login page displayed', async (actor) => {
            return await actor.asks(Visibility.of(LoginPageTargets.logo)) && await actor.asks(Visibility.of(LoginPageTargets.loginButton));
        }),

    errorMessage: (): Question<string> =>
        question('error message', async (actor) => {
            return await actor.asks(Text.of(LoginPageTargets.errorMessage));
        })
} as const;
