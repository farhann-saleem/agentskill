# Install Plan

This pack library is designed to be copied into a real repo later. The future installer should map files directly into these target locations:

## Target Locations
- `.kiro/skills`
- `.kiro/steering`
- `.kiro/agents`
- `.kiro/hooks`
- `.agentpack/memory`
- `.agentpack/compact.md`

## Recommended Copy Plan
1. Create `.kiro/skills` and copy the selected skill directories.
2. Copy steering files into `.kiro/steering`.
3. Copy optional role files into `.kiro/agents`.
4. Copy hook guidance into `.kiro/hooks`.
5. Copy memory templates into `.agentpack/memory`.
6. Copy `.agentpack/compact.md`.
7. Optionally copy `registry/skills.json` and `registry/packs.json` for installer discovery metadata.

## Pack-Oriented Install Strategy
- `core-pack`: install into `.kiro/skills` plus `.agentpack/memory` and `.agentpack/compact.md`
- `frontend-pack`: install into `.kiro/skills` and optionally `.kiro/hooks/pre-demo-test.md`
- `security-pack`: install into `.kiro/skills` and optionally `.kiro/hooks/security-review-before-final.md`
- `backend-pack`: install into `.kiro/skills` and `.kiro/steering`
- `creator-pack`: install into `.kiro/skills`
- `compression-pack`: install into `.kiro/skills` and `.kiro/steering/response-compression.md`

## Notes For The Future CLI
- The CLI should support whole-pack installation and single-skill installation.
- The CLI should avoid overwriting existing local files without confirmation.
- The CLI should surface source attribution and manual-review notes during install.
