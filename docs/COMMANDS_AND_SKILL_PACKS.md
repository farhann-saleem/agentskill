# AgentPack Commands And Skill Packs

This document explains the installer commands, installed skill packs, memory model, and session workflow in more detail.

## CLI Commands

### `agentpack install`
Install AgentPack into the current repo.

Options:
- `--dry-run`: preview writes only
- `--force`: overwrite AgentPack-managed files
- `--target kiro`: install the current Kiro-compatible target, default `kiro`

Examples:

```bash
agentpack install
agentpack install --dry-run
agentpack install --force
```

### `agentpack list`
Show all available skill packs and skills.

```bash
agentpack list
```

### `agentpack status`
Show whether AgentPack is installed in the current repo and whether sessions already exist.

```bash
agentpack status
```

### `agentpack doctor`
Check that the required AgentPack files exist.

This verifies:
- main slash command skill
- supporting skills
- steering files
- agent guidance files
- hook guidance files
- registry files
- memory files
- repo README markers

```bash
agentpack doctor
```

### `agentpack uninstall --soft`
Remove only AgentPack-generated files after confirmation.

Options:
- `--yes`: skip confirmation
- `--dry-run`: preview removals only

```bash
agentpack uninstall --soft
agentpack uninstall --soft --yes
```

### `agentpack --help`
Show quick usage and examples.

```bash
agentpack --help
```

## Installed Skill Packs

### `core-pack`
Purpose:
- product clarity
- option exploration
- implementation planning
- sequential reasoning
- memory and compact context

Includes:
- `product-designer`
- `brainstorming`
- `implementation-planner`
- `sequential-thinking`
- `session-memory`
- `compact-context`

### `frontend-pack`
Purpose:
- frontend style selection
- visual quality bar
- browser validation

Includes:
- `frontend-taste`
- `webapp-testing`

### `security-pack`
Purpose:
- pre-final risk review

Includes:
- `security-review`

### `backend-pack`
Purpose:
- backend review and architecture scrutiny

Includes:
- `graphql-review`
- `architecture-review`

### `creator-pack`
Purpose:
- authoring and improving future AgentPack skills

Includes:
- `skill-creator`

### `compression-pack`
Purpose:
- lower-token response modes for long sessions

Includes:
- `caveman-token-compression`

### `all`
References all supporting skills together.

## Main Slash Command

The central workflow is:

```text
/agentpack <prompt>
```

The orchestrator does not just generate code. It coordinates:
- style selection
- pack selection
- product thinking
- planning
- benchmark gates
- tests
- security review
- memory updates
- session analytics

## Session Model

Each run creates:

```text
.agentpack/sessions/<session-id>/
```

Expected session files:
- `prompt.md`
- `product-design.md`
- `frontend-style.md`
- `selected-skills.md`
- `implementation-plan.md`
- `benchmark-gates.md`
- `test.md`
- `security-review.md`
- `memory-update.md`
- `analytics.md`
- `README.md`

This makes every major task inspectable after the fact.

## Memory Model

Installed memory files:
- `global.md`
- `project.md`
- `session.md`
- `decisions.md`
- `next-actions.md`
- `compact.md`

### Why this matters

Most vibe coding work disappears into chat history.

AgentPack keeps the important parts inside the repo:
- stable project context
- decisions and why they were made
- next steps
- compact handoff state
- session history

That means long tasks can continue across sessions without rebuilding all context from scratch.

## Frontend Style Workflow

The main workflow asks the user to choose from:
1. polished SaaS
2. brutalist
3. editorial
4. luxury minimal
5. cyberpunk
6. neo-retro
7. glassmorphism
8. terminal/devtool
9. playful consumer
10. custom

For high-visibility benchmark work, the frontend system can use the Clay reference bundled in:

```text
.kiro/skills/frontend-taste/references/clay-design.md
```

## Best Usage Pattern For A Vibe Coder

1. Install AgentPack once.
2. Open your repo in your coding environment.
3. Run `/agentpack <prompt>`.
4. Let it generate the working session.
5. Open `implementation-plan.md` and `benchmark-gates.md`.
6. Build through the gates.
7. Finish with tests, security review, and memory updates.

That is the intended loop.
