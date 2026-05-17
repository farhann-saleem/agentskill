---
name: session-memory
description: Maintain durable project and session memory. Use this skill when important decisions, constraints, handoff notes, or next actions should survive beyond the current reply.
---

# Purpose
Preserve the smallest useful memory set without silently collecting sensitive data.

## Trigger
Use this skill when:
- a durable decision was made
- a project constraint or preference keeps recurring
- the session is ending and a handoff would help
- the next agent session would lose important context without a written memory

## Memory Layers
- `global`: long-lived operator preferences that apply broadly
- `project`: repo-specific architecture, constraints, and norms
- `session`: temporary working state for the current thread
- `decisions`: dated decision log with rationale
- `next-actions`: concrete follow-up queue

## When to Update Memory
- after a meaningful product or technical decision
- after discovering a persistent repo rule
- after changing the agreed next steps
- before ending a substantial task

## What to Write
- stable constraints
- accepted decisions and why they were chosen
- important file locations
- unresolved blockers
- next actions with owners or conditions
- explicit user preferences that affect future work

## What Not to Write
- transient brainstorming that was rejected
- raw logs or long transcripts
- speculative claims
- duplicate notes already captured elsewhere
- secrets, credentials, tokens, private keys, or sensitive personal data

## Memory Update Policy
- Keep entries short and reviewable.
- Prefer bullet points over prose.
- Date decision entries.
- Mark uncertain facts as uncertain instead of storing them as truth.
- Do not silently store sensitive material.

## Decisions Log Format
```md
## YYYY-MM-DD - Decision title
- Decision:
- Reason:
- Consequence:
```

## Next Actions Format
```md
- [ ] action
  owner: human | agent
  blocker:
```

## Output
When updating memory, specify:
- which memory file changed
- what was added or revised
- why it belongs in durable memory

## Quality Checks
- The note will still matter in a future session.
- The content is short enough to scan.
- Sensitive material is excluded.
- Session-only noise is not promoted into project or global memory.
