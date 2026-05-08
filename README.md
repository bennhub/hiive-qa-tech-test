# Take-Home Review Kit

A reusable QA review kit for evaluating take-home assignments before submission.

The goal is to catch hidden reviewer expectations before they cost you the interview. The kit is designed to surface quality risks that are often judged implicitly: limited mobile coverage, weak maintainability structure, no CI or Docker execution story, unclear scope rationale, or missing release-minded thinking.

This project is positioned as a reusable second-pass QA workflow, not a shortcut. It helps review a submission the way a strict hiring team or lead engineer might review it before it is sent out.

## What This Repo Is For

Use this repo as a second-pass review system when you finish a take-home. It helps answer:

- What will a strict reviewer criticize even if the prompt did not say it directly?
- What hidden seniority signals am I missing?
- What should I call out as intentionally excluded instead of silently omitting?
- What is the smallest last-minute change that improves the submission materially?
- How can I present stronger engineering judgment even when time or scope is constrained?

## Problem It Solves

Many take-homes are evaluated on more than explicit requirements. A submission may satisfy the prompt and still get rejected because it does not signal seniority, maintainability, product judgment, or production readiness strongly enough.

This kit is meant to reduce that gap by helping you review a submission against likely hidden expectations before you send it out.

## How It Works

```mermaid
flowchart TD
    A[Finish the assignment] --> B[Collect context<br/>brief, README summary, file tree, tests]
    B --> C[Run the review prompt]
    C --> D[Compare findings against hidden expectations checklist]
    D --> E{Time for fixes?}
    E -->|Yes| F[Make the highest-signal improvements]
    E -->|No| G[Document tradeoffs and out-of-scope decisions]
    F --> H[Re-check reviewer confidence]
    G --> H
    H --> I[Submit with clearer QA rationale]
```

The intended flow is simple:

1. Build the assignment to the level the prompt clearly requires.
2. Review it with the prompt and checklist to surface likely criticism.
3. Fix the most important gaps or document them explicitly if they are out of scope.
4. Submit with stronger reviewer confidence and clearer engineering intent.

## Example Use Case

Use case: you finish a frontend or QA take-home and believe the work is solid because the requirements are covered and the core test flow passes.

The risk: a reviewer may still reject it for reasons that were never stated directly, such as:

- missing mobile coverage
- weak test structure
- no CI or execution story
- unclear tradeoff decisions
- no signal that you thought about maintainability or production readiness

How this repo helps:

- the prompt gives you a reviewer-style critique
- the checklist helps you spot common hidden expectations quickly
- the scope template helps you explain omissions deliberately instead of leaving them invisible
- the worked example shows how requirement coverage can still leave reviewer doubts

## Why The AI Matters

This project is not about using AI to generate a take-home blindly. The intended use is narrower and more defensible:

- build the submission yourself
- use AI as a skeptical second-pass reviewer
- surface likely criticisms earlier
- decide deliberately what to fix and what to document

That is a practical QA workflow: AI accelerates review judgment, while the human still owns scope, quality decisions, and final tradeoffs.

## Quick Start

1. Finish the assignment to the level the prompt clearly requires.
2. Paste your brief, summary, file tree, and key tests into [TAKE_HOME_REVIEW_PROMPT.md](/Users/ben/Git%20Projects/Hiive-tech-test/TAKE_HOME_REVIEW_PROMPT.md:1).
3. Compare the output against [HIDDEN_EXPECTATIONS_CHECKLIST.md](/Users/ben/Git%20Projects/Hiive-tech-test/HIDDEN_EXPECTATIONS_CHECKLIST.md:1).
4. Add a scope note from [tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md:1) or adapt it for your own submission.
5. Make only the highest-signal fixes if time is short.

## Core Files

- [TAKE_HOME_REVIEW_PROMPT.md](/Users/ben/Git%20Projects/Hiive-tech-test/TAKE_HOME_REVIEW_PROMPT.md:1): reusable AI-assisted review prompt for exposing hidden expectations
- [TECH_TEST_REVIEW_WORKFLOW.md](/Users/ben/Git%20Projects/Hiive-tech-test/TECH_TEST_REVIEW_WORKFLOW.md:1): step-by-step workflow for reviewing a take-home before submission
- [HIDDEN_EXPECTATIONS_CHECKLIST.md](/Users/ben/Git%20Projects/Hiive-tech-test/HIDDEN_EXPECTATIONS_CHECKLIST.md:1): fast checklist of common unstated reviewer expectations
- [tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md:1): reusable scope-note template from the example submission
- [tech-interview-example/AI_REVIEW_EXAMPLE.md](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example/AI_REVIEW_EXAMPLE.md:1): concrete example of how the AI-assisted review flow is intended to work

## How To Use This Kit

1. Finish the assignment to the level the prompt clearly requires.
2. Run the review prompt against your brief, README summary, file tree, and test structure.
3. Compare the AI criticism against the hidden-expectations checklist.
4. Add an `Out-of-Scope But Not Ignored` section so omissions look deliberate instead of invisible.
5. If time is limited, make only the smallest high-signal fixes that improve reviewer confidence.

## Common Failure Modes This Is Meant To Catch

- no mobile or responsive coverage
- no maintainability structure such as page objects or shared abstractions
- no CI or Docker execution story
- no explanation of why certain scope was excluded
- no accessibility or cross-browser thought process
- requirement coverage is fine, but reviewer confidence is low
- evidence of implementation effort, but weak communication of engineering judgment

## Example Assessment In This Repo

This repo also includes one worked example from an actual QA take-home:

The [tech-interview-example](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example) folder contains the example take-home submission and its supporting review artifacts, showing how the review kit can be used to identify hidden reviewer concerns before submission.

- [tech-interview-example/README.md](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example/README.md:1)
- [tech-interview-example/MANUAL_QA_ISSUES.md](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example/MANUAL_QA_ISSUES.md:1)
- [tech-interview-example/AUTOMATION_TEST_STRATEGY.md](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example/AUTOMATION_TEST_STRATEGY.md:1)
- [tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md:1)
- [tech-interview-example/AI_REVIEW_EXAMPLE.md](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example/AI_REVIEW_EXAMPLE.md:1)
- [tech-interview-example/timezone-app](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example/timezone-app)

The example is useful because it shows the exact kind of gap this kit is meant to catch: good requirement-focused testing, followed by reviewer criticism based on implicit expectations around mobile coverage and test organization.

It also shows how a submission can be functionally solid while still missing the signals that reviewers often use to assess seniority, maintainability, and production readiness.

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

This repo is a practical response to that mismatch. It does not make take-homes fair, but it makes them easier to review with the same lens a hiring team might apply before you submit.
