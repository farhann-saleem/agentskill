---
name: frontend-taste
description: Prevent generic AI-slop UI and enforce a chosen visual system. Use this skill whenever building or polishing screens, components, flows, dashboards, landing pages, or any user-facing frontend, especially when the user must choose from fixed styles first.
---

# Purpose
Force a deliberate visual direction before coding, let the user choose from a fixed style menu, and hold the result to a concrete polish bar.

## Premium Benchmark Reference
For impressive benchmark or demo-grade UI, read `references/clay-design.md` before writing frontend code.

Use it as the quality bar when:
- the user wants something impressive, memorable, or presentation-ready
- the task is a marketplace, product showcase, landing page, or workflow demo
- no stricter in-repo design system overrides it

Do not copy blindly. Extract the useful principles:
- warm canvas instead of cold white
- bold saturated feature surfaces
- tactile, characterful visual identity
- strong product-story scroll rhythm
- precise hierarchy so visual boldness still feels organized

## Trigger
Use this skill when:
- creating a new interface
- restyling an existing screen
- the output risks looking generic, over-centered, or interchangeable
- loading, empty, and error states have not been designed yet
- the product should expose a style picker or `/frontend` menu

## Style Menu First
Before writing code, do not invent a style freeform. Present a fixed menu and work inside the selected pattern.

Offer these styles:

1. `polished-saas`
2. `brutalist`
3. `editorial`
4. `luxury-minimal`
5. `cyberpunk`
6. `neo-retro`
7. `glassmorphism`
8. `terminal-devtool`
9. `playful-consumer`
10. `custom`

If the user does not choose, recommend one based on product context, then ask for approval.

For benchmark and showcase work, default recommendation order:
1. `editorial`
2. `polished-saas`
3. `playful-consumer`

## Style Lock Rule
Once a style is selected:
- keep layout, typography, color, and motion decisions inside that style family
- do not blend two styles unless the user explicitly asks
- reject generic fallback design choices that break the chosen pattern

## Required Input Before Coding
Collect:
- product purpose
- target user
- selected style
- primary screen or flow
- technical constraints: framework, responsiveness, accessibility, performance

Do not start layout code until the style is chosen or approved.

## Style Catalog

### polished-saas
- Tone: clear, confident, enterprise-ready
- Layout: stable grid, readable dashboards, clean form flows
- Typography: polished sans pair with strong hierarchy
- Color: restrained palette with measured gradients
- Components: mature cards, tables, filters, and forms
- Motion: subtle state transitions and useful feedback
- Avoid: novelty-heavy composition, decorative clutter

### brutalist
- Tone: raw, direct, high-signal, assertive
- Layout: heavy blocks, exposed edges, hard alignment, obvious hierarchy
- Typography: large bold sans or mono-led accents
- Color: stark neutrals with one aggressive accent
- Components: visible borders, sharp corners, obvious states
- Motion: minimal, snappy, utility-first
- Avoid: soft gradients, overly polished startup sameness

### editorial
- Tone: sharp, content-led, high-contrast, magazine-like
- Layout: asymmetrical grid, strong headlines, deliberate white space
- Typography: expressive display serif or grotesk display paired with restrained body text
- Color: mostly neutral base with one strong accent
- Components: lean chrome, crisp dividers, minimal decoration
- Motion: restrained reveal and scroll emphasis
- Avoid: rounded dashboard blandness, too many cards of equal weight

### luxury-minimal
- Tone: premium, sparse, intentional, slow-confidence
- Layout: large quiet zones, few elements, strong cropping and spacing
- Typography: elegant display plus refined text face
- Color: near-monochrome with careful material accents
- Components: thin strokes, careful proportion, limited ornament
- Motion: smooth, sparse, premium-feel transitions
- Avoid: clutter, busy iconography, multiple accent colors

### cyberpunk
- Tone: futuristic, intense, dense, neon-led
- Layout: layered panels, strong status zones, cinematic framing
- Typography: sharp sans with mono accents
- Color: dark base with electric accent colors
- Components: high-contrast controls, glow used carefully
- Motion: vivid but readable motion cues
- Avoid: unreadable contrast, style noise without hierarchy

