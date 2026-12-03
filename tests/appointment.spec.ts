import { test, expect } from '@playwright/test';
import { AppointmentsListPage } from '../pages/appointments-list.page';
import { AppointmentsFormPage } from '../pages/appointments-form.page';

const name = `Test-${Date.now()}`;
let customerId: number;
let therapyId: number;
let appointmentId: number | undefined;

// Ein Termin braucht einen Kunden und eine Massage: diese werden über die API angelegt.
test.beforeEach(async ({ request }) => {
  const customer = await request.post('/api/customers', {
    data: { lastName: name, firstName: 'Anna' },
  });
  customerId = (await customer.json()).id;

  const therapy = await request.post('/api/therapies', {
    data: { name, nameOnBill: 'Klassische Massage', duration: 60, price: 120, validFrom: '2026-01-01T00:00:00Z' },
  });
  therapyId = (await therapy.json()).id;
});

// Aufräumen in umgekehrter Reihenfolge: Termin, Kunde, Massage.
test.afterEach(async ({ request }) => {
  if (appointmentId) {
    await request.delete(`/api/appointments/${appointmentId}`);
    appointmentId = undefined;
  }
  await request.delete(`/api/customers/${customerId}`);
  await request.delete(`/api/therapies/${therapyId}`);
});

test('Termin erstellen', async ({ page }) => {
  const appointmentsList = new AppointmentsListPage(page);
  const appointmentsForm = new AppointmentsFormPage(page);

  await appointmentsList.goto();
  await appointmentsList.newButton.click();

  await appointmentsForm.selectCustomer(`${name} Anna`);
  await appointmentsForm.day.fill('15');
  await appointmentsForm.month.fill('06');
  await appointmentsForm.year.fill('2030');
  await appointmentsForm.hour.fill('10');
  await appointmentsForm.minute.fill('30');
  await appointmentsForm.selectTherapy(name);

  const response = page.waitForResponse((r) => r.url().endsWith('/api/appointments') && r.request().method() === 'POST');
  await appointmentsForm.saveBackButton.click();
  appointmentId = (await (await response).json()).id;

  await expect(page).toHaveURL('/termine');
  const row = appointmentsList.row(name);
  await expect(row).toContainText('15.06.2030');
  await expect(row).toContainText('10:30');
  await expect(row).toContainText(`${name} Anna`);
  await expect(row).toContainText('60');
});
