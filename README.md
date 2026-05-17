# AgentPack CLI

AgentPack is a one-time installer for Kiro-first workflow packs.

## Goal
Install once:

```bash
npx agentpack install
```

Then work inside Kiro with:

```text
/agentpack <prompt>
```

The slash command coordinates product thinking, planning, frontend style selection, testing, security review, memory updates, analytics, and session summaries.

## Commands
- `agentpack install`
- `agentpack list`
- `agentpack status`
- `agentpack doctor`
- `agentpack uninstall --soft`
- `agentpack --help`

## Install Options
- `--dry-run`: preview changes without writing files
- `--force`: overwrite existing AgentPack-managed files
- `--target kiro`: install Kiro-compatible output, default `kiro`

## Local Dev
```bash
cd /home/farhann-saleem/Desktop/github/hackathon/kiro/agentpack-cli
npm link
cd /path/to/your/repo
agentpack install
```

## What Gets Installed
- `.kiro/skills/agentpack/SKILL.md`
- supporting Kiro skills under `.kiro/skills/*`
- steering files under `.kiro/steering/*`
- agent guidance under `.kiro/agents/*`
- hook guidance under `.kiro/hooks/*`
- `.agentpack/registry/*`
- `.agentpack/memory/*`
- `.agentpack/sessions/`
- `.agentpack/compact.md`
- `.agentpack/README.md`
- `AGENTPACK_README.md`

## Notes
- The CLI is not the runtime workflow.
- The runtime workflow happens inside Kiro through `/agentpack <prompt>`.
- Existing files are not overwritten unless `--force` is passed.
