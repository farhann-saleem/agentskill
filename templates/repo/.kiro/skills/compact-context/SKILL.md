---
name: compact-context
description: Create a compressed handoff for future agent sessions. Use this skill when a thread is getting long, a context reset is likely, or the next session needs a low-token project state snapshot.
---

# Purpose
Produce one compact handoff file at `.agentpack/compact.md` that preserves only the highest-signal state.

## Trigger
Use this skill when:
- the session is long
- a new agent session will continue the work
- the active context has drifted across many files or decisions
- a concise project snapshot is more useful than raw history

## Required Sections
Always include:
- current goal
- architecture summary
- important files
- recent changes
- active decisions
- blockers
- next best actions

## Low-Token Compression Rules
- Prefer bullets over paragraphs.
- Keep only facts that change future work.
- Replace long explanations with one-line implications.
- Collapse repeated themes into one statement.
- Use exact file paths, command names, APIs, and config keys when relevant.
- Drop pleasantries, narrative history, and superseded options.

## File Template
```md
# Compact Context
## Current goal
## Architecture summary
## Important files
## Recent changes
## Active decisions
## Blockers
## Next best actions
```

## Important Files Format
Use short bullets:
```md
- path/to/file: why it matters
```

## Output Target
Write or update:
- `.agentpack/compact.md`

## Quality Checks
- A new agent could restart from this file alone.
- Every bullet changes what the next step should be.
- File paths and commands are exact.
- Noise, repetition, and stale options are removed.
