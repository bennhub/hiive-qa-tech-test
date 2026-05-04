# Take-Home Review Kit

A reusable kit for reviewing take-home assignments before submission.

The goal is to catch hidden reviewer expectations before they cost you the interview. This kit is aimed at common misses such as no mobile coverage, weak maintainability structure, no CI or Docker story, or unclear scope rationale.

## What This Repo Is For

Use this repo as a second-pass review system when you finish a take-home. It helps answer:

- What will a strict reviewer criticize even if the prompt did not say it directly?
- What hidden seniority signals am I missing?
- What should I call out as intentionally excluded instead of silently omitting?
- What is the smallest last-minute change that improves the submission materially?

## Quick Start

1. Finish the assignment to the level the prompt clearly requires.
2. Paste your brief, summary, file tree, and key tests into [TAKE_HOME_REVIEW_PROMPT.md](/Users/ben/Git%20Projects/Hiive-tech-test/TAKE_HOME_REVIEW_PROMPT.md:1).
3. Compare the output against [HIDDEN_EXPECTATIONS_CHECKLIST.md](/Users/ben/Git%20Projects/Hiive-tech-test/HIDDEN_EXPECTATIONS_CHECKLIST.md:1).
4. Add a scope note from [OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md](/Users/ben/Git%20Projects/Hiive-tech-test/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md:1).
5. Make only the highest-signal fixes if time is short.

## Core Files

- [TAKE_HOME_REVIEW_PROMPT.md](/Users/ben/Git%20Projects/Hiive-tech-test/TAKE_HOME_REVIEW_PROMPT.md:1): reusable AI reviewer prompt for exposing hidden expectations
- [OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md](/Users/ben/Git%20Projects/Hiive-tech-test/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md:1): reusable scope-note template for README or strategy docs
- [TECH_TEST_REVIEW_WORKFLOW.md](/Users/ben/Git%20Projects/Hiive-tech-test/TECH_TEST_REVIEW_WORKFLOW.md:1): step-by-step workflow for reviewing a take-home before submission
- [HIDDEN_EXPECTATIONS_CHECKLIST.md](/Users/ben/Git%20Projects/Hiive-tech-test/HIDDEN_EXPECTATIONS_CHECKLIST.md:1): fast checklist of common unstated reviewer expectations

## How To Use This Kit

1. Finish the assignment to the level the prompt clearly requires.
2. Run the reviewer prompt against your brief, README summary, file tree, and test structure.
3. Compare the AI criticism against the hidden-expectations checklist.
4. Add an `Out-of-Scope But Not Ignored` section so omissions look deliberate instead of invisible.
5. If time is limited, make only the smallest high-signal fixes.

## Common Failure Modes This Is Meant To Catch

- no mobile or responsive coverage
- no maintainability structure such as page objects or shared abstractions
- no CI or Docker execution story
- no explanation of why certain scope was excluded
- no accessibility or cross-browser thought process
- requirement coverage is fine, but reviewer confidence is low

## Example Assessment In This Repo

This repo also includes one worked example from an actual QA take-home:

- [MANUAL_QA_ISSUES.md](/Users/ben/Git%20Projects/Hiive-tech-test/MANUAL_QA_ISSUES.md:1)
- [AUTOMATION_TEST_STRATEGY.md](/Users/ben/Git%20Projects/Hiive-tech-test/AUTOMATION_TEST_STRATEGY.md:1)
- [tech-interview/timezone-app](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview/timezone-app)

The example is useful because it shows the exact kind of gap this kit is meant to catch: good requirement-focused testing, followed by reviewer criticism based on implicit expectations around mobile coverage and test organization.

## Example Submission Snapshot

For the included timezone app submission:

- the Playwright suite contains 16 tests
- 13 tests cover currently working behavior and core flows
- 3 tests use `test.fail()` to document known defects
- manual QA and automation strategy are documented separately

Known spec violations documented in the example:

1. The table sorts alphabetically instead of by current time
2. The local `You` row can be deleted
3. Deleting one row removes all rows that share the same label

## Why This Exists

Real QA work is collaborative. In real teams, scope and coverage are usually aligned with leads before implementation. Take-homes often remove that feedback loop and still judge candidates on invisible expectations.

This repo is a practical response to that mismatch. It does not make take-homes fair, but it makes them easier to review like a hiring team before you submit.
