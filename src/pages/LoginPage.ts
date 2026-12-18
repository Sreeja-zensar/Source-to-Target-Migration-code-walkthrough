import { BasePage } from './BasePage';
import { InventoryPage } from './InventoryPage';
import { LoginPageQuestions } from './login-page/LoginPageQuestions';
import { LoginPageTasks } from './login-page/LoginPageTasks';

export class LoginPage extends BasePage {
    constructor(page: import('@playwright/test').Page) {
        super(page);
    }

    public async isLoginPageDisplayed(): Promise<boolean> {
        return await this.actor.asks(LoginPageQuestions.isLoginPageDisplayed());
    }

    public async enterUsername(username: string): Promise<void> {
        await this.actor.attemptsTo(LoginPageTasks.enterUsername(username));
    }

    public async enterPassword(password: string): Promise<void> {
        await this.actor.attemptsTo(LoginPageTasks.enterPassword(password));
    }

    public async clickLogin(): Promise<void> {
        await this.actor.attemptsTo(LoginPageTasks.clickLogin());
    }

    public async login(username: string, password: string): Promise<InventoryPage> {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
        return new InventoryPage(this.page);
    }

    public async getErrorMessage(): Promise<string> {
        return await this.actor.asks(LoginPageQuestions.errorMessage());
    }
}
