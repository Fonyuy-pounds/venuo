import { expect, test } from '@playwright/test';

/**
 * Directive §16.2 journey #1: discover → purchase → ticket (mobile money).
 * Runs against the mock data layer (NEXT_PUBLIC_ENABLE_MSW default), so the
 * payment resolves to SUCCESSFUL after a few polls rather than hitting a
 * real provider — see services/mocks/fixtures.ts.
 */
test('attendee can select tickets, pay, and reach a confirmed status', async ({ page }) => {
  await page.goto('/fr/shows/bamenda/kora-pulse-night-1');

  const buyButton = page.getByRole('button', { name: 'Acheter des billets' });
  await expect(buyButton.first()).toBeVisible();

  const increaseStandard = page.getByRole('button', {
    name: 'Augmenter la quantité pour Standard',
  });

  if (await increaseStandard.isVisible()) {
    await increaseStandard.click();
    await buyButton.first().click();
  } else {
    // Mobile (<1024px): sticky bar opens the light-themed bottom Sheet
    await buyButton.first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Augmenter la quantité pour Standard' }).click();
    await dialog.getByRole('button', { name: 'Acheter des billets' }).click();
  }

  await expect(page).toHaveURL(/\/checkout\/show-bamenda-001\?/, { timeout: 15_000 });

  await page.getByRole('button', { name: 'Continuer' }).click();

  await page.fill('#checkout-name', 'Talla Mireille');
  await page.fill('#checkout-phone', '677123456');
  await page.fill('#checkout-email', 'mireille@example.com');
  await page.getByRole('button', { name: 'Continuer' }).click();

  await expect(page.locator('#checkout-momo-phone')).toHaveValue('677123456');
  await page.getByRole('button', { name: 'Payer maintenant' }).click();
  await expect(page).toHaveURL(/\/checkout\/status\/VNU-MOCK-/, { timeout: 15_000 });

  await expect(page.getByRole('button', { name: 'Voir les billets' })).toBeVisible({
    timeout: 15_000,
  });
});
