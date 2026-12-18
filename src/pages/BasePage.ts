import { Page } from '@playwright/test';
import { Actor, actorCalled } from '../screenplay/core';
import { BasePageTasks } from './base-page/BasePageTasks';
import { BasePageQuestions } from './base-page/BasePageQuestions';
import { BasePageTargets } from './base-page/BasePageTargets';
import { WaitUtils } from '../utils/WaitUtils';

export class BasePage {
    protected readonly page: Page;
    protected readonly actor: Actor;

    public constructor(page: Page) {
        this.page = page;
        this.actor = actorCalled('BasePage user', page);
    }

    protected async click(locator: import('@playwright/test').Locator): Promise<void> {
        await this.actor.attemptsTo(BasePageTasks.click(locator));
    }

    protected async clear(locator: import('@playwright/test').Locator): Promise<void> {
        await this.actor.attemptsTo(BasePageTasks.clear(locator));
    }

    protected async sendKeys(locator: import('@playwright/test').Locator, text: string): Promise<void> {
        await this.actor.attemptsTo(BasePageTasks.sendKeys(locator, text));
    }

    protected async getText(locator: import('@playwright/test').Locator): Promise<string> {
        return this.actor.asks(BasePageQuestions.getText(locator));
    }

    protected async isDisplayed(locator: import('@playwright/test').Locator): Promise<boolean> {
        return this.actor.asks(BasePageQuestions.isDisplayed(locator));
    }

    public async getPageTitle(): Promise<string> {
        return this.page.title();
    }

    public async getCurrentUrl(): Promise<string> {
        return this.page.url();
    }
}
