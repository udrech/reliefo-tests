import { test, expect } from '../fixtures';
import { StatisticsPage } from '../pages/statistics.page';

test('Statistik anzeigen', async ({ page }) => {
  const statistics = new StatisticsPage(page);
  const apiErrors: string[] = [];
  page.on('response', (r) => {
    if (r.url().includes('/api/') && r.status() >= 400) apiErrors.push(`${r.status()} ${r.url()}`);
  });

  await statistics.goto();
  await expect(statistics.heading).toBeVisible();
  await page.waitForLoadState('networkidle');

  expect(apiErrors).toEqual([]);
});
