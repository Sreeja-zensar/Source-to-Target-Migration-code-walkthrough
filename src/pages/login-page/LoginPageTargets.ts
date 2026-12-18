import type { Page } from '@playwright/test';
import { type Target } from '../../screenplay/core';

export const LoginPageTargets = {
    usernameInput: (page: Page): ReturnType<Page['locator']> => page.locator('#user-name'),
    passwordInput: (page: Page): ReturnType<Page['locator']> => page.locator('#password'),
    loginButton: (page: Page): ReturnType<Page['locator']> => page.locator('#login-button'),
    errorMessage: (page: Page): ReturnType<Page['locator']> => page.locator("h3[data-test='error']"),
    logo: (page: Page): ReturnType<Page['locator']> => page.locator('.login_logo')
} as const satisfies Record<string, Target>;
