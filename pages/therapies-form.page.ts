import { Locator, Page } from '@playwright/test';

export class TherapiesFormPage {
  readonly name: Locator;
  readonly nameOnBill: Locator;
  readonly description: Locator;
  readonly duration: Locator;
  readonly price: Locator;
  readonly validFromDay: Locator;
  readonly validFromMonth: Locator;
  readonly validFromYear: Locator;
  readonly validToDay: Locator;
  readonly validToMonth: Locator;
  readonly validToYear: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.name = page.getByTestId('therapy-name');
    this.nameOnBill = page.getByTestId('therapy-nameOnBill');
    this.description = page.getByTestId('therapy-description');
    this.duration = page.getByTestId('therapy-duration');
    this.price = page.getByTestId('therapy-price');
    this.validFromDay = page.getByTestId('therapy-validFrom-day');
    this.validFromMonth = page.getByTestId('therapy-validFrom-month');
    this.validFromYear = page.getByTestId('therapy-validFrom-year');
    this.validToDay = page.getByTestId('therapy-validTo-day');
    this.validToMonth = page.getByTestId('therapy-validTo-month');
    this.validToYear = page.getByTestId('therapy-validTo-year');
    this.saveButton = page.getByTestId('therapy-save');
  }
}
