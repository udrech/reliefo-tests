import { test, expect } from '../fixtures';
import { TherapiesListPage } from '../pages/therapies-list.page';
import { TherapiesFormPage } from '../pages/therapies-form.page';
import { toast } from '../pages/common';

test('Massage erstellen', async ({ page, api }) => {
  const therapiesList = new TherapiesListPage(page);
  const therapiesForm = new TherapiesFormPage(page);
  const name = api.uniqueName();

  await therapiesList.goto();
  await therapiesList.newButton.click();

  await therapiesForm.name.fill(name);
  await therapiesForm.nameOnBill.fill('Klassische Massage');
  await therapiesForm.description.fill('Ganzkörpermassage');
  await therapiesForm.duration.fill('60');
  await therapiesForm.price.fill('120');
  await therapiesForm.validFromDay.fill('01');
  await therapiesForm.validFromMonth.fill('01');
  await therapiesForm.validFromYear.fill('2026');
  await api.trackCreated(page, '/api/therapies', () => therapiesForm.saveButton.click());

  await expect(page).toHaveURL('/massagen');
  const row = therapiesList.row(name);
  await expect(row).toContainText('Klassische Massage');
  await expect(row).toContainText('Ganzkörpermassage');
  await expect(row).toContainText('60');
  await expect(row).toContainText('120');
  await expect(row).toContainText('01.01.2026');
  await expect(row).toContainText('unbegrenzt');
});

test('Massage bearbeiten', async ({ page, api }) => {
  const therapiesList = new TherapiesListPage(page);
  const therapiesForm = new TherapiesFormPage(page);
  const name = api.uniqueName();
  await api.createTherapy(name);

  await therapiesList.goto();
  await therapiesList.edit(name);
  await expect(therapiesForm.name).toHaveValue(name); // warten, bis die Massage geladen ist

  await therapiesForm.price.fill('130');
  await therapiesForm.validToDay.fill('31');
  await therapiesForm.validToMonth.fill('12');
  await therapiesForm.validToYear.fill('2030');
  await therapiesForm.saveButton.click();

  await expect(page).toHaveURL('/massagen');
  const row = therapiesList.row(name);
  await expect(row).toContainText('130');
  await expect(row).toContainText('31.12.2030');
});

test('Massage löschen', async ({ page, api }) => {
  const therapiesList = new TherapiesListPage(page);
  const name = api.uniqueName();
  await api.createTherapy(name);

  await therapiesList.goto();
  await therapiesList.delete(name);

  await expect(toast(page)).toContainText('Massage gelöscht');
  await expect(therapiesList.row(name)).toHaveCount(0);
});

test('Massage löschen, wenn bereits Termine existieren', async ({ page, api }) => {
  const therapiesList = new TherapiesListPage(page);
  const name = api.uniqueName();
  const customer = await api.createCustomer(name);
  const therapy = await api.createTherapy(name);
  await api.createAppointment(customer, therapy);

  await therapiesList.goto();
  await therapiesList.delete(name);

  await expect(toast(page)).toContainText('Löschen nicht möglich: Es gibt Termine für diese Therapie.');
  await expect(therapiesList.row(name)).toBeVisible();
});
