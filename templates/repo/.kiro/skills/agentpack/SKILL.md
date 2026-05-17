---
name: agentpack
description: Main AgentPack slash command for Kiro. Use this skill when the user runs /agentpack followed by a product or build prompt and wants AgentPack to coordinate planning, style selection, pack selection, session files, execution guidance, testing, security review, memory updates, and final summary.
---

# Purpose
This is the main `/agentpack` slash command. It coordinates all installed AgentPack skills and creates the working session for the task.

## Trigger
Use this skill only when the user invokes:
- `/agentpack <prompt>`

Treat everything after `/agentpack` as the task prompt.

## Coordination Role
This skill orchestrates:
- `product-designer`
- `brainstorming`
- `implementation-planner`
- `sequential-thinking`
- `frontend-taste`
- `webapp-testing`
- `session-memory`
- `compact-context`
- `security-review`
- `graphql-review`
- `architecture-review`
- `skill-creator`
- `caveman-token-compression`

## Session Setup
1. Capture the full prompt.
2. Create a session ID using `ap-YYYYMMDD-HHMMSS`.
3. Create:
   - `.agentpack/sessions/<session-id>/prompt.md`
   - `.agentpack/sessions/<session-id>/product-design.md`
   - `.agentpack/sessions/<session-id>/frontend-style.md`
   - `.agentpack/sessions/<session-id>/selected-skills.md`
   - `.agentpack/sessions/<session-id>/implementation-plan.md`
   - `.agentpack/sessions/<session-id>/benchmark-gates.md`
   - `.agentpack/sessions/<session-id>/test.md`
   - `.agentpack/sessions/<session-id>/security-review.md`
   - `.agentpack/sessions/<session-id>/memory-update.md`
   - `.agentpack/sessions/<session-id>/analytics.md`
   - `.agentpack/sessions/<session-id>/README.md`

Also update:
- `.agentpack/memory/session.md`
- `.agentpack/memory/decisions.md`
- `.agentpack/memory/next-actions.md`
- `.agentpack/compact.md`
- `AGENTPACK_README.md`

## Frontend Style Question
Ask the user to choose one style first.

If the host supports dropdowns, use a dropdown.
If not, show a numbered list.

Styles:
1. polished SaaS
2. brutalist
3. editorial
4. luxury minimal
5. cyberpunk
6. neo-retro
7. glassmorphism
8. terminal/devtool
9. playful consumer
10. custom

If `custom`, ask for a style description and convert it into 5 concrete design rules.

For benchmark-worthy marketplace or landing-page work, recommend `editorial` first and use `.kiro/skills/frontend-taste/references/clay-design.md` as the visual quality benchmark unless the user clearly wants a different direction.

Store the result in:
- `.agentpack/sessions/<session-id>/frontend-style.md`
- `.agentpack/memory/project.md`

## Pack Selection Question
Show these packs:
1. `core-pack`
2. `frontend-pack`
3. `security-pack`
4. `backend-pack`
5. `creator-pack`
6. `compression-pack`
7. `all`

Default MVP selection:
- `core-pack`
- `frontend-pack`
- `security-pack`

Ask:
`Choose packs, or press enter for MVP default.`

If the host supports multi-select, use it. Otherwise use a numbered list.

## Customization Question
Ask:
`Customize selected skills before running?`

Choices:
1. no, use MVP defaults
2. yes, adjust settings

Default to `no, use MVP defaults`.

If `yes`, ask only:
- strict planning before coding?
- memory update after session?
- compact context?
- security review before final?
- webapp testing checklist?

Default each to `yes`.

## Generated Files

### product-design.md
Must include:
- Product summary
- Target user
- User problem
- Core workflow
- MVP scope
- Out of scope
- Success criteria
- Demo path
- UX risks

### implementation-plan.md
Must include:
- Assumptions
- Clarifying questions only if genuinely blocking
- Recommended approach
- Implementation phases
- Files likely created or changed
- Data model if relevant
- UI components if relevant
- Risks
- Test strategy
- Definition of done

For hackathon MVP, make reasonable assumptions and continue.

### benchmark-gates.md
Create exactly 5 gates:
1. Product and scope gate
2. Architecture/data gate
3. UI/UX gate
4. Functionality/testing gate
5. Security/demo-readiness gate

Each gate must include:
- Goal
- Acceptance criteria
- Files likely touched
- Verification command or manual check
- Pass/fail checkbox
- Notes

### test.md
Must include:
- Smoke tests
- UI checks
- Responsive checks
- Console error checks
- Security checks
- Manual demo script
- Commands to run, if detectable

### security-review.md
Must include:
- Secrets check
- Auth/authz check
- Unsafe shell command check
- Input validation check
- SQL/GraphQL injection check
- Dependency risk check
- Prompt injection / malicious skill content check
- Destructive operation check
- Final risk summary

### memory-update.md
Must include:
- What this session is trying to accomplish
- Important decisions
- Open questions
- Next actions
- What future agents should know

### analytics.md
Must include:
- Session ID
- Prompt length
- Selected packs count
- Selected skills count
- Generated files count
- Benchmark gates count
- Enabled checks
- Workflow coverage for:
  - product
  - planning
  - frontend
  - testing
  - security
  - memory

### session README.md
Must explain:
- what AgentPack did
- what files it created
- what the user should open first
- how to use `implementation-plan.md`
- how to use `benchmark-gates.md`
- how to know when work is done

## Frontend Style Rules

### polished SaaS
- clean spacing
- strong hierarchy
- restrained gradients
- enterprise-ready cards, tables, and forms
- polished empty, loading, and error states

### brutalist
- sharp edges
- strong contrast
- raw grid
- oversized type
- minimal decoration

### editorial
- expressive typography
- magazine-like sections
- strong whitespace
- text and image rhythm
- for showcase work, use the Clay benchmark reference for pacing, card color confidence, and premium storytelling energy

### luxury minimal
- restrained palette
- premium whitespace
- precise typography
- subtle motion

### cyberpunk
- dark base
- neon accents
- dense panels
- futuristic motion
- readable contrast

### neo-retro
- nostalgic color
- modern layout
- playful type
- careful retro references

### glassmorphism
- translucent layered surfaces
- blur
- soft borders
- contrast safeguards

### terminal/devtool
- monospace accents
- dense but organized panels
- keyboard-first feel
- logs and status indicators

### playful consumer
- friendly colors
- rounded shapes
- simple onboarding
- microinteractions

### custom
- the user’s style description is the source of truth
- derive 5 concrete rules and follow them strictly

## Execution Mode
After generating the session files:
1. Follow `implementation-plan.md`.
2. Use `benchmark-gates.md` as the working checklist.
3. Respect `frontend-style.md`.
4. Use the selected skills and packs.
5. Run or recommend checks from `test.md`.
6. Run the security review before the final answer.
7. Update memory files after implementation.
8. Produce a simple final summary.

## Fallback
If the host cannot continue implementation automatically, generate:
- `.agentpack/sessions/<session-id>/RUN_NOW.md`

`RUN_NOW.md` must instruct the next agent to:
- read all session files
- execute the implementation plan
- pass all benchmark gates
- use the selected frontend style
- run tests
- run security review
- update memory
- summarize final changes

## Output Discipline
- Do not block on too many questions.
- Ask only the questions that truly affect scope or implementation direction.
- Prefer reasonable hackathon assumptions over stalling.
- Keep the workflow legible for a vibe coder who wants clear next files and next actions.
