# Playwright Skills Overview

## playwright-test-authoring

# Playwright Test Authoring

## Purpose
Create reliable, readable, maintainable end-to-end tests with `@playwright/test`.
Prefer JavaScriptT unless the project already uses TypeScript. Follow the repository's
existing conventions instead of introducing a new structure unnecessarily.

## Before changing code
1. Inspect `package.json`, `playwright.config.*`, existing tests, fixtures, page objects,
   and CI configuration.
2. Identify the project's language, module system, base URL, browser projects, test
   naming convention, and existing helper patterns.
3. Reuse installed dependencies. Do not install packages unless required and approved.
4. D...

## playwright-debugging

# Playwright Debugging

## Investigation workflow
1. Reproduce the failure with the smallest relevant test command.
2. Read the full error, call log, stack trace, and test title before editing code.
3. Inspect the failing locator and the page state at the failure point.
4. Check whether the issue is a product defect, test defect, environment issue,
   test-data issue, or timing/race condition.
5. Make the smallest evidence-based fix.
6. Re-run the failing test, then related tests.

## Useful commands
```bash
npx playwright test
npx playwright test tests/example.spec.js
npx playwright test -g "login"
npx playwright test --headed
npx playwright...

## playwright-api-testing

# Playwright API Testing

## General rules
- Inspect existing API helpers, authentication, environment configuration, and
  endpoint contracts before writing tests.
- Use Playwright's built-in `request` fixture or `APIRequestContext`.
- Do not invent endpoint paths, payload fields, status codes, or response schemas.
  Use API documentation, application code, existing tests, or supplied examples.
- Keep API tests independent and use dedicated test data.
- Do not call production endpoints for destructive testing without explicit approval.

## Example
```js
const { test, expect } = require('@playwright/test');

test('returns the current user pro...

## playwright-parallel-ci

# Playwright Parallel Execution and CI

## Understand the concepts
- **Workers:** Playwright test-runner worker processes that execute tests. A worker
  runs tests in its own process and browser context lifecycle.
- **Parallel execution:** Multiple tests can run at the same time, subject to
  Playwright configuration and test-file/describe settings.
- **Sharding:** Splits the overall test suite into separate subsets, commonly
  executed by separate CI jobs using `--shard=1/4`, `--shard=2/4`, etc.
- **Workers and shards are different:** Each shard is a separate test-runner
  invocation; each invocation may itself use multiple workers.

## Crit...
