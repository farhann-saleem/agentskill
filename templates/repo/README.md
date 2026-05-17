# AgentPack Kiro Draft Packs

This directory contains Kiro-native draft packs derived from the first-pass skill audit in `clean-skills`.

## Contents
- `.kiro/skills/`: installable Kiro-first skills for planning, frontend quality, testing, memory, security, backend review, and response compression
- `.kiro/steering/`: lightweight operating rules that can be copied into a repo without the full skill packs
- `.kiro/agents/`: role-specific guidance files for delegation or focused review
- `.kiro/hooks/`: markdown-only guidance for future hook implementation
- `.agentpack/memory/`: durable memory templates
- `.agentpack/compact.md`: low-token handoff template
- `registry/`: machine-readable skill and pack manifests
- `.agentpack/reports/`: attribution, install, and manual review notes

## Generated Packs
- `core-pack`: product-designer, brainstorming, implementation-planner, session-memory, compact-context
- `frontend-pack`: frontend-taste, webapp-testing
- `security-pack`: security-review
- `backend-pack`: graphql-review, architecture-review
- `creator-pack`: skill-creator
- `compression-pack`: caveman-token-compression

## Source Policy
- Converted content came from the local `clean-skills` output only.
- Missing strategic categories were written from scratch.
- Large unused assets, package installers, and Claude-specific runtime instructions were intentionally excluded.

## Status
This is a draft library for the hackathon. It is designed to be easy to copy into a real repo later, but it is not the final installer or npm CLI.
