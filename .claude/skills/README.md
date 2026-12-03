# Claude Code Playwright Skills

This pack contains four project-level Claude Code skills:

- `playwright-test-authoring` — writing maintainable UI tests
- `playwright-debugging` — diagnosing flaky and failing tests
- `playwright-api-testing` — REST API testing with Playwright
- `playwright-parallel-ci` — workers, parallelism, sharding, and CI

## Install

Copy the `.claude` folder into the root of your Playwright repository:

```text
your-playwright-project/
├── .claude/
│   └── skills/
│       ├── playwright-test-authoring/
│       │   └── SKILL.md
│       ├── playwright-debugging/
│       │   └── SKILL.md
│       ├── playwright-api-testing/
│       │   └── SKILL.md
│       └── playwright-parallel-ci/
│           └── SKILL.md
├── tests/
├── playwright.config.js
└── package.json
```

Claude Code can discover project skills from `.claude/skills/`. Invoke a skill by
its name (for example, `/playwright-test-authoring`) or let Claude select it based
on the task description.

## Tailoring

These skills are written for a JavaScript-first Playwright project but allow
TypeScript when the repository already uses it. They instruct Claude to inspect
your actual project before changing code and not to invent selectors, routes,
API contracts, or test results.
