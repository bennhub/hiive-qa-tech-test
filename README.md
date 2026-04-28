# Hiive QA Engineer Tech Test

This repository contains my submission for the Hiive QA Engineer technical assessment.

## Submission Contents

```text
├── tech-interview/
│   └── timezone-app/
│       ├── e2e/
│       │   ├── example.spec.ts
│       │   └── timezone-app.spec.ts
│       └── playwright.config.ts
├── MANUAL_QA_ISSUES.md
├── AUTOMATION_TEST_STRATEGY.md
└── README.md
```

## What Is Included

### Manual QA
`MANUAL_QA_ISSUES.md` contains:
- requirement-based manual test coverage
- confirmed defects with reproduction steps and impact
- one additional development observation kept separate from spec failures

### Playwright Automation
The Playwright suite contains 16 tests total:
- 13 tests covering currently working behavior and core user flows
- 3 tests marked with `test.fail()` for known defects

The known spec violations documented in both manual and automated testing are:
1. The table sorts alphabetically instead of by current time
2. The local `You` row can be deleted

An additional confirmed functional defect is also covered in the suite:
3. Deleting one row removes all rows that share the same label

**Latest execution result**
- Playwright suite executed successfully in Chromium on 2026-04-27
- 13 tests passed
- 3 tests marked with `test.fail()` failed as expected, documenting the known defects

### Strategy Documentation
`AUTOMATION_TEST_STRATEGY.md` explains the scope decisions, coverage model, and rationale for using `test.fail()` to document known defects without weakening the assertions.

## How To Run

From [tech-interview/timezone-app](/Users/ben/Git Projects/Hiive-tech-test/tech-interview/timezone-app):

```bash
npm install
npx playwright install
npm run dev
```

In a second terminal:

```bash
npm run e2e
```

## Submission Summary

This submission is intentionally focused on the assessment requirements rather than broad non-functional coverage. The main deliverables are:
- a concise manual QA report
- a Playwright suite mapped to the requirements
- explicit documentation of the two core defects preventing full spec compliance

The current build passes:
- Requirement 1: auto-create the local timezone and mark it as `You`
- Requirement 3: allow adding custom timezone records with labels

The current build fails:
- Requirement 2: sort the table by current time from earliest to latest
- Requirement 4: prevent deletion of the local `You` record
