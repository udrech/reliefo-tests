import { Locator, Page } from '@playwright/test';

export class CustomersListPage {
  readonly newButton: Locator;
  readonly rows: Locator;

  constructor(private readonly page: Page) {
    this.newButton = page.getByTestId('customer-new');
    this.rows = page.getByTestId('customer-row');
  }

  async goto() {
    await this.page.goto('/kunden');
  }

  row(text: string) {
    return this.rows.filter({ hasText: text });
  }
}
