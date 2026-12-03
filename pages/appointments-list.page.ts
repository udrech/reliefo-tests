import { Locator, Page } from '@playwright/test';

export class AppointmentsListPage {
  readonly newButton: Locator;
  readonly rows: Locator;

  constructor(private readonly page: Page) {
    this.newButton = page.getByTestId('appointment-new');
    this.rows = page.getByTestId('appointment-row');
  }

  async goto() {
    await this.page.goto('/termine');
  }

  row(text: string) {
    return this.rows.filter({ hasText: text });
  }
}
