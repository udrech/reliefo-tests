# Reliefo e2e Tests

## Installation Chromium

```bash
npx playwright install chromium
```

## Playwright Aufruf Beispiele (nur Chromium)

* Alle Kunden Test ausführen, Ausgabe als Liste

  ```bash
  npx playwright test tests/customer.spec.ts --project=chromium --reporter=list
  ```

* "Kunde erstellen" Test ausführen, Anzeige im Browser (headed)
  
  ```bash
  npx playwright test tests/customer.spec.ts --grep "Kunde erstellen" --project=chromium --headed
  ```

* "Kunde erstellen" Test ausführen im Debug Modus
  
  ```bash
  npx playwright test tests/customer.spec.ts --grep "Kunde erstellen" --project=chromium --debug
  ```

* Alle Tests ausführen, Ausgabe als Liste

  ```bash
  npx playwright test --project=chromium --reporter=list
  ```

* Alle Tests ausführen mit 1 Worker, Ausgabe als Liste

  ```bash
  npx playwright test --project=chromium --reporter=list --workers=1
  ```
