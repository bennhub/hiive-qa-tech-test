# Hidden Expectations Checklist

Use this as a pre-submission scan for take-homes. If several of these are absent, a reviewer may read the work as under-scoped even when the explicit prompt was satisfied.

## Product And Coverage

- Did I cover the highest-risk user paths, not just the easiest requirement paths?
- Did I consider mobile or responsive behavior for UI work?
- Did I consider accessibility, even if only lightly?
- Did I think about cross-browser expectations?
- Did I include negative-path or resilience checks where they matter?

## Automation Design

- Does the test structure look maintainable if the suite grows?
- Are repeated flows abstracted appropriately?
- Would a reviewer expect page objects here?
- Are selectors user-facing and stable where possible?
- Are tests readable without too much inline setup noise?

## Execution And Environment

- Can a reviewer see how the suite would run in a team workflow?
- Is there any expectation around CI integration?
- If the project uses Docker, should the tests be runnable there too?
- Did I leave setup steps clear and credible?

## Judgment And Communication

- Did I explain what I intentionally did not cover?
- Did I make time-boxing decisions visible?
- Did I show risk-based prioritization instead of random coverage?
- Did I call out what I would do next in a real team context?
- Does the write-up sound deliberate rather than defensive?

## Last-Minute Rescue Options

If the answer is `no` to several of the items above, the fastest high-signal improvements are usually:

- add one mobile or responsive smoke test
- add one small maintainability abstraction
- add an `Out-of-Scope But Not Ignored` section
- add a short note about CI or Docker expectations
- add one paragraph explaining prioritization and next-step expansion
