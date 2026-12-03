import { Locator, Page } from '@playwright/test';
import { confirmDelete } from './common';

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

  async edit(text: string) {
    await this.row(text).getByTestId('customer-edit').click();
  }

  async delete(text: string) {
    await this.row(text).getByTestId('customer-delete').click();
    await confirmDelete(this.page);
  }
}
