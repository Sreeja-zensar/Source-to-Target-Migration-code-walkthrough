import type { Page } from '@playwright/test';

import { Actor, BrowseTheWeb, actorCalled } from '../screenplay/core';
import { InventoryPage } from './InventoryPage';
import { LoginPageQuestions } from './login-page/LoginPageQuestions';
import { LoginPageTasks } from './login-page/LoginPageTasks';

export class LoginPage {
    protected readonly actor: Actor;

    public constructor(page: Page) {
        this.actor = actorCalled('LoginPage user', page);
    }

    public async loginAs(user: string, pass: string): Promise<InventoryPage> {
        await this.actor.attemptsTo(LoginPageTasks.loginAs(user, pass));
        return new InventoryPage(BrowseTheWeb.as(this.actor));
    }

    public async errorText(): Promise<string> {
        return await this.actor.asks(LoginPageQuestions.errorText());
    }
}
