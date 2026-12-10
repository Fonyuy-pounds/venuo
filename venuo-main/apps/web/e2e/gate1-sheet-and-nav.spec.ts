import { expect, test } from '@playwright/test';

test.describe('Gate 1: Mobile bottom bar, light ticket sheet, and overflow checks', () => {
  test('Home has no horizontal overflow at 360px and 1280px and shows mobile bottom bar at 360px', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto('/en');

    const overflow360 = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow360).toBe(false);
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();

    await page.setViewportSize({ width: 1280, height: 800 });
    const overflow1280 = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow1280).toBe(false);
  });

  test('City Show opens light-themed ticket sheet on mobile and restores focus on Escape', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto('/en/shows/bamenda/kora-pulse-night-1');

    // Bottom bar is hidden on City Show page (sticky Get Tickets replaces it)
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeHidden();

    const trigger = page.getByRole('button', { name: 'Get Tickets' });
    await trigger.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('data-theme', 'light');

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });
});
