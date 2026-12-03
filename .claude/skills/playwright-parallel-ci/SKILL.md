---
name: playwright-parallel-ci
description: Configure and reason about Playwright workers, parallel execution, sharding, retries, and CI pipelines. Use when speeding up suites, splitting tests across jobs, diagnosing parallel conflicts, or designing reliable CI execution.
---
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

## Critical independence rule
Never design a test to depend on another test running first, whether the tests
are in the same file, different workers, or different shards.

A test in shard 1 must not depend on a test in shard 4. Shards may run at the
same time, in a different order, on different machines, or one may fail while
another succeeds.

If test B requires state created by test A:
1. Prefer making test B create its own required state through UI or an approved API.
2. Use a fixture or `beforeEach` for repeatable setup.
3. Use a shared environment setup job only for genuinely global prerequisites,
   and pass the resulting configuration/artifact safely to each shard.
4. Do not use test ordering, shard numbering, or worker numbering as a dependency.

## Isolation under parallel execution
- Use unique test data per test or worker when possible.
- Avoid concurrent tests modifying the same user, record, cart, or account.
- Use separate test accounts when the application requires exclusive account state.
- Keep tests independent of execution order.
- Use `beforeEach` for per-test setup and `beforeAll` only for safe shared setup.
- Remember that worker processes may be restarted after failures; do not rely on
  process memory as durable shared state.
- Use serial mode only when there is a justified, unavoidable dependency; prefer
  redesigning the tests to remove that dependency.

## Configuration example
```js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: process.env.CI ? 2 : undefined,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
});
```

Adjust worker count to CI resources and the application's capacity. Do not blindly
maximize workers.

## Sharding commands
```bash
npx playwright test --shard=1/4
npx playwright test --shard=2/4
npx playwright test --shard=3/4
npx playwright test --shard=4/4
```

Each command runs one portion of the suite. In CI, run each shard as a separate job
or matrix entry. Merge blob reports only if the project is configured to generate
and merge them.

## CI design checklist
- [ ] All shards use the same commit and compatible environment.
- [ ] Each shard has required environment variables and secrets.
- [ ] Test data is isolated across shards.
- [ ] No test depends on another test or shard.
- [ ] Worker count matches runner capacity and app limits.
- [ ] Reports and traces are uploaded even when a job fails.
- [ ] Test result aggregation is configured if using multiple shard reports.
- [ ] Retries are limited and flaky tests are investigated.

## How to explain a shard dependency
If someone asks whether a test in one shard can wait for another shard's test,
explain that the test suite must not use that model. Each shard is an independent
subset of tests. Put prerequisite setup inside the dependent test/fixture or in a
separate CI setup stage that completes before all shards begin.
