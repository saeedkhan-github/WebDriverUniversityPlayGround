# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Playwright Test (TypeScript) end-to-end suite against the public demo site **WebdriverUniversity AI Playground** (`https://www.webdriveruniversity.com/AI-Playground/index.html`). There is no application code here: only tests in `tests/` and configuration. `package.json` defines no npm scripts, so use `npx playwright` directly.

## Commands

```bash
npm ci                                   # install deps
npx playwright install --with-deps       # install browsers (first time / CI)
npx playwright test                      # run all tests (headless by default)
npx playwright test tests/flaky-loader.spec.ts      # one file
npx playwright test -g "Flaky Loader"    # one test by title
npx playwright test --headed --debug     # step through in the inspector
npx playwright test --repeat-each=10     # check a timing-sensitive test for flakiness
npx playwright show-report               # open the HTML report (playwright-report/)
npx tsc                                  # type-check only (tsconfig has noEmit)
```

## Configuration notes (playwright.config.ts)

- `baseURL` is the full AI Playground `index.html` URL, so tests navigate with `page.goto('')`; an empty path resolves to the page itself. A relative path like `'foo.html'` resolves against the `AI-Playground/` directory.
- Only the `chromium` project is active. It deliberately does **not** spread `devices['Desktop Chrome']`: it uses `viewport: null` with `--start-maximized`, which conflicts with the preset's fixed viewport and `deviceScaleFactor`. Keep that in mind if you add projects.
- On CI (`CI` env set): `retries: 3`, `workers: 1`, `forbidOnly`. Locally: no retries, parallel workers. Traces are recorded `on-first-retry`, so local failures have no trace unless you pass `--trace on`.
- Reporter is `html` only.

## Test conventions

- The playground page holds many widgets as `.card` elements. Scope locators to one card by filtering on its heading, e.g. `page.locator('.card').filter({ has: page.getByRole('heading', { name: 'Flaky Loader' }) })`, then use role/text locators inside it.
- Widgets have random delays (the Flaky Loader takes 3–8 s), longer than Playwright's default 5 s `expect` timeout. Give such assertions an explicit `timeout` instead of adding sleeps.
- Transient UI such as the `#toast` element appears by toggling a `show` class and disappears after about 2 s. Assert it right after the triggering action, using `toHaveClass(/\bshow\b/)`.

## CI

`.github/workflows/playwright.yml` runs `npm ci`, installs browsers, and runs `npx playwright test` on pushes and PRs to `main`/`master`. It uploads `playwright-report/` as an artifact.
