import { Locator, Page } from '@playwright/test';
import { confirmDelete } from './common';

/** Quittungsliste: global (/quittungen) oder in der Kunden-Ansicht (/kunden/:id/quittungen). */
export class BillsListPage {
  readonly rows: Locator;

  constructor(private readonly page: Page) {
    this.rows = page.getByTestId('bill-row');
  }

  async goto() {
    await this.page.goto('/quittungen');
  }

  async gotoCustomer(customerId: number) {
    await this.page.goto(`/kunden/${customerId}/quittungen`);
  }

  row(text: string) {
    return this.rows.filter({ hasText: text });
  }

  async download(text: string) {
    const download = this.page.waitForEvent('download');
    await this.row(text).getByTestId('bill-download').click();
    return download;
  }

  async delete(text: string) {
    await this.row(text).getByTestId('bill-delete').click();
    await confirmDelete(this.page);
  }
}