### neo-retro
- Tone: nostalgic but controlled, playful without chaos
- Layout: modern structure with selective retro references
- Typography: characterful headline face with reliable body support
- Color: nostalgic palette grounded by modern contrast rules
- Components: retro accents applied consistently, not everywhere
- Motion: small delightful callbacks, not parody
- Avoid: theme-park pastiche, weak readability

### glassmorphism
- Tone: soft, layered, modern, luminous
- Layout: stacked translucent surfaces with clear grouping
- Typography: clean modern type with careful contrast handling
- Color: blurred surfaces, soft borders, guarded highlights
- Components: translucent panels, subtle shadows, strong readability controls
- Motion: depth-aware transitions
- Avoid: muddy blur, weak contrast, decorative haze

### terminal-devtool
- Tone: technical, tool-like, sharp, machine-room confidence
- Layout: panel systems, command-center framing, dense but controlled information
- Typography: mono or mono-led pair with supporting sans
- Color: dark or muted base with signal colors used for status
- Components: utility-first controls, visible separators, compact spacing
- Motion: sparse and functional
- Avoid: glossy marketing aesthetics, soft consumer-app treatment

### playful-consumer
- Tone: energetic, surprising, approachable
- Layout: layered composition, shape contrast, bold grouping
- Typography: characterful display with readable body support
- Color: high-contrast palette with two to three vivid accents
- Components: rounded or oversized controls used consistently
- Motion: clear delight moments on entry and interaction
- Avoid: childish randomness, mismatched component language

### custom
- Tone: derive from the user’s description
- Rule: convert the user’s request into 5 concrete style rules before coding
- Rule: keep the generated UI inside those rules
- Avoid: mixing in default style decisions that contradict the custom brief

## Clay Mapping
When the benchmark should feel especially impressive:
- `editorial`: use Clay for scroll rhythm, display hierarchy, and visual pacing
- `polished-saas`: use Clay for color confidence and premium product storytelling without losing structure
- `playful-consumer`: use Clay for saturated card energy and tactile visual character

## Layout and Spacing Rules
- Establish a clear visual hierarchy before filling space.
- Prefer the spacing rhythm required by the selected style.
- Use spacing scales consistently.
- Let dense areas and quiet areas contrast on purpose.
- Align edges and containers with intent; avoid accidental offsets.

## Typography Rules
- Pick typography that matches the selected style pack.
- Avoid default-looking stacks unless the product already mandates them.
- Use size, weight, and spacing to create hierarchy before using more color.
- Keep long-form reading comfortable and compact UI labels crisp.

## Color Rules
- Commit to a palette that belongs to the selected style pack.
- Use CSS variables or tokens.
- Validate contrast for text, controls, and disabled states.
- Avoid safe-but-forgettable defaults such as purple gradients on white unless the brand truly requires them.

## Component Polish Checklist
- States exist for default, hover, focus, active, disabled, and selected.
- Controls have clear affordances.
- Borders, shadows, radii, and fills belong to one visual system.
- Icons and text align on purpose.
- Repeated components share consistent spacing and behavior.

## Empty, Loading, and Error States
- Empty state explains what to do next.
- Loading state matches the visual language and avoids layout jump.
- Error state is visible, specific, and recoverable.
- Success state is subtle unless the action is high stakes.

## Responsive Checks
- Verify mobile, tablet, and desktop layout shifts.
- Ensure dense UI still reads well at narrow widths.
- Check wrapped labels, overflow, and sticky controls.
- Do not hide core actions without a clear alternative.

## Motion Guidance
- Use motion to clarify hierarchy, change, or focus.
- Prefer a few strong moments over constant movement.
- Match motion intensity to the selected style.
- Avoid decorative motion that slows simple tasks.

## Strict Pattern Enforcement
Before finalizing, confirm:
- the selected style is still obvious without explanation
- no component feels copied from a different style pack
- empty, loading, and error states follow the same visual system
- mobile and desktop both preserve the style identity

## Final Visual Review Rubric
Score each item `pass`, `revise`, or `missing`:
- Selected style is recognizable.
- Typography has personality and hierarchy.
- Layout feels intentional.
- Color system is coherent.
- Components share one visual language.
- Empty/loading/error states exist.
- Responsive behavior is credible.
- Motion improves clarity.
- The screen looks designed for this product, not for every product.

## Output
Produce:
- the chosen style
- why it fits the product
- whether `references/clay-design.md` should shape the benchmark quality bar
- a short visual system summary
- the final polish rubric with any weak spots called out
