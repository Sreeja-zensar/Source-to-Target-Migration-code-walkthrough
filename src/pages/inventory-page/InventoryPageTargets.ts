import type { Page } from '@playwright/test';
import { type Target } from '../../screenplay/core';

export const InventoryPageTargets = {
    title: (page: Page) => page.locator('.title'),
    items: (page: Page) => page.locator('.inventory_item'),
    cartBadge: (page: Page) => page.locator('.shopping_cart_badge'),
    addToCart: (productId: string): Target => (page: Page) => page.locator(`#add-to-cart-${productId}`),
};
