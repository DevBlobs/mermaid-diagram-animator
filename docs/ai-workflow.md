# AI Workflow

This repository is designed for AI-assisted development. Agents should use the project files as explicit operating context instead of guessing conventions.

## Primary Context Files

Read in this order:

1. `AGENTS.md`
2. relevant `docs/*.md`
3. relevant `skills/*/skill.md`
4. source files in the affected slice

## Recommended Sub-Agents

### Architecture Agent

Owns project boundaries.

Responsibilities:

- protect Feature-Sliced Design direction;
- prevent unnecessary abstractions;
- review dependency additions;
- keep public slice exports clean.

### Animation Agent

Owns diagram playback.

Responsibilities:

- SVG traversal;
- Mermaid compatibility;
- playback planning;
- Web Animations behavior;
- animation regression checks.

### React Agent

Owns UI composition and state flow.

Responsibilities:

- component boundaries;
- props and hooks;
- event handling;
- accessibility basics.

### CSS Agent

Owns visual implementation.

Responsibilities:

- responsive layout;
- dark developer-tool visual language;
- control sizing;
- text fit and non-overlap;
- SVG styling.

### Testing Agent

Owns verification.

Responsibilities:

- build checks;
- browser scenarios;
- regression lists;
- test recommendations when automated tests are added.

### Documentation Agent

Owns repository knowledge.

Responsibilities:

- README;
- AGENTS.md;
- docs;
- local skills;
- MCP guidance.

## Collaboration Pattern

For larger changes:

1. Architecture Agent identifies the owning slice.
2. Specialist Agent implements the change.
3. Testing Agent verifies behavior.
4. Documentation Agent updates guidance if the behavior changed.

For small fixes, one agent may perform all roles, but it should still follow the same sequence mentally.

## MCP Guidance

Use MCP servers only when they add real context:

- Filesystem for scoped file access.
- GitHub for issues, PRs, and reviews.
- Context7 for current library documentation.
- Sequential Thinking for ambiguous animation or architecture decisions.

Do not let MCP tools broaden the task beyond the user's request.

