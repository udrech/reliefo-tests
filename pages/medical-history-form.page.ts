import { Locator, Page } from '@playwright/test';
import { selectOption } from './common';

export class MedicalHistoryFormPage {
  readonly day: Locator;
  readonly month: Locator;
  readonly year: Locator;
  readonly hour: Locator;
  readonly minute: Locator;
  readonly type: Locator;
  readonly note: Locator;
  readonly saveButton: Locator;

  constructor(private readonly page: Page) {
    this.day = page.getByTestId('medical-history-record-historyDate-day');
    this.month = page.getByTestId('medical-history-record-historyDate-month');
    this.year = page.getByTestId('medical-history-record-historyDate-year');
    this.hour = page.getByTestId('medical-history-record-historyTime-hour');
    this.minute = page.getByTestId('medical-history-record-historyTime-minute');
    this.type = page.getByTestId('medical-history-record-historyType');
    this.note = page.getByTestId('medical-history-record-note');
    this.saveButton = page.getByTestId('medical-history-record-save');
  }

  async selectType(text: string) {
    await selectOption(this.page, this.type, text);
  }
}
