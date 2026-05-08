# Tech Test Review Workflow

Use this workflow after the main implementation is done and before submission.

## Goal

Catch the difference between:

- `I completed the requested scope`
- `A reviewer believes I showed strong senior judgment`

Those are not the same thing in take-home assessments.

## Workflow

### 1. Build The Literal Submission

Finish the work the prompt clearly asks for:

- core tests
- docs
- setup steps
- known defect handling

Do not start by optimizing for hypothetical reviewer preferences. First complete the actual assignment.

### 2. Extract Submission Inputs

Gather the minimum context needed for a second-pass review:

- assignment brief
- your README or summary
- test file tree
- main test files
- support files such as helpers, fixtures, or page objects
- explicit exclusions you made

### 3. Run The Reviewer Prompt

Use [TAKE_HOME_REVIEW_PROMPT.md](/Users/ben/Git%20Projects/Hiive-tech-test/TAKE_HOME_REVIEW_PROMPT.md:1).

Ask the AI to review like a harsh senior QA or SDET interviewer. The point is not praise. The point is to surface likely criticism before a real reviewer does.

### 4. Compare Against The Hidden Expectations Checklist

Use [HIDDEN_EXPECTATIONS_CHECKLIST.md](/Users/ben/Git%20Projects/Hiive-tech-test/HIDDEN_EXPECTATIONS_CHECKLIST.md:1).

Check whether the criticism clusters around common review gaps:

- mobile or responsive coverage
- maintainability structure
- execution environment such as CI or Docker
- accessibility
- cross-browser thinking
- explicit scope rationale

### 5. Decide: Fix, Document, Or Leave

For each criticism, choose one:

- `Fix now`: small, high-signal, low-risk improvement
- `Document`: add a clear note explaining the omission and why it was deprioritized
- `Leave`: only if the criticism is weak or the change would create obvious overengineering

The goal is not to satisfy every hypothetical reviewer. The goal is to eliminate the most damaging avoidable criticisms.

### 6. Add The Scope Note

Use [tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md](/Users/ben/Git%20Projects/Hiive-tech-test/tech-interview-example/OUT_OF_SCOPE_BUT_NOT_IGNORED_TEMPLATE.md:1) as a starting point.

This matters because a silent omission often reads as missed judgment, while an explicit tradeoff usually reads as deliberate scoping.

### 7. Do A Last-Minute Signal Pass

If you only have limited time left, optimize for signal:

- add one mobile smoke test
- add one small page-object or helper abstraction
- document CI or Docker as a next-step integration point
- call out accessibility and cross-browser as considered risks

One clean, deliberate addition is often better than several rushed changes.

## Fast Rule Set

Use these defaults unless the prompt clearly says otherwise:

- Assume reviewers will care about maintainability, not just passing tests.
- Assume some responsive or mobile thought is expected for UI work.
- Assume execution story matters: local, CI, or container alignment.
- Assume omissions should be documented if they are likely reviewer concerns.
- Assume hidden expectations exist even when the prompt looks narrow.

## If The Assessment Is Unrealistically Vague

Treat the brief as incomplete, not exhaustive.

When stakeholder alignment is missing, compensate by making your assumptions visible:

- what you prioritized first
- what you intentionally excluded
- what you would expand next
- what risks you judged as highest

That is the closest substitute for the real-world lead alignment loop that take-homes usually omit.
