# Automation Test Strategy - Timezone App

## Goal
Build a focused Playwright suite that validates the four assignment requirements, covers the main user flows that support them, and documents known defects without weakening the assertions.

## Tooling
- Framework: Playwright with TypeScript
- Browser scope: Chromium only
- Reporting: HTML and list reporters
- Stability settings: local retry `1`, CI retries `2`, traces/screenshots retained on failure

## Scope Decision
This is intentionally a narrow E2E suite for a time-boxed assessment. The goal is not broad platform certification. The goal is to show clear requirement coverage, readable automation, and practical defect documentation.

## Coverage Model

### Functional requirement tests
These tests validate behavior expected to pass in the current build:
- page title renders correctly
- local timezone is auto-created and marked as `You`
- custom timezone can be added with a label
- non-local timezones can be deleted
- duplicate timezone additions replace the prior label instead of creating duplicates
- table headers are rendered
- local time is displayed in the expected format
- invalid form submissions do not add rows and keep the form open
- form resets after successful submission
- add form visibility can be toggled

### Known-defect tests
These tests assert the correct product behavior and are marked with `test.fail()` because the app currently violates the spec:
- table should sort timezone rows by current time, earliest to latest
- local `You` row should remain protected from deletion
- deleting one row should not remove other rows that share the same label

This keeps the suite honest: the tests encode the real requirement, while Playwright explicitly records that the current build is expected to fail them.

## Design Choices
- Use accessibility-oriented selectors where practical
- Keep setup deterministic by clearing `localStorage` before app code runs
- Prefer end-user assertions over implementation details
- Use small helper functions for repeated flows such as opening the form and adding a timezone

## Why `test.fail()`
For this assessment, I wanted defect tests to behave like executable bug reports rather than “green” assertions of broken behavior. Marking them as expected failures provides three benefits:

1. The suite still documents the requirement accurately
2. CI output shows the defect explicitly instead of silently approving it
3. Once the bug is fixed, the test will surface as unexpectedly passing and prompt cleanup of the annotation

## Execution

Run the app:

```bash
npm run dev
```

Run the Playwright suite:

```bash
npm run e2e
```

Run a specific known-defect test:

```bash
npx playwright test --grep "should sort timezones by current time"
```

## Residual Coverage Not Automated
These areas were intentionally left out to keep the scope appropriate for the assignment:
- DST and minute-rollover timing behavior
- Cross-browser coverage
- Accessibility audit beyond selector choices
- Corrupted storage and recovery behavior

## Summary
The suite is designed to show requirement traceability, practical automation judgment, and a clear separation between working behavior and known defects. For a short QA assessment, that is the level of rigor I would aim to deliver.
