import type { Page } from '@playwright/test';
import { type Target } from '../../screenplay/core';

export const LoginPageTargets = {
    username: (page: Page): ReturnType<Page['locator']> => page.locator('#user-name'),
    password: (page: Page): ReturnType<Page['locator']> => page.locator('#password'),
    loginButton: (page: Page): ReturnType<Page['locator']> => page.locator('#login-button'),
    error: (page: Page): ReturnType<Page['locator']> => page.locator("[data-test='error']")
} as const satisfies Record<string, Target>;
