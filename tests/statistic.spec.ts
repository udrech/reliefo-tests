import { test, expect } from '../fixtures';
import { StatisticsPage } from '../pages/statistics.page';

test('Statistik anzeigen', async ({ page }) => {
  const statistics = new StatisticsPage(page);
  const apiErrors: string[] = [];
  page.on('response', (r) => {
    if (r.url().includes('/api/') && r.status() >= 400) apiErrors.push(`${r.status()} ${r.url()}`);
  });

  await statistics.goto();

  await test.step('Anzahl Massagen pro Monat (aktuelles Jahr)', async () => {
    await statistics.appointmentsPerMonthTab.click();
    await expect(statistics.appointmentsPerMonthChart).toBeVisible();
  });

  await test.step('Anzahl Massagen pro Kunde (aktuelles Jahr)', async () => {
    await statistics.appointmentsPerCustomerTab.click();
    await expect(statistics.appointmentsPerCustomerChart).toBeVisible();
  });

  await test.step('Einnahmen pro Monat (aktuelles Jahr)', async () => {
    await statistics.incomePerMonthTab.click();
    await expect(statistics.incomePerMonthTotal).toBeVisible();
  });

  await test.step('Einnahmen pro Kunde (aktuelles Jahr)', async () => {
    await statistics.incomePerCustomerTab.click();
    await expect(statistics.incomePerCustomerTotal).toBeVisible();
  });

  expect(apiErrors).toEqual([]);
});
