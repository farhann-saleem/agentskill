---
name: webapp-testing
description: Verify browser apps instead of guessing. Use this skill whenever a local web app, page, or frontend flow needs behavioral validation before claiming it works.
---

# Purpose
Use direct observation and simple automation patterns to validate web behavior.

## Trigger
Use this skill when:
- a frontend change was made
- the request mentions a UI bug or interaction flow
- the agent is tempted to assume the page works without opening it

## Decision Tree
```text
Is the target static HTML?
├─ Yes:
│  1. Read the HTML.
│  2. Identify likely selectors.
│  3. Verify rendered output and key interactions.
└─ No:
   1. Detect whether the app is already running.
   2. If not, determine the intended start command.
   3. Open the app, wait for stable rendering, then inspect.
```

## App Start Detection
- Check whether the expected port or process is already active.
- If not active, identify the intended dev or preview command from the repo.
- Do not invent start commands.
- If startup remains unclear, report the gap instead of guessing.

## Browser Reconnaissance Workflow
1. Open the page.
2. Wait for the first meaningful render.
3. For dynamic apps, wait for network and UI activity to settle.
4. Capture a screenshot.
5. Inspect visible controls, text, and structure.
6. Only then attempt user interactions.

## Wait Discipline
- Do not inspect a dynamic page before it settles.
- Prefer waiting on concrete UI conditions over blind sleeps.
- Re-check after navigation, modal open, form submit, or async mutation.

## Selector Discovery
- Prefer stable selectors: role, label, visible text, ID, or test ID.
- Avoid brittle nth-child selectors unless there is no better option.
- Record which selector strategy was used when reporting results.

## Visual and Console Inspection
- Capture at least one screenshot for the primary state.
- Check for layout breakage, missing content, and hidden actions.
- Inspect browser console output for errors and warnings relevant to the task.
- Treat repeated console errors as test failures unless proven unrelated.

## Smoke Test Checklist
- App loads.
- Primary route renders.
- Main CTA or key interaction works.
- Forms or inputs accept expected data.
- No blocking console errors.
- Empty, loading, and error states are plausible.
- The stated bug or feature path was directly verified.

## Output
Produce:
- what was tested
- how the app was started or detected
- selectors or flows used
- screenshots or observed states
- console issues
- pass/fail summary

## Quality Checks
- No claim is based only on static code reading when runtime behavior matters.
- Report uncertainty explicitly when startup or runtime validation was incomplete.
