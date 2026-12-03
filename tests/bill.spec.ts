import { test, expect } from '../fixtures';
import { BillsListPage } from '../pages/bills-list.page';
import { toast } from '../pages/common';

test('Quittung herunterladen', async ({ page, api }) => {
  const billsList = new BillsListPage(page);
  const name = api.uniqueName();
  const customer = await api.createCustomer(name);
  const bill = await api.createBill(customer);

  await billsList.goto();
  const download = await billsList.download(name);

  expect(download.suggestedFilename()).toBe(bill.filename);
});

test('Quittung löschen', async ({ page, api }) => {
  const billsList = new BillsListPage(page);
  const name = api.uniqueName();
  const customer = await api.createCustomer(name);
  await api.createBill(customer);

  await billsList.goto();
  await billsList.delete(name);

  await expect(toast(page)).toContainText('Quittung gelöscht');
  await expect(billsList.row(name)).toHaveCount(0);
});
