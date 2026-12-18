import { BrowseTheWeb, question, type Question } from '../../screenplay/core';
import { LoginPageTargets } from './LoginPageTargets';

export const LoginPageQuestions = {
    errorText: (): Question<string> =>
        question('error text', async (actor) => {
            const page = BrowseTheWeb.as(actor);
            const error = LoginPageTargets.error(page);
            await error.waitFor({ state: 'visible' });
            return await error.innerText();
        })
} as const;
