import { test as base, expect, APIRequestContext, Page } from '@playwright/test';

/**
 * Legt Testdaten über die API an und löscht sie nach dem Test wieder
 * (in umgekehrter Reihenfolge). Quittungen werden nur als gelöscht markiert;
 * Kunden, Termine und Massagen mit Quittung bleiben deshalb in der DB stehen.
 */
export class Api {
  private readonly toDelete: string[] = [];

  constructor(private readonly request: APIRequestContext) {}

  uniqueName() {
    return `Test-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  }

  createCustomer(lastName: string) {
    return this.create('/api/customers', { lastName, firstName: 'Anna' });
  }

  createTherapy(name: string) {
    return this.create('/api/therapies', {
      name,
      nameOnBill: 'Klassische Massage',
      duration: 60,
      price: 120,
      validFrom: '2026-01-01T00:00:00Z',
    });
  }

  // 15.06.2030 10:30 Uhr Schweizer Zeit
  createAppointment(customer: { id: number }, therapy: { id: number }) {
    return this.create('/api/appointments', {
      customerId: customer.id,
      therapyId: therapy.id,
      appointmentTimestamp: '2030-06-15T08:30:00Z',
    });
  }

  createMedicalHistoryRecord(customer: { id: number }, note: string) {
    return this.create('/api/medicalhistoryrecords', {
      customerId: customer.id,
      historyTimestamp: '2026-03-10T08:15:00Z',
      historyType: 'Anamnese',
      note,
    });
  }

  createBill(customer: { id: number }, appointments: object[] = []) {
    return this.create('/api/bills', { customerId: customer.id, appointments });
  }

  /** Führt eine UI-Aktion aus, die einen Datensatz erstellt, und merkt ihn zum Aufräumen vor. */
  async trackCreated(page: Page, path: string, action: () => Promise<void>) {
    const response = page.waitForResponse((r) => r.url().endsWith(path) && r.request().method() === 'POST');
    await action();
    const created = await (await response).json();
    this.toDelete.push(`${path}/${created.id}`);
    return created;
  }

  async cleanup() {
    for (const path of this.toDelete.reverse()) {
      await this.request.delete(path);
    }
  }

  private async create(path: string, data: object) {
    const response = await this.request.post(path, { data });
    expect(response.ok(), `POST ${path}: ${response.status()}`).toBeTruthy();
    const created = await response.json();
    this.toDelete.push(`${path}/${created.id}`);
    return created;
  }
}

export const test = base.extend<{ api: Api }>({
  api: async ({ request }, use) => {
    const api = new Api(request);
    await use(api);
    await api.cleanup();
  },
});

export { expect };
