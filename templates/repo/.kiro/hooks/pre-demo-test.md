# Pre-Demo Test Hook

## Trigger
Before a task is marked demo-ready.

## Suggested Behavior
- detect whether the change touched a frontend or user flow
- run a small smoke checklist
- verify the happy path directly when possible
- capture obvious failures instead of assuming success

## Minimum Checklist
- app starts or target file renders
- primary route or screen loads
- main action works
- no blocking console errors
