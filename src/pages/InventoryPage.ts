import { Actor, BrowseTheWeb, Click, Enter, Text, Visibility, actorCalled, task, question, interaction, type Target, type Task, type Question } from '../screenplay/core';
import { InventoryPageTasks } from './inventory-page/InventoryPageTasks';
import { InventoryPageQuestions } from './inventory-page/InventoryPageQuestions';
import { InventoryPageTargets } from './inventory-page/InventoryPageTargets';
import type { Page } from '@playwright/test';

export class InventoryPage {
    protected readonly actor: Actor;

    constructor(page: Page) {
        this.actor = actorCalled('InventoryPage user', page);
    }

    public async title(): Promise<string> {
        return this.actor.asks(InventoryPageQuestions.title());
    }

    public async itemCount(): Promise<number> {
        return this.actor.asks(InventoryPageQuestions.itemCount());
    }

    public async addToCart(productId: string): Promise<this> {
        await this.actor.attemptsTo(InventoryPageTasks.addToCart(productId));
        return this;
    }

    public async cartCount(): Promise<number> {
        return this.actor.asks(InventoryPageQuestions.cartCount());
    }
}
