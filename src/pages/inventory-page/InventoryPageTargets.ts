import type { Page } from '@playwright/test';
import { type Target } from '../../screenplay/core';

export const InventoryPageTargets = {
    pageTitle: (page: Page): Target => (p: Page) => p.locator('.title'),
    cartLink: (page: Page): Target => (p: Page) => p.locator('.shopping_cart_link'),
    cartBadge: (page: Page): Target => (p: Page) => p.locator('.shopping_cart_badge'),
    productNames: (page: Page): Target => (p: Page) => p.locator('.inventory_item_name'),
    productPrices: (page: Page): Target => (p: Page) => p.locator('.inventory_item_price'),
    sortDropdown: (page: Page): Target => (p: Page) => p.locator('.product_sort_container'),
    detailsName: (page: Page): Target => (p: Page) => p.locator('.inventory_details_name'),
    detailsPrice: (page: Page): Target => (p: Page) => p.locator('.inventory_details_price'),
    backToProducts: (page: Page): Target => (p: Page) => p.locator('#back-to-products'),
    menuButton: (page: Page): Target => (p: Page) => p.locator('#react-burger-menu-btn'),
    logoutLink: (page: Page): Target => (p: Page) => p.locator('#logout_sidebar_link'),
    resetAppLink: (page: Page): Target => (p: Page) => p.locator('#reset_sidebar_link'),
    closeMenu: (page: Page): Target => (p: Page) => p.locator('#react-burger-cross-btn'),
    addButton: (productName: string): Target => (p: Page) =>
        p.locator(`xpath=//div[text()='${productName}']/ancestor::div[@class='inventory_item']//button`),
    removeButton: (productName: string): Target => (p: Page) =>
        p.locator(`xpath=//div[text()='${productName}']/ancestor::div[@class='inventory_item']//button[text()='Remove']`),
    productDetailsName: (productName: string): Target => (p: Page) =>
        p.locator(`xpath=//div[contains(@class,'inventory_item_name')][text()='${productName}']`),
};
