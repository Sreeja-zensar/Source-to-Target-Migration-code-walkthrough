import { BasePage } from './BasePage';
import { InventoryPage } from './InventoryPage';
import { WaitUtils } from '../utils/WaitUtils';

import { CheckoutPageTasks } from './checkout-page/CheckoutPageTasks';
import { CheckoutPageQuestions } from './checkout-page/CheckoutPageQuestions';

export class CheckoutPage extends BasePage {

    // ---- Step 1: Your information ----
    // ---- Step 2: Overview ----
    // ---- Complete ----

    public constructor(page) {
        super(page);
    }

    // ================= Step 1 =================

    public async enterCustomerDetails(firstName, lastName, postalCode) {
        await this.actor.attemptsTo(CheckoutPageTasks.enterCustomerDetails(firstName, lastName, postalCode));
    }

    public async clickContinue() {
        await this.actor.attemptsTo(CheckoutPageTasks.clickContinue());
    }

    public async getErrorMessage() {
        return this.actor.asks(CheckoutPageQuestions.errorMessage());
    }

    // ================= Step 2 =================

    public async getItemTotal() {
        return this.actor.asks(CheckoutPageQuestions.itemTotal());
    }

    public async getTotalText() {
        return this.actor.asks(CheckoutPageQuestions.totalText());
    }

    public async clickFinish() {
        await this.actor.attemptsTo(CheckoutPageTasks.clickFinish());
        WaitUtils.hardWait(500); // legacy: fixed sleep
    }

    // ================= Complete =================

    public async getCompleteHeader() {
        return this.actor.asks(CheckoutPageQuestions.completeHeader());
    }

    public async isOrderComplete() {
        return this.actor.asks(CheckoutPageQuestions.orderComplete());
    }

    public async backHome() {
        await this.actor.attemptsTo(CheckoutPageTasks.backHome());
        return new InventoryPage(this.page);
    }
}
