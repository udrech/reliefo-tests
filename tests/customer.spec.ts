import { test, expect } from '@playwright/test';
import { CustomersListPage } from '../pages/customers-list.page';
import { CustomersFormPage } from '../pages/customers-form.page';

let customerId: number | undefined;

test.afterEach(async ({ request }) => {
  if (customerId) {
    await request.delete(`/api/customers/${customerId}`);
    customerId = undefined;
  }
});

test('Kunde erstellen', async ({ page }) => {
  const customersList = new CustomersListPage(page);
  const customersForm = new CustomersFormPage(page);
  const lastName = `Test-${Date.now()}`;

  await customersList.goto();
  await customersList.newButton.click();

  await customersForm.lastName.fill(lastName);
  await customersForm.firstName.fill('Anna');
  await customersForm.dateOfBirthDay.fill('01');
  await customersForm.dateOfBirthMonth.fill('02');
  await customersForm.dateOfBirthYear.fill('1975');
  await customersForm.address.fill('Hauptstrasse 27');
  await customersForm.zipCode.fill('9400');
  await customersForm.city.fill('Rorschach');
  await customersForm.mobile.fill('078 123 45 67');

  const response = page.waitForResponse((r) => r.url().endsWith('/api/customers') && r.request().method() === 'POST');
  await customersForm.saveButton.click();
  customerId = (await (await response).json()).id;

  await expect(page).toHaveURL('/kunden');
  const row = customersList.row(lastName);
  await expect(row).toContainText(lastName);
  await expect(row).toContainText('Anna');
  await expect(row).toContainText('01.02.1975');
  await expect(row).toContainText('078 123 45 67');
});
