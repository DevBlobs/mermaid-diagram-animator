# Agent Operating Guide

This file is written for AI agents working on this repository. Treat it as the primary project contract before changing code.

## Project Purpose

Mermaid Animator is a small React application for animated playback of Mermaid flowchart diagrams. It is not a diagram editor. The user pastes Mermaid source, presses Play, and watches the SVG diagram build itself step by step.

The core product value is the animation system:

- the initial diagram viewport must be visually empty;
- future nodes and edges must never be visible as placeholders;
- a node reveals its outline first, then its text, then a red glow;
- outgoing edges reveal after their source node;
- outgoing edges are played left to right;
- child nodes reveal only after the complete outgoing edge group from the source node finishes.

## Stack

- React 19
- TypeScript
- Vite
- Mermaid
- Feature-Sliced Design
- Plain CSS only

Do not add Tailwind, UI libraries, animation frameworks, state managers, or component libraries unless the user explicitly asks and the benefit is clear.

## Architecture

The repository follows a compact Feature-Sliced Design layout:

- `app/` initializes the application.
- `pages/` composes route-level screens.
- `widgets/` composes larger UI regions.
- `features/` owns user-facing behavior. Animation logic belongs in `features/diagram-animation`.
- `entities/` stores domain defaults and domain-level model data.
- `shared/` contains small reusable UI or library utilities.
- `styles/` contains global plain CSS.
- `docs/` contains human and agent-facing architecture notes.
- `skills/` contains local agent skills.

Keep dependencies pointing inward. A lower layer must not import from a higher layer.

Allowed import direction:

`app -> pages -> widgets -> features -> entities/shared`

## File Naming

- React components: `PascalCase.tsx`.
- Hooks: `useSomething.ts`.
- Pure helpers and models: `camelCase.ts`.
- Public slice exports: `index.ts`.
- Documentation: lowercase kebab-case or the existing requested names.
- Agent skills: `skills/<skill-name>/skill.md`.

Avoid barrel files that hide ownership boundaries. A slice-level `index.ts` is enough.

## Component Rules

- Components should be small and single-purpose.
- Keep rendering in `ui/`.
- Keep Mermaid parsing, SVG traversal, playback planning, and animation timing in `model/`.
- Do not put business logic into CSS or component event handlers when it belongs in a feature model.
- Prefer explicit props over global state.
- Keep controls minimal: Play, Pause, Loop, Speed.
- Do not add timeline, export, camera, recorder, history, inspector, minimap, theme picker, or zoom controls.

## CSS Rules

- Use plain CSS in `styles/global.css` unless a feature-specific CSS file becomes clearly necessary.
- Do not use Tailwind, CSS-in-JS, or external UI themes.
- Preserve the dark developer-tool visual language:
  - background: `#111114`;
  - dark gray panels;
  - dark red lines;
  - bright red glow.
- Keep layout stable with grid/flex constraints and explicit dimensions for controls.
- Do not use decorative blobs, large gradients, or marketing-style hero sections.
- Make sure text fits on narrow and wide viewports.

## Code Quality

- Preserve strict TypeScript.
- Prefer narrow functions with clear inputs and outputs.
- Keep animation code diagram-agnostic. It should operate on Mermaid-rendered SVG structure, not on hardcoded sample diagrams.
- Prefer SVG/DOM APIs over string parsing when inspecting rendered Mermaid output.
- If a Mermaid version changes SVG structure, support both old and new selectors when practical.
- Run `npm run build` before handing work back.
- Use browser verification for animation changes when possible.

## Comments

Comments are allowed only when they reduce future cognitive load.

Use comments for:

- non-obvious SVG or browser behavior;
- Mermaid compatibility fallbacks;
- animation timing or playback-order invariants.

Do not write comments that restate the code.

## Commit Messages

Use concise imperative commits:

- `Add AI agent operating guide`
- `Fix vertical edge glow clipping`
- `Document animation playback model`

Prefer one logical change per commit. Mention verification in the PR body, not in the commit title.

## Agent Workflow

Before editing:

1. Read this file.
2. Read the relevant `docs/` file.
3. Read any matching `skills/<name>/skill.md`.
4. Inspect the current implementation before proposing changes.

While editing:

- Keep changes scoped.
- Do not invent new architecture layers.
- Do not overwrite unrelated user changes.
- Maintain the FSD boundaries.
- Keep documentation synchronized with behavior.

Before finishing:

- Run `npm run build`.
- For animation changes, verify in a browser that no future elements are visible and all completed edges remain visible.
- Summarize changed files and residual risks.

## Recommended Agent Roles

- Architecture Agent: protects FSD boundaries and dependency direction.
- Animation Agent: owns SVG parsing, playback planning, and Web Animations behavior.
- React Agent: owns component composition and UI state.
- CSS Agent: owns responsive layout and visual polish.
- Testing Agent: owns verification strategy and regression checks.
- Documentation Agent: keeps `README.md`, `AGENTS.md`, `docs/`, and `skills/` aligned.

