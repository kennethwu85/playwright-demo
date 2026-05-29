# Copilot Instructions

## Project

Playwright E2E test suite for web app testing, written in TypeScript.

## Commands

```bash
# Install dependencies
npm install
npx playwright install

# Run all tests
npx playwright test

# Run a single test file
npx playwright test tests/example.spec.ts

# Run a single test by title
npx playwright test -g "test title"

# Run in headed mode (visible browser)
npx playwright test --headed

# Run in UI mode (interactive)
npx playwright test --ui

# Debug a specific test
npx playwright test tests/example.spec.ts --debug

# Show HTML report after run
npx playwright show-report
```

## Architecture

```
playwright-demo/
├── specs/            # Markdown test specifications (source of truth)
├── tests/            # Generated Playwright test scripts (mirrors specs/ structure)
├── pages/            # Page Object Models
├── fixtures/         # Custom test fixtures extending base test
├── playwright.config.ts
└── package.json
```

- **Page Object Model (POM)**: UI interactions live in `pages/`. Tests import page classes and call methods — no raw locators in spec files.
- **Fixtures**: Custom fixtures in `fixtures/` extend Playwright's `test` object to inject page objects and shared state.
- **Config**: `playwright.config.ts` defines projects (browsers), `baseURL`, timeouts, and reporter settings.

## Spec-Driven Development (SDD) Workflow

Tests are driven by markdown specs. `specs/` is the source of truth; `tests/` is generated from it.

### Directory mirroring

`specs/auth/login.md` → `tests/auth/login.spec.ts` + `pages/LoginPage.ts`

### Spec file format

Each spec file has a status header, a target page, and free-form natural language scenarios:

```markdown
# Feature Name

<!-- status: pending | generated -->
<!-- generated: tests/path/to/file.spec.ts -->

## Page
`/url-path`

## Scenarios

### Scenario Title
Natural language description of what the user does and what they expect to see.
```

### Generating tests from a spec

When asked to generate a test from a spec file:

1. Read the spec markdown — parse the page URL and each `### Scenario` section.
2. Create the corresponding `tests/**/*.spec.ts` — one `test()` per scenario, named after the scenario title.
3. Create or update the corresponding `pages/**/*Page.ts` POM for any UI interactions described.
4. Update the spec's front-matter: set `<!-- status: generated -->` and fill in `<!-- generated: tests/... -->`.

### Status tracking

- `<!-- status: pending -->` — spec written, no test script yet
- `<!-- status: generated -->` — corresponding `.spec.ts` exists

When generating, always update the spec file's status header as the final step.

## Git Workflow

- **Never commit or push without explicit user approval.** Always show a summary of changes and wait for a "yes" before running `git commit` or `git push`.
- Work on feature branches; do not push directly to `main`.

## Key Conventions

- All tests use TypeScript (`*.spec.ts`). No plain JS.
- Locators use `data-testid` attributes as the primary strategy; fall back to ARIA roles (`getByRole`, `getByLabel`) before CSS selectors.
- Assertions use Playwright's built-in `expect` with auto-retrying matchers (e.g., `toBeVisible()`, `toHaveText()`) — never `waitForTimeout`.
- Page classes extend a base `BasePage` class that wraps `page.goto()` and common helpers.
- Test fixtures are defined in `fixtures/index.ts` and re-exported as the project's `test` import — always import `test` from `../fixtures` not from `@playwright/test` directly.
- Use `test.describe` blocks to group related scenarios; each `test` should be independently runnable (no shared mutable state between tests).
- Screenshots and videos are captured on failure automatically via config; don't add manual `page.screenshot()` calls in tests.
