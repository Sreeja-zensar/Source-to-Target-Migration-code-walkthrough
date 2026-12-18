import { BrowseTheWeb, Click, Enter, interaction, task, type Question, type Target, type Task } from '../../screenplay/core';
import { LoginPageTargets } from './LoginPageTargets';

export const LoginPageTasks = {
    loginAs: (user: string, pass: string): Task =>
        task(`login as ${user}`, async (actor) => {
            const page = BrowseTheWeb.as(actor);
            await page.locator('#user-name').fill(user);
            await page.locator('#password').fill(pass);
            await page.locator('#login-button').click();
        })
} as const;
