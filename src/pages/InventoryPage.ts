import { BasePage } from './BasePage';
import { CartPage } from './CartPage';
import { LoginPage } from './LoginPage';
import { WaitUtils } from '../utils/WaitUtils';
import { InventoryPageTasks } from './inventory-page/InventoryPageTasks';
import { InventoryPageQuestions } from './inventory-page/InventoryPageQuestions';

export class InventoryPage extends BasePage {
    constructor(page: any) {
        super(page);
    }

    public async isInventoryPageDisplayed(): Promise<boolean> {
        return this.asksDisplayedTitle();
    }

    public async getTitleText(): Promise<string> {
        return this.actor.asks(InventoryPageQuestions.titleText());
    }

    public async getAllProductNames(): Promise<string[]> {
        return this.actor.asks(InventoryPageQuestions.allProductNames());
    }

    public async getAllProductPrices(): Promise<number[]> {
        return this.actor.asks(InventoryPageQuestions.allProductPrices());
    }

    public async getProductCount(): Promise<number> {
        return this.actor.asks(InventoryPageQuestions.productCount());
    }

    public async sortBy(visibleText: string): Promise<void> {
        await this.actor.attemptsTo(InventoryPageTasks.sortBy(visibleText));
    }

    public async sortByValue(value: string): Promise<void> {
        await this.actor.attemptsTo(InventoryPageTasks.sortByValue(value));
    }

    public async getSelectedSortOption(): Promise<string> {
        return this.actor.asks(InventoryPageQuestions.selectedSortOption());
    }

    public async addProductToCart(productName: string): Promise<void> {
        await this.actor.attemptsTo(InventoryPageTasks.addProductToCart(productName));
    }

    public async removeProductFromCart(productName: string): Promise<void> {
        await this.actor.attemptsTo(InventoryPageTasks.removeProductFromCart(productName));
    }

    public async getCartCount(): Promise<number> {
        return this.actor.asks(InventoryPageQuestions.cartCount());
    }

    public async openCart(): Promise<CartPage> {
        await this.actor.attemptsTo(InventoryPageTasks.openCart());
        return new CartPage(WaitUtils as any);
    }

    public async openProductDetails(productName: string): Promise<void> {
        await this.actor.attemptsTo(InventoryPageTasks.openProductDetails(productName));
    }

    public async getDetailsProductName(): Promise<string> {
        return this.actor.asks(InventoryPageQuestions.detailsProductName());
    }

    public async getDetailsProductPrice(): Promise<number> {
        return this.actor.asks(InventoryPageQuestions.detailsProductPrice());
    }

    public async backToProducts(): Promise<void> {
        await this.actor.attemptsTo(InventoryPageTasks.backToProducts());
    }

    public async openMenu(): Promise<void> {
        await this.actor.attemptsTo(InventoryPageTasks.openMenu());
    }

    public async closeMenu(): Promise<void> {
        await this.actor.attemptsTo(InventoryPageTasks.closeMenu());
    }

    public async resetAppState(): Promise<void> {
        await this.actor.attemptsTo(InventoryPageTasks.resetAppState());
    }

    public async logout(): Promise<LoginPage> {
        await this.actor.attemptsTo(InventoryPageTasks.logout());
        return new LoginPage(WaitUtils as any);
    }

    private async asksDisplayedTitle(): Promise<boolean> {
        return this.actor.asks(InventoryPageQuestions.isInventoryPageDisplayed());
    }
}
