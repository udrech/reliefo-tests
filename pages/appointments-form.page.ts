import { Locator, Page } from '@playwright/test';
import { selectOption } from './common';

/** Terminformular: global (/termine/neu) oder in der Kunden-Ansicht (ohne Kundenauswahl). */
export class AppointmentsFormPage {
  readonly customer: Locator;
  readonly day: Locator;
  readonly month: Locator;
  readonly year: Locator;
  readonly hour: Locator;
  readonly minute: Locator;
  readonly therapy: Locator;
  readonly saveBackButton: Locator;

  constructor(private readonly page: Page) {
    this.customer = page.getByTestId('appointment-customerId');
    this.day = page.getByTestId('appointment-appointmentDate-day');
    this.month = page.getByTestId('appointment-appointmentDate-month');
    this.year = page.getByTestId('appointment-appointmentDate-year');
    this.hour = page.getByTestId('appointment-appointmentTime-hour');
    this.minute = page.getByTestId('appointment-appointmentTime-minute');
    this.therapy = page.getByTestId('appointment-therapyId');
    this.saveBackButton = page.getByTestId('appointment-save-back');
  }

  async selectCustomer(text: string) {
    await selectOption(this.page, this.customer, text);
  }

  async selectTherapy(text: string) {
    await selectOption(this.page, this.therapy, text);
  }
}
