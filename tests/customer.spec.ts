import { test, expect } from '../fixtures';
import { CustomersListPage } from '../pages/customers-list.page';
import { CustomersFormPage } from '../pages/customers-form.page';
import { toast } from '../pages/common';

test('Kunde erstellen', async ({ page, api }) => {
  const customersList = new CustomersListPage(page);
  const customersForm = new CustomersFormPage(page);
  const lastName = api.uniqueName();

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
  await api.trackCreated(page, '/api/customers', () => customersForm.saveButton.click());

  await expect(page).toHaveURL('/kunden');
  const row = customersList.row(lastName);
  await expect(row).toContainText(lastName);
  await expect(row).toContainText('Anna');
  await expect(row).toContainText('01.02.1975');
  await expect(row).toContainText('078 123 45 67');
});

test('Kunde bearbeiten', async ({ page, api }) => {
  const customersList = new CustomersListPage(page);
  const customersForm = new CustomersFormPage(page);
  const customer = await api.createCustomer(api.uniqueName());

  await customersList.goto();
  await customersList.edit(customer.lastName);
  await expect(customersForm.lastName).toHaveValue(customer.lastName); // warten, bis der Kunde geladen ist

  await customersForm.firstName.fill('Berta');
  await customersForm.mobile.fill('079 987 65 43');
  await customersForm.saveButton.click();

  await expect(page).toHaveURL('/kunden');
  const row = customersList.row(customer.lastName);
  await expect(row).toContainText('Berta');
  await expect(row).toContainText('079 987 65 43');
});

test('Kunde löschen, wenn bereits Termine existieren', async ({ page, api }) => {
  const customersList = new CustomersListPage(page);
  const name = api.uniqueName();
  const customer = await api.createCustomer(name);
  const therapy = await api.createTherapy(name);
  await api.createAppointment(customer, therapy);

  await customersList.goto();
  await customersList.delete(name);

  await expect(toast(page)).toContainText('Löschen nicht möglich: Kunde hat Termine.');
  await expect(customersList.row(name)).toBeVisible();
});

test('Kunde löschen, wenn bereits Quittungen existieren', async ({ page, api }) => {
  const customersList = new CustomersListPage(page);
  const name = api.uniqueName();
  const customer = await api.createCustomer(name);
  await api.createBill(customer);

  await customersList.goto();
  await customersList.delete(name);

  await expect(toast(page)).toContainText('Löschen nicht möglich: Kunde hat Quittungen.');
  await expect(customersList.row(name)).toBeVisible();
});

test('Kunde löschen, wenn bereits Krankengeschichte Einträge existieren', async ({ page, api }) => {
  const customersList = new CustomersListPage(page);
  const name = api.uniqueName();
  const customer = await api.createCustomer(name);
  await api.createMedicalHistoryRecord(customer, 'Rückenschmerzen');

  await customersList.goto();
  await customersList.delete(name);

  await expect(toast(page)).toContainText('Löschen nicht möglich: Kunde hat KG-Einträge.');
  await expect(customersList.row(name)).toBeVisible();
});
