import { test, expect } from '@playwright/test';
import { playgroundCard } from './helpers/cards';

test('Flaky Loader: load content and click the revealed button', async ({ page }) => {
  // An empty path resolves to baseURL itself (the AI Playground index.html).
  await page.goto('');

  const flakyCard = playgroundCard(page, 'Flaky Loader');

  await flakyCard.getByRole('button', { name: 'Load Content' }).click();

  // Content appears after a random 3–8 second delay, longer than the default 5s expect timeout.
  await expect(flakyCard.getByText('Content loaded successfully!')).toBeVisible({ timeout: 10_000 });

  const clickMeNow = flakyCard.getByRole('button', { name: 'Click Me Now' });
  await expect(clickMeNow).toBeVisible();
  await clickMeNow.click();

  // The toast in the bottom-right corner is shown by adding the "show" class (opacity change),
  // and it hides again after 2 seconds.
  const toast = page.locator('#toast');
  await expect(toast).toHaveClass(/\bshow\b/);
  await expect(toast).toHaveText('Flaky button clicked!');
});
