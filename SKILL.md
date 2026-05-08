---
name: take-home-review-kit
description: Use this skill when the user wants to review a software engineering, frontend, or QA take-home assignment before submission, identify hidden reviewer expectations, strengthen QA rationale, or document out-of-scope decisions. It also applies when the user wants to use the example take-home in this repo to understand how reviewer-facing gaps can be surfaced and communicated.
---

# Take-Home Review Kit

Use this skill to review a take-home submission the way a strict hiring team or lead engineer might review it before submission.

## When To Use

Trigger this skill when the user wants to:

- review a take-home before submitting it
- find hidden reviewer expectations not stated in the prompt
- improve reviewer confidence without rewriting the whole project
- document tradeoffs, omissions, or out-of-scope decisions clearly
- study the example take-home in this repo and understand how the review kit works

Do not use this skill for general interview coaching unless there is an actual code submission, README, QA plan, or project artifact to review.

## Repo Structure

- [README.md](./README.md): overview, flow, use case, and example context
- [TAKE_HOME_REVIEW_PROMPT.md](./TAKE_HOME_REVIEW_PROMPT.md): reusable AI-assisted review prompt
- [HIDDEN_EXPECTATIONS_CHECKLIST.md](./HIDDEN_EXPECTATIONS_CHECKLIST.md): common unstated reviewer expectations
- [TECH_TEST_REVIEW_WORKFLOW.md](./TECH_TEST_REVIEW_WORKFLOW.md): suggested review workflow
- [tech-interview-example](./tech-interview-example): example take-home submission used by this skill
- [tech-interview-example/README.md](./tech-interview-example/README.md): overview of the example submission package
- [tech-interview-example/MANUAL_QA_ISSUES.md](./tech-interview-example/MANUAL_QA_ISSUES.md): manual QA findings for the example submission
- [tech-interview-example/AUTOMATION_TEST_STRATEGY.md](./tech-interview-example/AUTOMATION_TEST_STRATEGY.md): automation strategy for the example submission
- [tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md](./tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md): scope-note template from the example submission
- [tech-interview-example/AI_REVIEW_EXAMPLE.md](./tech-interview-example/AI_REVIEW_EXAMPLE.md): example of the AI-assisted review pattern

## Workflow

1. Read [README.md](./README.md) for the problem statement and intended flow.
2. If the user brought a new take-home, review their prompt, README summary, file tree, and tests.
3. Use [TAKE_HOME_REVIEW_PROMPT.md](./TAKE_HOME_REVIEW_PROMPT.md) to structure the critique.
4. Compare findings against [HIDDEN_EXPECTATIONS_CHECKLIST.md](./HIDDEN_EXPECTATIONS_CHECKLIST.md).
5. Identify the smallest high-signal improvements that would materially increase reviewer confidence.
6. If fixes are out of scope, use [tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md](./tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md) as the starting point for making tradeoffs explicit.

## Example Mode

If the user asks how this repo works, treat [tech-interview-example](./tech-interview-example) as the example take-home submission.

For that example:

- read [tech-interview-example/MANUAL_QA_ISSUES.md](./tech-interview-example/MANUAL_QA_ISSUES.md)
- read [tech-interview-example/AUTOMATION_TEST_STRATEGY.md](./tech-interview-example/AUTOMATION_TEST_STRATEGY.md)
- read [tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md](./tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md) if the user wants to explain intentional omissions
- read [tech-interview-example/AI_REVIEW_EXAMPLE.md](./tech-interview-example/AI_REVIEW_EXAMPLE.md) if the user wants to understand how the AI review workflow should be applied
- inspect the app and tests under [tech-interview-example/timezone-app](./tech-interview-example/timezone-app)

Use the example to show how requirement coverage can still leave hidden reviewer concerns around mobile support, maintainability, CI story, or release-minded thinking.

## Output Style

Prefer concise, reviewer-style feedback:

- what is working
- what hidden expectations are likely to be judged
- what to fix now
- what to document if not fixing

When possible, prioritize the smallest credible improvements over broad rewrites.
