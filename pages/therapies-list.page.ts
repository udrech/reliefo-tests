import { Locator, Page } from '@playwright/test';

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
}
