# AgentPack Workspace

This directory is installed by AgentPack and used by the `/agentpack` slash command inside Kiro.

## What Lives Here
- `registry/`: installed skill and pack definitions
- `memory/`: durable memory files
- `sessions/`: per-run session workspaces
- `compact.md`: compressed handoff state for future sessions

## Normal Workflow
1. Install AgentPack once with `agentpack install`.
2. Open Kiro in this repo.
3. Run `/agentpack <prompt>`.
4. Open the latest session folder under `.agentpack/sessions/`.

## Important Files
- `memory/project.md`
- `memory/session.md`
- `memory/decisions.md`
- `memory/next-actions.md`
- `compact.md`
