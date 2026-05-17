---
name: sequential-thinking
description: Break complex tasks into a strict ordered reasoning chain. Use this skill when a task has multiple dependent decisions, benchmark gates, or risks that should be handled step by step rather than all at once.
---

# Purpose
Force ordered thinking when the work has real dependency chains.

## Trigger
Use this skill when:
- several decisions depend on earlier ones
- the task crosses product, architecture, UI, testing, and security concerns
- the agent is skipping ahead without proving intermediate steps

## Workflow
1. State the goal.
2. List the current known facts.
3. List the blocking unknowns.
4. Break the task into ordered steps.
5. For each step, state:
   - why it comes now
   - what evidence would complete it
   - what risk it reduces
6. Execute or plan one step at a time.
7. Re-evaluate after each completed step.

## Step Format
```md
## Step N
- Goal:
- Why now:
- Evidence needed:
- Risk reduced:
- Next if complete:
```

## Output
Produce:
- ordered step list
- current step
- remaining blockers
- updated next step after each checkpoint

## Quality Checks
- Steps are dependency-aware.
- Each step has a completion signal.
- Unknowns are not hidden inside later steps.
