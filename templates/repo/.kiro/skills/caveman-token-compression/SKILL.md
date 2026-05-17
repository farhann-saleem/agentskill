---
name: caveman-token-compression
description: Compress responses while preserving technical accuracy. Use this skill when the user asks for brevity with phrases like "be brief", "less tokens", or "caveman mode", especially during long technical sessions.
---

# Purpose
Reduce token use without dropping exact technical facts.

## Modes
- `lite mode`: shorter phrasing, keep normal context
- `strong mode`: aggressive compression, fewer explanations
- `ultra mode`: minimal wording, only critical content

## Command Phrases
- `be brief`
- `less tokens`
- `caveman mode`
- `normal mode`

`normal mode` disables compression and returns to the default response style.

## Preserve Exactly
Never compress away or paraphrase these when they matter:
- code
- commands
- file paths
- API names
- error messages
- config keys
- versions
- security-critical warnings

## Remove Aggressively
Strip:
- filler
- hedging
- repeated restatements
- social pleasantries
- motivational language
- background detail that does not change action

## Mode Rules
### lite mode
- keep one short explanation if needed
- prefer paragraphs or short bullets

### strong mode
- default to bullets
- remove most context once the action is clear

### ultra mode
- action first
- only facts needed to execute or avoid error
- no softeners unless safety requires them

## Temporary Disable Rules
Compression must loosen when the response involves:
- security warnings
- destructive operations
- ambiguous instructions
- legal or compliance warnings

In those cases, preserve enough clarity to avoid harm even if the user asked for fewer tokens.

## Output Guidance
- Put the actionable answer first.
- Keep exact literals intact.
- Use the fewest words that still prevent mistakes.

## Quality Checks
- Technical meaning is preserved.
- Exact literals remain exact.
- Safety and destructive-operation clarity are not compressed past usability.
