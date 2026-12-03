---
name: playwright-debugging
description: Diagnose and fix failing, flaky, or slow Playwright tests. Use when investigating timeouts, locator failures, navigation issues, browser errors, traces, screenshots, retries, or CI-only failures.
---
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
npx playwright test --debug
npx playwright show-report
npx playwright show-trace test-results/<test-folder>/trace.zip
```

Use the package scripts already defined by the project when available.

## Common failure categories

### Locator timeout
- Confirm the element exists in the current page and is not inside an iframe.
- Prefer accessible role/name or label locators.
- Check whether the locator matches zero, one, or multiple elements.
- Scope repeated controls to a parent container.
- Check visibility, enabled state, overlays, and responsive layout.
- Do not solve locator failures by adding arbitrary fixed delays.

### Assertion timeout
- Confirm the expected result is correct and the app reaches that state.
- Use a web-first assertion such as `await expect(locator).toHaveText(...)`.
- Check whether the UI updates asynchronously or the test is asserting too early.
- Verify the test data and account state.

### Navigation or network failure
- Check the current URL, redirects, console errors, failed requests, and server status.
- Wait for the expected destination state rather than guessing a fixed delay.
- Do not assume `networkidle` is appropriate for apps with polling or persistent
  network connections.

### Flaky tests
- Look for shared accounts, shared records, order-dependent setup, and parallel
  collisions.
- Remove test-to-test dependencies.
- Create unique test data per test or worker where appropriate.
- Ensure setup and cleanup are isolated.
- Use retries as a diagnostic signal, not as the permanent fix for flaky behaviour.

### CI-only failures
- Compare local and CI Node versions, browser versions, OS dependencies,
  environment variables, base URL, secrets, and test data.
- Inspect CI artifacts: HTML report, trace, screenshot, and logs.
- Check resource pressure and excessive worker count.
- Do not disable tests or weaken assertions merely to get a green pipeline.

## Evidence-first fixes
When reporting a failure, include:
- Failing test and exact error
- Reproduction command
- Likely root cause and supporting evidence
- Code change made
- Re-run command and result

Do not claim a test passed unless it was actually executed successfully.
