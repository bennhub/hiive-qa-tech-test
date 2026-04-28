# Manual QA Report - Hiive Timezone App

## Objective
Validate the timezone app against the four stated requirements and document any confirmed defects or notable quality issues discovered during manual testing.

## Requirements Under Test
1. Auto-create the local timezone and mark it as `You`
2. Sort the table by current time from earliest to latest
3. Allow adding custom timezone records with labels
4. Prevent deletion of the local `You` record

## Test Approach
- Requirement-based exploratory testing
- Happy-path and negative-path validation for add/delete flows
- Manual inspection of rendered behavior and browser console
- Code review used only to support root-cause hypotheses after reproducing issues

## Confirmed Results
- Requirement 1: Pass
- Requirement 2: Fail
- Requirement 3: Pass
- Requirement 4: Fail

## Defects

### Issue 1: Timezones are sorted alphabetically instead of by current time

**Priority:** High  
**Type:** Functional bug  
**Status:** Open

**Expected Behavior**  
Rows should be ordered by current local time, from earliest to latest.

**Actual Behavior**  
Rows are ordered by label text rather than by time.

**Steps to Reproduce**
1. Launch the app
2. Add `Z New York` with `America/New_York`
3. Add `A Los Angeles` with `America/Los_Angeles`
4. Add `M Honolulu` with `Pacific/Honolulu`
5. Observe the row order for the three added entries

**Result**  
The app displays the entries alphabetically as `A Los Angeles`, `M Honolulu`, `Z New York` instead of chronological order.

**Impact**  
This directly violates a core requirement and makes the table unreliable as a time-ordering tool.

**Code Reference**  
`app/page.tsx:148-158` sorts with `a.label` / `b.label` instead of comparing derived time values.

### Issue 2: Local `You` timezone can be deleted

**Priority:** High  
**Type:** Functional bug  
**Status:** Open

**Expected Behavior**  
The local timezone row should be protected from deletion.

**Actual Behavior**  
The local row shows an active `Delete` button and is removed when clicked.

**Steps to Reproduce**
1. Launch the app
2. Locate the `Local (You)` row
3. Click `Delete`

**Result**  
The local row is deleted successfully.

**Impact**  
This violates a core requirement and allows removal of the anchor record the app depends on.

**Code Reference**  
`app/page.tsx:286-292` renders the delete button for all rows without an `isLocal` guard.

### Issue 3: Deleting one row removes all rows with the same label

**Priority:** High  
**Type:** Functional bug  
**Status:** Open

**Expected Behavior**  
Deleting a row should remove only the selected timezone entry, even if another row uses the same label.

**Actual Behavior**  
If two rows share the same label, deleting one removes both.

**Steps to Reproduce**
1. Launch the app
2. Add `Office` with `America/New_York`
3. Add `Office` with `America/Los_Angeles`
4. Click `Delete` on one of the `Office` rows

**Result**  
Both `Office` rows are removed.

**Impact**  
The app allows any label, so labels cannot be treated as unique identifiers. This causes unintended data loss and incorrect delete behavior.

**Code Reference**  
`app/page.tsx:183-194` deletes rows by `label` rather than by a unique identifier or zone-specific key.

### Issue 4: Displayed times do not refresh automatically

**Priority:** Low  
**Type:** UX / behavior gap  
**Status:** Open

**Expected Behavior**  
Displayed times should refresh as time advances, ideally at least once per minute.

**Actual Behavior**  
Time values remain static until the page re-renders or is refreshed.

**Steps to Reproduce**
1. Launch the app
2. Wait for a minute boundary to pass
3. Observe the displayed time values

**Result**  
The rendered times do not change automatically.

**Impact**  
The app becomes stale while left open, which is a usability issue for a timezone tracker.

**Code Reference**  
`app/page.tsx:9-20` derives time only during render and no timer drives periodic updates.

### Issue 5: Debug logging is left in the UI code

**Priority:** Low  
**Type:** Code quality  
**Status:** Open

**Expected Behavior**  
Production UI code should not log internal state on every render.

**Actual Behavior**  
The app logs the timezone array to the browser console.

**Steps to Reproduce**
1. Launch the app
2. Open the browser console
3. Observe logged timezone state during render

**Impact**  
This adds noise during debugging and suggests incomplete cleanup before release.

**Code Reference**  
`app/page.tsx:130` contains `console.log(timezones);`.

## Additional Observation

### Development hydration warning observed locally

During manual testing in development mode, a hydration warning was observed on refresh:

```text
Hydration failed because the initial UI does not match what was rendered on the server.
Expected server HTML to contain a matching <tr> in <tbody>.
```

This was not counted as a spec failure because the assignment requirements focus on timezone behavior, but it is worth investigation before productionizing the app.

## Follow-Up Scenarios Identified

These were identified as useful next checks but are not claimed as completed coverage in this submission:

- DST boundary behavior across regions
- Persistence behavior with malformed `localStorage` data
- Keyboard-only interaction through add and delete flows
- Cross-browser verification for timezone formatting
- Behavior when local timezone and added timezones cross relative order over time

## Test Environment
- Browser used for primary validation: Chromium / Chrome
- Environment: local development build of `timezone-app`
- Date tested: 2026-04-27

## Summary
- Core requirements passed: 2 of 4
- High-priority defects: 3
- Additional low-priority issues: 2
- Additional development observation: 1

The main product risks are the incorrect sorting logic, the missing protection on the local `You` record, and the duplicate-label delete behavior that can remove multiple rows unintentionally. Those are the issues I would expect to be fixed before considering the feature complete against the provided requirements.
