# Manual Review Needed

## Files To Review Before Demo
- `.kiro/skills/frontend-taste/SKILL.md`
  reason: the new fixed style-menu system is stronger, but a human should confirm the style set matches the visual direction you want AgentPack to project.
- `registry/frontend-styles.json`
  reason: this file is intended to drive a future dropdown menu, so the style labels and summaries should be reviewed for product fit.
- `.kiro/skills/product-designer/SKILL.md`
  reason: product brief prompts may need tightening once the marketplace demo path is finalized.
- `.kiro/skills/architecture-review/SKILL.md`
  reason: this was created mostly from first principles with only light inspiration from local source material.
- `.kiro/skills/skill-creator/SKILL.md`
  reason: it removes Claude-specific tooling, but a human should confirm the evaluation loop still matches how you want to test skills later.
- `README.md`
  reason: install positioning is draft-level and should be aligned with the final CLI design.

## Areas That May Still Be Too Generic
- `frontend-taste`: the style packs are now explicit, but the final set may still need renaming or pruning once the real dropdown UX is built.
- `product-designer`: could become more specific to marketplace ingestion, trust signals, and installer UX after the product direction hardens.
- `session-memory`: memory policy is intentionally broad; later it may need repo-specific retention and pruning rules.
- `graphql-review`: useful checklist, but not yet tuned to a house style or framework.
- `architecture-review`: good for RFC framing, but not yet tailored to your actual codebase layers.

## Claude-Specific Wording Sweep
- Direct Claude-specific runtime wording was removed from the generated skills.
- Review `skill-creator` and `frontend-taste` one more time to confirm no trace phrases from the source voice feel out of place in Kiro.
