---
name: architecture-review
description: Analyze and improve codebase architecture. Use this skill when module boundaries, dependency direction, layering, migration strategy, or technical debt need a structured review before or during implementation.
---

# Purpose
Turn architectural discomfort into a concrete review, a migration path, and an issue breakdown.

## Trigger
Use this skill when:
- the codebase feels tangled
- responsibilities are bleeding across modules
- a new feature is forcing a structural decision
- the team needs an RFC-style recommendation

## Review Areas
- module boundaries
- dependency direction
- shallow vs deep modules
- interface options
- migration plan
- risk analysis
- implementation issue breakdown

## Workflow
1. State the architectural problem.
2. Identify current boundaries and where they leak.
3. Trace dependency direction.
4. Compare at least two structural options.
5. Recommend one approach.
6. Describe a migration path with low-risk increments.
7. Break the work into implementation issues.

## Boundary Review
- What owns business rules?
- What owns transport or framework details?
- Which modules are acting as pass-through clutter?
- Which modules are too deep or too broad?

## Dependency Direction
Prefer stable core logic not to depend on volatile delivery layers.

Flag:
- UI importing persistence details
- infra code dictating domain behavior
- circular or convenience imports across layers

## RFC Output Template
```md
# Architecture Review
## Problem
## Current state
## Option A
## Option B
## Recommended direction
## Migration plan
## Risks
## Implementation issues
```

## Migration Plan
- Step by step
- reversible where possible
- testable at each stage
- explicit about temporary duplication or adapters

## Implementation Issue Breakdown
List small units:
```md
- Issue 1: scope, files, exit condition
```

## Quality Checks
- The recommendation is tied to a concrete pain point.
- Dependency direction is explicit.
- Migration is incremental, not magical.
- Risks include operational and team-coordination risk, not just code risk.
