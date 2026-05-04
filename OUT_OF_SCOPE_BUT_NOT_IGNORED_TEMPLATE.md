# Out-of-Scope But Not Ignored

Use this section in take-home submissions when you want to show judgment beyond the literal prompt without overcommitting implementation time.

## Short Version

```md
## Out-of-Scope But Not Ignored

The submission is intentionally scoped to the requested requirements and the available time. The following areas were considered but not fully implemented:

- Mobile / responsive coverage: Not included in depth. This would be the next testing expansion because layout and data rendering often regress first at smaller breakpoints.
- Test architecture hardening: Kept lightweight for the take-home. If the suite were expected to grow, repeated flows would be moved into page objects or a similar abstraction layer.
- CI / Docker integration: Not added because the brief did not require containerized test execution. In a team setting, I would add the suite to the project's standard execution path so it runs consistently in local and CI environments.
- Cross-browser coverage: Limited during the assessment to keep focus on core requirement validation. The next pass would verify browser-specific formatting and interaction differences.
- Accessibility coverage: Not audited in depth here. A follow-up pass would include keyboard-path checks and targeted accessibility assertions.

These were not ignored; they were consciously deprioritized to keep the submission aligned to the core assignment.
```

## QA / Automation Version

```md
## Out-of-Scope But Not Ignored

This submission is intentionally focused on the requested requirement coverage and highest-value defect detection within the time available. I considered the following additional areas, but did not fully implement them in this pass:

- Mobile / responsive validation: I prioritized desktop functional coverage first. Mobile would be the next expansion because responsive rendering issues are a common risk area for data-heavy UIs.
- Automation maintainability structure: I kept the suite relatively lightweight for the assessment. If the suite were expected to expand, I would refactor repeated flows into page objects and shared helpers to improve maintainability.
- CI / Docker execution: I did not add containerized test execution because it was outside the stated scope. In a production-oriented setup, I would make the test run part of the standard CI path and align it with the team's local development workflow.
- Cross-browser verification: I scoped execution to a narrower browser set to stay focused on core behavior. A broader pass would validate formatting and interaction differences across supported browsers.
- Accessibility coverage: I used user-facing selectors where possible, but did not perform a dedicated accessibility audit. A follow-up pass would include keyboard navigation checks and accessibility-focused assertions.
- Data resilience / edge cases: I focused on core flows rather than malformed persistence state, timing boundary cases, or recovery behavior. Those would be the next risk-based additions.

I am calling these out explicitly because they are relevant quality concerns, even though they were intentionally left outside the first-pass submission scope.
```

## Very Short Version

```md
## Out-of-Scope But Not Ignored

To keep the take-home aligned to the assignment, I focused on the core requirement flows first. I did not fully implement mobile coverage, broader test architecture refactoring, CI / Docker integration, cross-browser execution, or a dedicated accessibility pass, but those were considered and would be the next areas I would expand in a production-oriented follow-up.
```

## How To Use It

- Put this near the end of the README or strategy doc.
- Keep it short enough that it reads as judgment, not excuse-making.
- Only mention items you actually considered.
- If you did partially cover something, say that clearly instead of claiming it was excluded.
- Prefer phrases like `intentionally excluded`, `deprioritized`, or `next expansion` over defensive wording.

## Customization Tips

- If the app has a clear mobile risk, mention mobile first.
- If the repo already uses Docker, mention Docker or CI explicitly.
- If the automation is all in one file, mention the refactor path to page objects.
- If accessibility matters for the product, do not bury it at the end.
- If the prompt was strongly time-boxed, say that once, then move on.
