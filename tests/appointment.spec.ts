import { test, expect } from '../fixtures';
import { AppointmentsListPage } from '../pages/appointments-list.page';
import { AppointmentsFormPage } from '../pages/appointments-form.page';
import { toast } from '../pages/common';

test('Termin erstellen', async ({ page, api }) => {
  const appointmentsList = new AppointmentsListPage(page);
  const appointmentsForm = new AppointmentsFormPage(page);
  const name = api.uniqueName();
  await api.createCustomer(name);
  await api.createTherapy(name);

  await appointmentsList.goto();
  await appointmentsList.newButton.click();

  await appointmentsForm.selectCustomer(`${name} Anna`);
  await appointmentsForm.day.fill('15');
  await appointmentsForm.month.fill('06');
  await appointmentsForm.year.fill('2030');
  await appointmentsForm.hour.fill('10');
  await appointmentsForm.minute.fill('30');
  await appointmentsForm.selectTherapy(name);
  await api.trackCreated(page, '/api/appointments', () => appointmentsForm.saveBackButton.click());

  await expect(page).toHaveURL('/termine');
  const row = appointmentsList.row(name);
  await expect(row).toContainText('15.06.2030');
  await expect(row).toContainText('10:30');
  await expect(row).toContainText(`${name} Anna`);
  await expect(row).toContainText('60');
});

test('Termin bearbeiten', async ({ page, api }) => {
  const appointmentsList = new AppointmentsListPage(page);
  const appointmentsForm = new AppointmentsFormPage(page);
  const name = api.uniqueName();
  const customer = await api.createCustomer(name);
  const therapy = await api.createTherapy(name);
  await api.createAppointment(customer, therapy);

  await appointmentsList.goto();
  await appointmentsList.edit(name);
  await expect(appointmentsForm.hour).toHaveValue('10'); // warten, bis der Termin geladen ist

  await appointmentsForm.hour.fill('11');
  await appointmentsForm.minute.fill('45');
  await appointmentsForm.saveBackButton.click();

  await expect(page).toHaveURL(`/kunden/${customer.id}/termine`);
  await expect(appointmentsList.row(name)).toContainText('11:45');
});

test('Termin löschen', async ({ page, api }) => {
  const appointmentsList = new AppointmentsListPage(page);
  const name = api.uniqueName();
  const customer = await api.createCustomer(name);
  const therapy = await api.createTherapy(name);
  await api.createAppointment(customer, therapy);

  await appointmentsList.goto();
  await appointmentsList.delete(name);

  await expect(toast(page)).toContainText('Termin gelöscht');
  await expect(appointmentsList.row(name)).toHaveCount(0);
});

test('Termin löschen, wenn bereits Quittungen existieren', async ({ page, api }) => {
  const appointmentsList = new AppointmentsListPage(page);
  const name = api.uniqueName();
  const customer = await api.createCustomer(name);
  const therapy = await api.createTherapy(name);
  const appointment = await api.createAppointment(customer, therapy);
  await api.createBill(customer, [appointment]);

  await appointmentsList.goto();
  await appointmentsList.delete(name);

  await expect(toast(page)).toContainText('Löschen nicht möglich: Der Termin ist in einer Quittung enthalten.');
  await expect(appointmentsList.row(name)).toBeVisible();
});
