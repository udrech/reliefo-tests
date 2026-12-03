import { Locator, Page } from '@playwright/test';
import { confirmDelete } from './common';

export class MedicalHistoryListPage {
  readonly newButton: Locator;
  readonly rows: Locator;

  constructor(private readonly page: Page) {
    this.newButton = page.getByTestId('medical-history-record-new');
    this.rows = page.getByTestId('medical-history-record-row');
  }

  async gotoCustomer(customerId: number) {
    await this.page.goto(`/kunden/${customerId}/krankengeschichte`);
  }

  row(text: string) {
    return this.rows.filter({ hasText: text });
  }

  async edit(text: string) {
    await this.row(text).getByTestId('medical-history-record-edit').click();
  }

  async delete(text: string) {
    await this.row(text).getByTestId('medical-history-record-delete').click();
    await confirmDelete(this.page);
  }
}
