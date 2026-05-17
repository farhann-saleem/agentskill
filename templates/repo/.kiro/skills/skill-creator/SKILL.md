---
name: skill-creator
description: Create high-quality AgentPack and Kiro skills. Use this skill when authoring a new skill, improving an existing skill, or tightening trigger language, structure, references, and evaluation loops.
---

# Purpose
Turn a workflow into a reusable skill with clear triggers, concrete steps, and a repeatable improvement loop.

## Trigger
Use this skill when:
- the user wants to turn a repeated workflow into a skill
- an existing skill feels vague, weak, or overfitted
- trigger wording, structure, examples, or references need improvement

## Workflow
1. Capture intent.
2. Collect examples and edge cases.
3. Write the first `SKILL.md`.
4. Split heavy material into references or templates.
5. Draft realistic test prompts.
6. Evaluate the skill behavior.
7. Revise based on failures, waste, and ambiguity.

## Intent Interview
Answer these first:
- What should the skill enable the agent to do?
- When should it trigger?
- What should it refuse or avoid?
- What output shape is expected?
- Which parts are deterministic versus judgment-based?

## Input and Output Examples
Always include at least 2 examples:
```md
## Example 1
Input:
Output:

## Example 2
Input:
Output:
```

## Trigger Description Writing
The frontmatter description should state:
- what the skill does
- when it should trigger
- common phrases or contexts that imply use

Write trigger descriptions to reduce under-triggering, but do not make them so broad that unrelated work activates the skill.

## SKILL.md Structure
Use this shape:
```md
---
name: example-skill
description: What it does and when it should trigger.
---

# Purpose
## Trigger
## Workflow
## Output
## Quality checks
```

## Reference and Resource Splitting
- Keep `SKILL.md` focused on the workflow.
- Move long domain knowledge into `references/`.
- Move reusable templates into `templates/` or inline code blocks.
- Only add scripts when they remove repeated deterministic work.

## Test Prompts
Draft 2-4 realistic prompts that a real user would say.
Cover:
- straightforward use
- edge case
- ambiguous trigger boundary

## Evaluation Loop
For each test prompt, review:
- did the skill trigger when it should?
- did it avoid triggering when it should not?
- did the workflow produce the right structure?
- did it waste time or tokens?
- did it miss required safety checks?

## Iteration Loop
Revise when:
- the description is too weak or too broad
- steps are redundant
- examples are too narrow
- output shape is unclear
- the skill depends on hidden assumptions

## Output
Produce:
- `SKILL.md`
- optional supporting references/templates
- test prompts
- a short note describing the current weak spots

## Quality Checks
- Frontmatter contains only `name` and `description`.
- The body explains a concrete workflow.
- Output shape is explicit.
- Safety constraints are visible.
- References exist only when they reduce clutter.
