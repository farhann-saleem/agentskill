# Security Review Before Final Hook

## Trigger
Before final answer, publish, install, or merge guidance.

## Suggested Behavior
- run the `security-review` skill
- block silent passage when secrets, destructive commands, or injection risks are present
- require explicit wording when risk remains

## Notes
- high-risk findings should interrupt the happy path
- low-risk findings can be summarized with follow-up items
