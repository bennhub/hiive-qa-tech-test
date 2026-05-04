# Take-Home Reviewer Prompt

Use this after the implementation is done. The goal is not to help build the submission. The goal is to attack it like a skeptical senior reviewer and expose hidden expectations before handing it in.

## Prompt

```text
Act as a harsh but fair senior QA / SDET reviewer evaluating a take-home assignment submission.

Your job is to review the submission the way a hiring panel would, including unstated expectations that are commonly used to judge seniority, test judgment, and engineering maturity.

Do not limit yourself to the explicit instructions. Treat the written brief as the minimum scope, not the full scoring rubric.

I want you to find:

1. Anything missing that a reviewer may reasonably expect even if it was not explicitly requested
2. Signs that the work is under-scoped, over-scoped, or poorly prioritized
3. Gaps that could be interpreted as weak QA judgment
4. Places where the automation structure looks less maintainable than expected
5. Risks around responsive/mobile coverage, accessibility, cross-browser scope, data setup, and test design
6. Whether the chosen framework patterns match what a team would expect for a production-style test suite
7. Whether I have documented tradeoffs clearly enough when I intentionally excluded something

Review this as if you are deciding whether to move the candidate to the next interview stage.

Output format:

- Start with "Likely reviewer criticisms"
- Give the criticisms in priority order, most damaging first
- Be specific and concrete
- Separate "explicit misses" from "implicit expectation misses"
- For each point, explain why a reviewer would care
- Call out anything that may read as lack of seniority
- Identify anything that is probably fine and should not be changed
- Then provide "Minimum changes to improve perception"
- Keep that section pragmatic: recommend the smallest set of additions or edits that would materially improve the evaluation
- Then provide "If I only have 60 more minutes"
- In that section, rank the best last-minute improvements

Important:

- Do not praise by default
- Do not rewrite the entire project unless necessary
- Optimize for reviewer psychology, not theoretical completeness
- If something is ambiguous, tell me how a strict reviewer is likely to interpret it
- Assume the reviewer may penalize missing mobile coverage, weak maintainability patterns such as missing page objects or poor abstraction, unclear scope decisions, and missing risk-based rationale

Before giving recommendations, briefly state:

- What level the submission currently signals: junior, mid, senior, or unclear
- The top 3 reasons it may get marked down

Here is the assignment brief:

[PASTE ASSIGNMENT BRIEF HERE]

Here is my submission summary:

[PASTE README / STRATEGY SUMMARY HERE]

Here is the automation structure:

[PASTE TEST FILE TREE OR KEY FILES HERE]

Here are the main tests or relevant code snippets:

[PASTE TESTS / PAGE OBJECTS / HELPERS HERE]

Here are my stated exclusions or scope decisions:

[PASTE WHAT YOU LEFT OUT AND WHY]
```

## Short Variant

Use this when you want a faster second pass:

```text
Review this take-home submission like a strict senior QA interviewer.

Tell me:
- what I will most likely be criticized for
- what I omitted that was not explicitly required but still expected
- what signals lack of seniority or weak judgment
- whether the test structure looks maintainable enough
- whether mobile/responsive coverage is an obvious miss
- the smallest changes that would improve my score quickly

Prioritize hidden expectations over explicit requirement checking.
```

## How To Use It Well

- Run it after the work is basically complete.
- Paste the brief, your summary, your file tree, and the actual test structure.
- Ask a second follow-up prompt: `What would you downgrade from strong to acceptable here, and why?`
- Ask a third follow-up prompt: `What is the smallest edit that would neutralize each criticism?`

## Why This Exists

AI often helps with implementation but misses the hiring-manager layer. This prompt is meant to force a second-pass review that looks for:

- unstated expectations
- seniority signals
- maintainability expectations like POM
- mobile/responsive blind spots
- missing rationale around scope choices
