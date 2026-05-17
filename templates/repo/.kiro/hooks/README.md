# Hook Guidance

These files are markdown-only guidance for future Kiro hook implementation.

## Intended Hooks
- `pre-demo-test.md`: run a lightweight validation pass before demos
- `security-review-before-final.md`: trigger a risk scan before final output
- `session-memory-after-task.md`: update durable memory after meaningful tasks

## Implementation Notes
- Keep hooks opt-in until they are stable.
- Prefer narrow triggers over always-on automation.
- Make destructive or publish-related hooks visible to the operator.
