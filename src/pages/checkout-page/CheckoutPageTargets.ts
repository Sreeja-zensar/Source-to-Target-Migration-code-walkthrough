import type { Page } from '@playwright/test';
import { type Target } from '../../screenplay/core';

export const CheckoutPageTargets = {
  firstNameInput: (page: Page): Target => page.locator('#first-name'),
  lastNameInput: (page: Page): Target => page.locator('#last-name'),
  postalCodeInput: (page: Page): Target => page.locator('#postal-code'),
  continueButton: (page: Page): Target => page.locator('#continue'),
  errorMessage: (page: Page): Target => page.locator("h3[data-test='error']"),

  itemTotalLabel: (page: Page): Target => page.locator('.summary_subtotal_label'),
  totalLabel: (page: Page): Target => page.locator('.summary_total_label'),
  finishButton: (page: Page): Target => page.locator('#finish'),

  completeHeader: (page: Page): Target => page.locator('.complete-header'),
  backHomeButton: (page: Page): Target => page.locator('#back-to-products')
};
