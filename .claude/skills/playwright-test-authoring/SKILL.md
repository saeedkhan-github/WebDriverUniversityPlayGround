---
name: playwright-test-authoring
description: Create, review, and improve reliable Playwright end-to-end tests in JavaScript or TypeScript. Use when adding test cases, choosing locators, writing assertions, handling forms, dialogs, modals, dynamic UI, or reviewing test quality.
---
# Playwright Test Authoring

## Purpose
Create reliable, readable, maintainable end-to-end tests with `@playwright/test`.
Prefer JavaScript unless the project already uses TypeScript. Follow the repository's
existing conventions instead of introducing a new structure unnecessarily.

## Before changing code
1. Inspect `package.json`, `playwright.config.*`, existing tests, fixtures, page objects,
   and CI configuration.
2. Identify the project's language, module system, base URL, browser projects, test
   naming convention, and existing helper patterns.
3. Reuse installed dependencies. Do not install packages unless required and approved.
4. Do not invent selectors, routes, API responses, or expected UI copy. Inspect the app,
   existing tests, or supplied requirements. If uncertain, state the assumption.

## Test design
- Write tests around user-visible behaviour and business outcomes.
- Keep each test independent and safe to run in any order.
- Use a clear Arrange → Act → Assert structure.
- Keep tests focused; avoid combining unrelated workflows in one test.
- Prefer deterministic test data and explicit setup/cleanup.
- Avoid relying on test execution order or shared mutable state.
- Use meaningful test and step names that explain the behaviour.
- Cover positive, negative, boundary, and relevant error scenarios.
- Do not assert implementation details unless the requirement specifically concerns them.

## Locators
Use this preference order:
1. `getByRole()` with accessible name
2. `getByLabel()`
3. `getByPlaceholder()`
4. `getByText()` when the text uniquely identifies the target
5. `getByTestId()` when semantic locators are not practical
6. CSS/XPath only as a last resort

Examples:
```js
await page.getByRole('button', { name: 'Sign in' }).click();
await page.getByLabel('Email address').fill('qa@example.com');
await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
```

- Scope ambiguous locators with `locator()`, `getByRole()`, or `filter()`.
- Avoid brittle selectors based on generated classes, DOM depth, or `nth()` unless
  the ordering is part of the requirement.
- Do not add arbitrary sleeps to make a locator work.

## Waiting and assertions
- Rely on Playwright's auto-waiting and web-first assertions.
- Use `await expect(locator).toBeVisible()` rather than reading a value once and
  asserting it with a plain synchronous check.
- Use `toHaveText`, `toContainText`, `toHaveURL`, `toHaveValue`, and
  `toBeEnabled` where appropriate.
- Use `waitForResponse()` only when a specific network response is part of the
  behaviour being tested.
- Never use `page.waitForTimeout()` as a normal synchronization strategy or any fixed   delay.
- For navigation, prefer assertions on the resulting URL or visible destination UI.
- Never assert text or existance alone -- the element my be in the DOM but not visible or off-screen.

## Dialogs, popups, frames, and downloads
- Register dialog handlers before the action that triggers the dialog.
- Use `page.waitForEvent('popup')` for popups and `page.waitForEvent('download')`
  for downloads, with the triggering action inside the event wait.
- Use `frameLocator()` for iframe content.
- Assert the resulting user-visible behaviour, not merely that an event fired.

## Test data and security
- Never commit real passwords, access tokens, private customer data, or production secrets.
- Read credentials from environment variables or the project's approved secret mechanism.
- Use dedicated test accounts and avoid destructive actions against production.
- Clean up data created by tests when practical.
- Do not log secrets or full sensitive payloads.

## Page Object Model
Use a page object when it reduces duplication or encapsulates a meaningful page/workflow.
Keep page objects focused on page interactions and reusable locators. Put business
assertions in tests unless the repository has an established alternative.
Do not create a page object for every tiny component automatically.

Example:
```js
class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.getByLabel('Email');
    this.password = page.getByLabel('Password');
    this.submitButton = page.getByRole('button', { name: 'Sign in' });
  }

  async login(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submitButton.click();
  }
}

module.exports = { LoginPage };
```

## Test output
- Keep tests compatible with the configured reporter and trace settings.
- Add screenshots or traces through Playwright configuration rather than custom
  screenshot code in every test.
- Avoid excessive console output.
- After changes, run the narrowest relevant test first, then the broader suite if
  feasible. Report exactly what was run and whether it passed.

## Review checklist
- [ ] Test is independent and deterministic.
- [ ] Locator reflects user-facing semantics where possible.
- [ ] Assertions use Playwright web-first expectations.
- [ ] No arbitrary sleeps.
- [ ] Test data and cleanup are handled safely.
- [ ] No secrets or personal data are committed.
- [ ] Naming and structure match the repository.
