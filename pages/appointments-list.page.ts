import { Locator, Page } from '@playwright/test';
import { confirmDelete } from './common';

/** Terminliste: global (/termine) oder in der Kunden-Ansicht (/kunden/:id/termine). */
export class AppointmentsListPage {
  readonly newButton: Locator;
  readonly createBillButton: Locator;
  readonly rows: Locator;

  constructor(private readonly page: Page) {
    this.newButton = page.getByTestId('appointment-new');
    this.createBillButton = page.getByTestId('bill-new');
    this.rows = page.getByTestId('appointment-row');
  }

  async goto() {
    await this.page.goto('/termine');
  }

  async gotoCustomer(customerId: number) {
    await this.page.goto(`/kunden/${customerId}/termine`);
  }

  row(text: string) {
    return this.rows.filter({ hasText: text });
  }

  async select(text: string) {
    await this.row(text).getByTestId('appointment-select').click();
  }

  async edit(text: string) {
    await this.row(text).getByTestId('appointment-edit').click();
  }

  async delete(text: string) {
    await this.row(text).getByTestId('appointment-delete').click();
    await confirmDelete(this.page);
  }
}
