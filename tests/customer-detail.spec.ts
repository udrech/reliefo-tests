import { test, expect } from '../fixtures';
import { AppointmentsListPage } from '../pages/appointments-list.page';
import { AppointmentsFormPage } from '../pages/appointments-form.page';
import { BillsListPage } from '../pages/bills-list.page';
import { MedicalHistoryListPage } from '../pages/medical-history-list.page';
import { MedicalHistoryFormPage } from '../pages/medical-history-form.page';
import { toast } from '../pages/common';

test.describe('Kunde Ansicht', () => {
  test('Termin erstellen', async ({ page, api }) => {
    const appointmentsList = new AppointmentsListPage(page);
    const appointmentsForm = new AppointmentsFormPage(page);
    const name = api.uniqueName();
    const customer = await api.createCustomer(name);
    await api.createTherapy(name);

    await appointmentsList.gotoCustomer(customer.id);
    await appointmentsList.newButton.click();

    await appointmentsForm.day.fill('15');
    await appointmentsForm.month.fill('06');
    await appointmentsForm.year.fill('2030');
    await appointmentsForm.hour.fill('10');
    await appointmentsForm.minute.fill('30');
    await appointmentsForm.selectTherapy(name);
    await api.trackCreated(page, '/api/appointments', () => appointmentsForm.saveBackButton.click());

    await expect(page).toHaveURL(`/kunden/${customer.id}/termine`);
    const row = appointmentsList.row(name);
    await expect(row).toContainText('15.06.2030');
    await expect(row).toContainText('10:30');
  });

  test('Termin bearbeiten', async ({ page, api }) => {
    const appointmentsList = new AppointmentsListPage(page);
    const appointmentsForm = new AppointmentsFormPage(page);
    const name = api.uniqueName();
    const customer = await api.createCustomer(name);
    const therapy = await api.createTherapy(name);
    await api.createAppointment(customer, therapy);

    await appointmentsList.gotoCustomer(customer.id);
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

    await appointmentsList.gotoCustomer(customer.id);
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

    await appointmentsList.gotoCustomer(customer.id);
    await appointmentsList.delete(name);

    await expect(toast(page)).toContainText('Löschen nicht möglich: Der Termin ist in einer Quittung enthalten.');
    await expect(appointmentsList.row(name)).toBeVisible();
  });

  test('Quittung erstellen', async ({ page, api }) => {
    const appointmentsList = new AppointmentsListPage(page);
    const billsList = new BillsListPage(page);
    const name = api.uniqueName();
    const customer = await api.createCustomer(name);
    const therapy = await api.createTherapy(name);
    await api.createAppointment(customer, therapy);

    await appointmentsList.gotoCustomer(customer.id);
    await appointmentsList.select(name);
    const bill = await api.trackCreated(page, '/api/bills', () => appointmentsList.createBillButton.click());

    await expect(page).toHaveURL(`/kunden/${customer.id}/quittungen`);
    await expect(billsList.row(String(bill.billNumber))).toBeVisible();
  });

  test('Quittung herunterladen', async ({ page, api }) => {
    const billsList = new BillsListPage(page);
    const customer = await api.createCustomer(api.uniqueName());
    const bill = await api.createBill(customer);

    await billsList.gotoCustomer(customer.id);
    const download = await billsList.download(String(bill.billNumber));

    expect(download.suggestedFilename()).toBe(bill.filename);
  });

  test('Quittung löschen', async ({ page, api }) => {
    const billsList = new BillsListPage(page);
    const customer = await api.createCustomer(api.uniqueName());
    const bill = await api.createBill(customer);

    await billsList.gotoCustomer(customer.id);
    await billsList.delete(String(bill.billNumber));

    await expect(toast(page)).toContainText('Quittung gelöscht');
    await expect(billsList.row(String(bill.billNumber))).toHaveCount(0);
  });

  test('Krankengeschichte Eintrag erstellen', async ({ page, api }) => {
    const recordsList = new MedicalHistoryListPage(page);
    const recordsForm = new MedicalHistoryFormPage(page);
    const name = api.uniqueName();
    const customer = await api.createCustomer(name);
    const note = `${name} Rückenschmerzen`;

    await recordsList.gotoCustomer(customer.id);
    await recordsList.newButton.click();

    await recordsForm.day.fill('10');
    await recordsForm.month.fill('03');
    await recordsForm.year.fill('2026');
    await recordsForm.hour.fill('09');
    await recordsForm.minute.fill('15');
    await recordsForm.selectType('Anamnese');
    await recordsForm.note.fill(note);
    await api.trackCreated(page, '/api/medicalhistoryrecords', () => recordsForm.saveButton.click());

    await expect(page).toHaveURL(`/kunden/${customer.id}/krankengeschichte`);
    const row = recordsList.row(note);
    await expect(row).toContainText('10.03.2026');
    await expect(row).toContainText('09:15');
    await expect(row).toContainText('Anamnese');
  });

  test('Krankengeschichte Eintrag bearbeiten', async ({ page, api }) => {
    const recordsList = new MedicalHistoryListPage(page);
    const recordsForm = new MedicalHistoryFormPage(page);
    const name = api.uniqueName();
    const customer = await api.createCustomer(name);
    await api.createMedicalHistoryRecord(customer, `${name} Rückenschmerzen`);
    const newNote = `${name} Nackenschmerzen`;

    await recordsList.gotoCustomer(customer.id);
    await recordsList.edit(name);
    await expect(recordsForm.note).toHaveValue(`${name} Rückenschmerzen`); // warten, bis der Eintrag geladen ist

    await recordsForm.note.fill(newNote);
    await recordsForm.selectType('Verlauf');
    await recordsForm.saveButton.click();

    await expect(page).toHaveURL(`/kunden/${customer.id}/krankengeschichte`);
    await expect(recordsList.row(newNote)).toContainText('Verlauf');
  });

  test('Krankengeschichte Eintrag löschen', async ({ page, api }) => {
    const recordsList = new MedicalHistoryListPage(page);
    const name = api.uniqueName();
    const customer = await api.createCustomer(name);
    await api.createMedicalHistoryRecord(customer, `${name} Rückenschmerzen`);

    await recordsList.gotoCustomer(customer.id);
    await recordsList.delete(name);

    await expect(toast(page)).toContainText('Eintrag gelöscht');
    await expect(recordsList.row(name)).toHaveCount(0);
  });
});
