# Timezone App Example

This app is the worked example submission used by the parent [Take-Home Review Kit](/Users/ben/Git%20Projects/Hiive-tech-test/README.md:1).

It represents a realistic QA take-home scenario: the core requirements are covered reasonably well, but the submission still has reviewer-facing gaps that a stricter hiring panel may notice.

## Assignment Intent

The app supports a small timezone tracker with these core behaviors:

- auto-create the local timezone and mark it as `You`
- sort rows by current time from earliest to latest
- allow adding custom timezone records with labels
- prevent deletion of the local `You` record

## What This Example Demonstrates

This example is useful because it shows the difference between:

- meeting the written requirements reasonably well
- creating strong reviewer confidence in senior-level QA judgment

The surrounding docs in the example folder explain that difference:

- [../MANUAL_QA_ISSUES.md](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example/MANUAL_QA_ISSUES.md:1)
- [../AUTOMATION_TEST_STRATEGY.md](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example/AUTOMATION_TEST_STRATEGY.md:1)
- [../AI_REVIEW_EXAMPLE.md](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example/AI_REVIEW_EXAMPLE.md:1)

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Playwright

## Run Locally

Install dependencies:

```bash
npm install
```

Start the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Run Tests

Run the Playwright suite:

```bash
npm run e2e
```

If Playwright browsers are not installed yet:

```bash
npx playwright install
```

## Notes

This app is intentionally kept as the original example submission rather than polished into a perfect final product. The goal of the repository is to show how hidden reviewer expectations can still surface after the main implementation is done, and how a QA-oriented review workflow can catch them before submission.
