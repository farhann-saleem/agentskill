---
name: brainstorming
description: Explore engineering and product options before coding. Use this skill when the team is jumping straight into implementation, when multiple approaches are possible, or when tradeoffs need to be surfaced first.
---

# Purpose
Stop immediate coding. Turn ambiguity into a reviewed option set with a recommended direction.

## Trigger
Use this skill when:
- the user asks for a solution but the approach is not obvious
- several architectures, UX patterns, or delivery scopes could work
- constraints are unclear
- the request needs a recommendation before files change

## Workflow
1. Summarize the request, constraints, and unknowns.
2. Ask targeted clarifying questions.
3. Generate 3-7 viable options.
4. For each option, list:
   - what it is
   - why it helps
   - main risks
   - likely effort
5. Compare the options against the stated constraints.
6. Recommend one direction and explain why it wins.
7. Ask for explicit approval before moving into implementation planning.

## Clarifying Questions
- What matters most: speed, maintainability, polish, risk, or demo impact?
- Are there existing patterns in the repo we should preserve?
- Is this a one-off hackathon shortcut or a foundation we expect to keep?
- What parts are safe to fake, stub, or defer?
- What would make the chosen approach unacceptable?

## Option Format
```md
## Option N: <name>
- Summary:
- Benefits:
- Risks:
- Affected areas:
- Effort:
- Best when:
```

## Recommendation Format
```md
# Recommended Direction
## Chosen option
## Why this one
## What we are intentionally not doing
## Approval needed
```

## Approval Gate
Do not start implementation planning until one of these is true:
- the user explicitly chooses an option
- the user approves the recommended direction
- the user asks for a revised option set

## Quality Checks
- Options are meaningfully different from each other.
- Risks are specific, not generic.
- The recommendation maps back to the user’s priorities.
- At least one cheaper fallback is presented when the preferred option is ambitious.
