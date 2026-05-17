---
name: implementation-planner
description: Turn an approved idea into an executable build plan. Use this skill after product or technical direction is chosen and before making substantial code changes.
---

# Purpose
Convert an approved direction into file-level phases, test gates, and review checkpoints.

## Trigger
Use this skill when:
- the approach is approved
- coding is about to begin
- the repo impact needs to be mapped first
- a demo needs disciplined sequencing

## Workflow
1. Restate the approved goal and non-goals.
2. Identify likely files, modules, commands, and owners.
3. Split the work into phases with clear boundaries.
4. Define five benchmark gates.
5. Add acceptance criteria and tests per gate.
6. Record rollback notes before edits begin.
7. End with a final review checklist.

## Likely Files Section
List exact paths whenever possible:
```md
## Likely files affected
- path/to/file: why it changes
- path/to/other: why it changes
```

## Phase Template
```md
## Phase N: <name>
- Goal:
- Files likely affected:
- Risks:
- Exit condition:
```

## Five Benchmark Gates
Always define all five:
1. `Gate 1 - Repo understanding`
2. `Gate 2 - Skeleton wired`
3. `Gate 3 - Core behavior works`
4. `Gate 4 - Validation and edge cases`
5. `Gate 5 - Final review and demo readiness`

## Gate Template
```md
## Gate N
- Objective:
- Acceptance criteria:
- Test commands:
- Rollback note:
```

## Test Commands
Prefer exact commands when known:
- unit tests
- lint
- build
- targeted smoke checks
- manual verification steps if automation is not available

If the exact command is unknown, state the command family and the missing detail.

## Rollback Notes
For each risky phase, capture:
- what change is easiest to revert
- what state should be preserved
- what symptom means we should back out

## Final Review Checklist
- File list matches the intended scope.
- Tests cover the changed path.
- Error handling is accounted for.
- Manual demo path has been checked.
- Rollback notes exist for non-trivial changes.
- The plan is small enough to execute in one pass or explicitly split.

## Output
Produce one markdown plan with:
- summary
- likely files
- phased plan
- five gates
- test commands
- rollback notes
- final review checklist
