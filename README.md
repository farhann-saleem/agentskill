# AgentPack

AgentPack is a workflow installer for vibe coders.

Install it once in a repo. After that, your coding environment gets a repo-local workflow layer for product thinking, frontend taste, planning, testing, security review, persistent memory, and long-task continuity.

This is not another terminal command you keep running.  
The CLI installs the workflow once.  
The real experience happens through the installed slash command and repo files.

## Product Pitch

Most vibe coding tools are strong at generation but weak at workflow.

You can get code fast, but you still need:
- product clarity before random implementation
- UI and UX taste for polished output
- visible planning instead of hidden chat logic
- security review before calling work done
- memory across long sessions
- session-by-session traceability inside the repo

AgentPack turns those missing pieces into local, inspectable project files.

For a vibe coder, the value is simple:
- better taste
- better planning
- better guardrails
- better memory
- better long-task continuity

## What AgentPack Gives You

After install, AgentPack gives you:
- one main slash command
- supporting workflow skills
- repo-local steering files
- agent guidance files
- hook guidance files
- persistent memory
- session folders that show exactly what each run did
- benchmark gates and test checklists
- a visible product-to-implementation workflow

The result is a more complete agent workflow:
- product thinking before blind coding
- frontend taste where presentation matters
- security review before final output
- support for longer multi-step execution
- repo-local memory instead of forgotten context

## Core Experience

1. install AgentPack into a repo
2. open your coding environment
3. run one slash command
4. let AgentPack generate the structure and drive the work

Example:

```text
/agentpack Build a beautiful marketplace for AI agent workflow packs
```

That workflow can:
- capture the prompt
- ask for frontend style
- show available packs
- ask whether customization is needed
- create a session folder
- generate product-design notes
- generate an implementation plan
- generate benchmark gates
- generate test and security review docs
- update memory
- write analytics and a session README
- continue into guided or active execution flow

## Persistent Memory And Session Visibility

AgentPack installs:
- `.agentpack/memory/global.md`
- `.agentpack/memory/project.md`
- `.agentpack/memory/session.md`
- `.agentpack/memory/decisions.md`
- `.agentpack/memory/next-actions.md`
- `.agentpack/compact.md`
- `.agentpack/sessions/`

This gives you two critical capabilities:

### Persistent memory
Important constraints, decisions, next actions, and project context stay inside the repo.

### Session-by-session traceability
Each `/agentpack` run creates a folder under:

```text
.agentpack/sessions/<session-id>/
```

That folder records what the run was trying to do and how the agent approached the task.

You can inspect:
- prompt
- frontend style
- selected packs
- product design
- implementation plan
- benchmark gates
- tests
- security review
- memory update
- analytics
- session README

This is the real long-task value: future sessions do not have to guess what happened before.

## One-Command Install From GitHub

From any repo where you want AgentPack installed:

```bash
npx github:farhann-saleem/agentskill install
```

Fallback if GitHub shorthand is unreliable:

```bash
npx git+https://github.com/farhann-saleem/agentskill.git install
```

## After Install

Open your coding environment and run:

```text
/agentpack <your prompt>
```

## Installed Runtime Structure

AgentPack installs:
- `.kiro/skills/agentpack/SKILL.md`
- supporting skills under `.kiro/skills/*`
- steering files under `.kiro/steering/*`
- agent guidance under `.kiro/agents/*`
- hook guidance under `.kiro/hooks/*`
- `.agentpack/registry/*`
- `.agentpack/memory/*`
- `.agentpack/sessions/`
- `.agentpack/compact.md`
- `.agentpack/README.md`
- `AGENTPACK_README.md`

## Commands

Available CLI commands:
- `agentpack install`
- `agentpack list`
- `agentpack status`
- `agentpack doctor`
- `agentpack uninstall --soft`
- `agentpack --help`

Quick meaning:
- `install`: install AgentPack into the current repo
- `list`: show packs and skills
- `status`: show install state in the current repo
- `doctor`: verify required files exist
- `uninstall --soft`: remove AgentPack-generated files only
- `--help`: show usage and examples

Detailed command and skill-pack documentation:
- [docs/COMMANDS_AND_SKILL_PACKS.md](./docs/COMMANDS_AND_SKILL_PACKS.md)

## Design Direction

AgentPack is no longer positioned as a narrow Kiro-theme project.

Kiro is the current install target and host for the slash command, but the product story is broader:
- a general-purpose workflow layer for vibe coding
- portable repo-local skills and guidance
- memory and session continuity
- structured long-task execution
- frontend taste, planning, testing, and security in one system

## Local Dev

```bash
cd /home/farhann-saleem/Desktop/github/hackathon/kiro/agentpack-cli
npm link
cd /path/to/your/repo
agentpack install
```

## Package Checks

```bash
npm run smoke
npm run pack:check
```

## Important Notes

- The CLI is only the installer.
- The runtime flow happens through the installed slash command and repo files.
- You do not need to keep calling terminal commands after install.
- Existing files are not overwritten unless `--force` is passed.
