# AI Review Example

This example shows how the review kit is meant to be used after the implementation is mostly complete.

## Input Context

The AI reviewer was given:

- the assignment brief
- a short submission summary
- the Playwright test structure
- the main test file
- the stated scope decisions

The goal was not to generate tests. The goal was to review the submission like a strict senior QA interviewer and surface hidden reviewer expectations.

## High-Signal Criticisms The Review Should Surface

For the timezone app example, a strong reviewer-style pass should identify concerns such as:

1. No mobile or responsive validation is visible, even though the app is UI-driven and table-based.
2. The test structure is readable but lightweight; a stricter reviewer may expect stronger maintainability signals if the suite were to grow.
3. There is no CI or container execution story, which can reduce confidence in repeatability.
4. Requirement coverage is present, but reviewer confidence may still be reduced if tradeoffs are not documented clearly.

## What Changed Because Of That Review

The intended response is not to rebuild the project. It is to make the smallest changes that improve reviewer confidence:

- document known defects explicitly instead of hiding them
- separate manual QA findings from automation strategy
- add an `Out-of-Scope But Not Ignored` section so omissions look deliberate
- call out the next quality expansions such as mobile coverage, accessibility, and broader execution coverage

## Why This Demonstrates AI-Native QA

The AI is being used as a second-pass reviewer, not as a replacement for test judgment.

That is the useful pattern:

- human decides scope
- human builds the submission
- AI helps simulate skeptical reviewer feedback
- human decides what to fix, what to document, and what to leave alone

This is the part many take-home workflows miss. The value is in accelerating review judgment, not just implementation speed.
