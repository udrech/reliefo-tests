import { Locator, Page } from '@playwright/test';

export class CustomersFormPage {
  readonly lastName: Locator;
  readonly firstName: Locator;
  readonly dateOfBirthDay: Locator;
  readonly dateOfBirthMonth: Locator;
  readonly dateOfBirthYear: Locator;
  readonly address: Locator;
  readonly zipCode: Locator;
  readonly city: Locator;
  readonly mobile: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.lastName = page.getByTestId('customer-lastName');
    this.firstName = page.getByTestId('customer-firstName');
    this.dateOfBirthDay = page.getByTestId('customer-dateOfBirth-day');
    this.dateOfBirthMonth = page.getByTestId('customer-dateOfBirth-month');
    this.dateOfBirthYear = page.getByTestId('customer-dateOfBirth-year');
    this.address = page.getByTestId('customer-address');
    this.zipCode = page.getByTestId('customer-zipCode');
    this.city = page.getByTestId('customer-city');
    this.mobile = page.getByTestId('customer-mobile');
    this.saveButton = page.getByTestId('customer-save');
  }
}
