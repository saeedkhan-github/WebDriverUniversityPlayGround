import type { Locator, Page } from '@playwright/test';

/**
 * Returns the AI Playground widget card (`.card`) whose heading matches `heading`,
 * so locators can be scoped to one widget.
 *
 * Matching follows getByRole: a string matches any heading that contains it, case-insensitively
 * (e.g. 'Flaky Loader'); pass a RegExp for stricter matching.
 */
export function playgroundCard(page: Page, heading: string | RegExp): Locator {
  return page.locator('.card').filter({
    has: page.getByRole('heading', { name: heading }),
  });
}
