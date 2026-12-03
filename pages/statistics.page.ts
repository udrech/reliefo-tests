import { Locator, Page } from '@playwright/test';

export class StatisticsPage {
  readonly appointmentsPerMonthTab: Locator;
  readonly appointmentsPerCustomerTab: Locator;
  readonly incomePerMonthTab: Locator;
  readonly incomePerCustomerTab: Locator;
  readonly appointmentsPerMonthChart: Locator;
  readonly appointmentsPerCustomerChart: Locator;
  readonly incomePerMonthTotal: Locator;
  readonly incomePerCustomerTotal: Locator;

  constructor(private readonly page: Page) {
    this.appointmentsPerMonthTab = page.getByTestId('statistic-tab-appointments-per-month');
    this.appointmentsPerCustomerTab = page.getByTestId('statistic-tab-appointments-per-customer');
    this.incomePerMonthTab = page.getByTestId('statistic-tab-income-per-month');
    this.incomePerCustomerTab = page.getByTestId('statistic-tab-income-per-customer');
    this.appointmentsPerMonthChart = page.getByTestId('statistic-appointments-per-month-chart').locator('canvas');
    this.appointmentsPerCustomerChart = page.getByTestId('statistic-appointments-per-customer-chart').locator('canvas');
    this.incomePerMonthTotal = page.getByTestId('statistic-income-per-month-footer');
    this.incomePerCustomerTotal = page.getByTestId('statistic-income-per-customer-footer');
  }

  async goto() {
    await this.page.goto('/statistiken');
  }
}
