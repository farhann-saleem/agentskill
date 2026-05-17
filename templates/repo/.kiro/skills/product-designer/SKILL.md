---
name: product-designer
description: Force product clarity before implementation. Use this skill whenever a feature, workflow, installer, marketplace screen, agent behavior, or demo idea is still fuzzy and coding would be premature.
---

# Purpose
Turn a vague request into a small product brief with scope, user impact, and a demo path.

## Trigger
Use this skill when:
- the request sounds valuable but under-specified
- multiple feature directions are possible
- success criteria are unclear
- a demo needs to land cleanly in limited time
- implementation is being discussed before user and workflow clarity exist

## Workflow
1. Restate the problem in one sentence.
2. Identify the target user, operator, or reviewer.
3. Ask what failure looks like if this feature ships badly.
4. Define the smallest outcome that would still feel useful in the demo.
5. Draw the user journey from entry point to success state.
6. Mark scope boundaries:
   - in scope
   - explicitly out of scope
   - future ideas
7. Write measurable success criteria.
8. Ask tradeoff questions before any build plan starts.
9. End with an approval gate: do not switch into implementation planning until the brief is accepted.

## Clarifying Questions
Ask only the questions needed to unblock decisions:
- Who is the primary user?
- What problem are they hitting now?
- What is the moment of success?
- What must be true in the demo?
- What constraints matter: time, stack, trust, performance, permissions, data?
- What should not be built in this pass?
- What risky assumption needs validation first?

## Product Brief Template
```md
# Feature Brief
## Problem
## Target user
## Desired outcome
## Success criteria
## Scope in
## Scope out
## User journey
## Risks and tradeoffs
## Demo path
## Approval status
```

## Feature Scope Template
```md
# Scope Cut
## Must have
## Should have
## Nice to have later
## Explicitly excluded
```

## Tradeoff Questions
Ask these before approving the brief:
- Are we optimizing for speed, trust, flexibility, or polish?
- What is the cheapest version that still proves the idea?
- Where could this confuse a first-time user?
- What manual fallback is acceptable for the demo?
- What can be stubbed without lying about capability?

## Output
Produce:
- one approved feature brief
- one scope cut
- one demo-path summary with the exact happy path

## Quality Checks
- The target user is concrete, not generic.
- Success criteria can be checked during the demo.
- Out-of-scope items are explicit.
- The user journey has a clear start, decision point, and success state.
- No implementation detail is pretending to be product clarity.
