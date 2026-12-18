import type { Page } from '@playwright/test';
import { type Target } from '../../screenplay/core';

export const BasePageTargets = {
    element: (selector: string): Target => (page: Page) => page.locator(selector),
};
