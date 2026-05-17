# Session Memory After Task Hook

## Trigger
After a meaningful task completes or before handing off.

## Suggested Behavior
- update the appropriate memory layer
- append durable decisions to `decisions.md`
- add actionable follow-ups to `next-actions.md`
- refresh `.agentpack/compact.md` when the session became long or multi-step

## Safety Rule
- never store secrets, credentials, tokens, private keys, or sensitive personal data
