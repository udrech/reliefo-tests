import { Locator, Page } from '@playwright/test';

export class StatisticsPage {
  readonly heading: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Statistiken', level: 1 });
  }

  async goto() {
    await this.page.goto('/statistiken');
  }
}
