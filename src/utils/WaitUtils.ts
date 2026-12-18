import { expect, type Locator, type Page } from '@playwright/test';
import { ConfigReader } from './ConfigReader';

export class WaitUtils {
    public static async waitForVisible(page: Page, locator: Locator): Promise<Locator> {
        await expect(locator).toBeVisible({ timeout: ConfigReader.getInt('explicitWait') * 1000 });
        return locator;
    }

    public static async waitForClickable(page: Page, locator: Locator): Promise<Locator> {
        await expect(locator).toBeEnabled({ timeout: ConfigReader.getInt('explicitWait') * 1000 });
        return locator;
    }

    public static async waitForUrlContains(page: Page, text: string): Promise<boolean> {
        await expect(page).toHaveURL(new RegExp(text), { timeout: ConfigReader.getInt('explicitWait') * 1000 });
        return true;
    }

    /** Legacy habit kept on purpose for the demo: hard-coded sleeps. */
    public static async hardWait(millis: number): Promise<void> {
        await new Promise<void>((resolve) => {
            setTimeout(resolve, millis);
        });
    }
}
