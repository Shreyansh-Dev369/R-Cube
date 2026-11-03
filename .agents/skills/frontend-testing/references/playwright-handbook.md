# Playwright E2E Testing Handbook

## Canonical E2E Flow with Accessibility Check
```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Checkout Flow", () => {
  test("completes checkout and passes accessibility audit", async ({ page }) => {
    await page.goto("/cart");
    
    // Check accessibility on load
    const accessibilityScan = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScan.violations).toEqual([]);

    // Fill shipping address
    await page.getByLabel("Full Name").fill("Ada Lovelace");
    await page.getByLabel("Email").fill("ada@example.com");
    await page.getByRole("button", { name: "Place Order" }).click();

    // Verify confirmation
    await expect(page.getByRole("heading", { name: "Order Confirmed" })).toBeVisible();
    await expect(page).toHaveURL(/\/order-confirmation/);
  });
});
```