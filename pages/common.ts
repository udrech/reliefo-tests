import { Locator, Page } from '@playwright/test';

export async function confirmDelete(page: Page) {
  await page.locator('.p-confirmdialog').getByRole('button', { name: 'Löschen', exact: true }).click();
}

export function toast(page: Page) {
  return page.locator('.p-toast');
}

/** Öffnet ein PrimeNG-Select und wählt die Option mit dem Text. */
export async function selectOption(page: Page, select: Locator, text: string) {
  await select.click();
  await page.getByRole('option').filter({ hasText: text }).click();
}
