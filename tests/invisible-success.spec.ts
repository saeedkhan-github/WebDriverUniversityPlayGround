import { test, expect } from '@playwright/test';
import { playgroundCard } from './helpers/cards';

// Widget 16 ("Invisible Success") is a false-positive trap: on a valid submit the success
// message is written into #ghost-result, but that element has `visibility: hidden`, so it is
// never shown to the user. A toBeVisible() check on it would always fail; the test asserts
// its text and that it stays hidden.

const CARD_HEADING = '16. Invisible Success';

test.describe('16. Invisible Success', () => {
  test.beforeEach(async ({ page }) => {
    // An empty path resolves to baseURL itself (the AI Playground index.html).
    await page.goto('');

    const heading = playgroundCard(page, CARD_HEADING).getByRole('heading', { name: CARD_HEADING });
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeInViewport();
  });

  test('email input is shown empty and editable', async ({ page }) => {
    const emailInput = playgroundCard(page, CARD_HEADING).locator('#ghost-email');

    await expect(emailInput).toBeVisible();
    await expect(emailInput).toBeEditable();
    await expect(emailInput).toHaveAttribute('type', 'email');
    await expect(emailInput).toHaveValue('');
  });

  test('invalid email shows the validation error', async ({ page }) => {
    const card = playgroundCard(page, CARD_HEADING);
    const emailError = card.locator('#ghost-email-err');

    await expect(emailError).toBeHidden();

    await card.locator('#ghost-email').fill('not-an-email');
    await card.locator('#ghost-submit').click();

    await expect(emailError).toBeVisible();
    await expect(emailError).toHaveText('Valid email required');
    await expect(card.locator('#ghost-result')).toHaveText('');
  });

  test('valid email writes the confirmation to the hidden #ghost-result', async ({ page }) => {
    const card = playgroundCard(page, CARD_HEADING);
    const email = 'qa.tester@example.com';

    await card.locator('#ghost-email').fill(email);
    await card.locator('#ghost-submit').click();

    await expect(card.locator('#ghost-email-err')).toBeHidden();

    // The text is set about 600 ms after the click; toHaveText retries until it appears.
    const ghostResult = card.locator('#ghost-result');
    await expect(ghostResult).toHaveText(`Form submitted successfully. Confirmation sent to ${email}.`);
    await expect(ghostResult).toBeHidden();
    await expect(card.locator('#ghost-submit')).toHaveText('Submit');
  });
});
