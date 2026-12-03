import { Locator, Page } from '@playwright/test';
import { confirmDelete } from './common';

export class TherapiesListPage {
  readonly newButton: Locator;
  readonly rows: Locator;

  constructor(private readonly page: Page) {
    this.newButton = page.getByTestId('therapy-new');
    this.rows = page.getByTestId('therapy-row');
  }

  async goto() {
    await this.page.goto('/massagen');
  }

  row(text: string) {
    return this.rows.filter({ hasText: text });
  }

  async edit(text: string) {
    await this.row(text).getByTestId('therapy-edit').click();
  }

  async delete(text: string) {
    await this.row(text).getByTestId('therapy-delete').click();
    await confirmDelete(this.page);
  }
}
