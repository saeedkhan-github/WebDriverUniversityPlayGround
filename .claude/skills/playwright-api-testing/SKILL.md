---
name: playwright-api-testing
description: Build and maintain API tests with Playwright's APIRequestContext. Use when testing REST endpoints, authentication, request payloads, response schemas, status codes, setup, or API-assisted UI test data.
---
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

test('returns the current user profile', async ({ request }) => {
  const response = await request.get('/api/profile');

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toHaveProperty('id');
});
```

The endpoint above is illustrative; replace it with a verified project endpoint.

## Authentication and configuration
- Prefer `baseURL` in Playwright config for a known API origin.
- Read tokens and credentials from environment variables or approved CI secrets.
- Never hard-code or print real credentials.
- Use the project's actual authentication mechanism.
- Keep tokens out of source control, test reports, and debug logs.

## Assertions
Validate relevant layers:
- HTTP status and success/failure state
- Response content type where relevant
- Required response fields and data types
- Important business values
- Error response structure for negative cases
- Headers or cookies only when they are part of the contract

Avoid asserting the entire response body if unrelated fields can legitimately change.

## API-assisted UI tests
API calls may be used to create or prepare test data when that makes UI tests faster
and more reliable. The test should still verify the user-facing behaviour through
the browser when the requirement is a UI behaviour.

Use `try/finally` or project fixtures for cleanup when appropriate. Ensure cleanup
does not hide the original test failure.

## Reporting
State which endpoint and scenario were tested, what was asserted, and the actual
result. Redact sensitive values.
