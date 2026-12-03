import { test, expect } from '@playwright/test';
import { TherapiesListPage } from '../pages/therapies-list.page';
import { TherapiesFormPage } from '../pages/therapies-form.page';

let therapyId: number | undefined;

test.afterEach(async ({ request }) => {
  if (therapyId) {
    await request.delete(`/api/therapies/${therapyId}`);
    therapyId = undefined;
  }
});

test('Massage erstellen', async ({ page }) => {
  const therapiesList = new TherapiesListPage(page);
  const therapiesForm = new TherapiesFormPage(page);
  const name = `Test-${Date.now()}`;

  await therapiesList.goto();
  await therapiesList.newButton.click();

  await therapiesForm.name.fill(name);
  await therapiesForm.nameOnBill.fill('Rücken-, Nackenmassage');
  await therapiesForm.description.fill('Ganzkörpermassage');
  await therapiesForm.duration.fill('60');
  await therapiesForm.price.fill('90');
  await therapiesForm.validFromDay.fill('01');
  await therapiesForm.validFromMonth.fill('01');
  await therapiesForm.validFromYear.fill('2026');

  const response = page.waitForResponse((r) => r.url().endsWith('/api/therapies') && r.request().method() === 'POST');
  await therapiesForm.saveButton.click();
  therapyId = (await (await response).json()).id;

  await expect(page).toHaveURL('/massagen');
  const row = therapiesList.row(name);
  await expect(row).toContainText('Rücken-, Nackenmassage');
  await expect(row).toContainText('Ganzkörpermassage');
  await expect(row).toContainText('60');
  await expect(row).toContainText('90');
  await expect(row).toContainText('01.01.2026');
  await expect(row).toContainText('unbegrenzt');
});
