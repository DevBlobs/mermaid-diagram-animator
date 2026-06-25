# Mermaid Animator

Mermaid Animator is a small AI-first open source React application for animated playback of Mermaid flowcharts.

The app is intentionally not a diagram editor. It has one job: a user pastes Mermaid code, presses Play, and the diagram builds itself as if energy is moving through the architecture.

## What It Does

- Renders Mermaid flowchart source into SVG.
- Starts from a visually empty viewport.
- Reveals nodes by drawing the outline, then showing text, then applying red glow.
- Reveals outgoing edges after the source node finishes.
- Plays outgoing edges from left to right.
- Reveals child nodes only after the full outgoing edge group has completed.
- Keeps completed nodes and edges visible with a minimal dark developer-tool style.

## Stack

- React 19
- TypeScript
- Vite
- Mermaid
- Feature-Sliced Design
- Plain CSS

No Tailwind, no UI libraries, no third-party component kits.

## Run Locally

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Project Structure

```text
app/                         Application bootstrap
pages/                       Page composition
widgets/                     Large UI regions
features/diagram-animation/  Mermaid SVG parsing and playback animation
entities/diagram/            Diagram defaults and domain data
shared/                      Small reusable UI and utilities
styles/                      Plain global CSS
docs/                        Architecture and workflow documentation
skills/                      Local AI agent skills
```

## AI-First Repository Design

This repository is structured so AI agents can work safely and consistently without needing hidden context.

### AGENTS.md

`AGENTS.md` is the main operating contract for AI agents. It describes the product purpose, architecture boundaries, code style, CSS constraints, comment rules, commit conventions, and verification expectations.

Agents should read it before changing code.

### Agent Skills

The `skills/` directory contains task-specific instructions:

- `skills/refactoring/`
- `skills/testing/`
- `skills/css/`
- `skills/react/`
- `skills/animation/`
- `skills/mermaid/`

Each skill has a `skill.md` that tells an agent when to use that skill, what it owns, and what limits must be respected. These local skills make the repository easier to operate with specialized agents.

### Recommended MCP Servers

This project does not require a custom MCP server. It includes `.mcp/example.json` as a starter configuration for common development MCP servers.

Recommended MCP servers:

- Filesystem: scoped project file access for agents.
- GitHub: issue, PR, review, and repository metadata workflows.
- Context7: current library documentation lookup for React, Vite, Mermaid, and browser APIs.
- Sequential Thinking: structured planning for tricky animation or architecture changes.

Keep MCP access scoped. Filesystem tools should point only at this repository. GitHub tools should use least-privilege tokens.

## Multi-Agent Workflow

Recommended task split:

- Architecture Agent: reviews Feature-Sliced Design boundaries and dependency direction.
- Animation Agent: owns SVG traversal, playback order, Web Animations, and Mermaid compatibility.
- React Agent: owns component state, props, composition, and event flow.
- CSS Agent: owns responsive layout, visual consistency, and the dark developer-tool style.
- Testing Agent: owns build checks, browser verification, and regression scenarios.
- Documentation Agent: keeps README, AGENTS, docs, and skills aligned with the code.

See [docs/ai-workflow.md](docs/ai-workflow.md) for the collaboration model.

## Documentation

- [Architecture](docs/architecture.md)
- [Animation model](docs/animation.md)
- [Development](docs/development.md)
- [AI workflow](docs/ai-workflow.md)

## Design Constraints

The interface should stay small:

- textarea on the left;
- diagram preview on the right;
- Play, Pause, Loop, and Speed controls.

Do not add timeline, export buttons, camera, recording, sidebar, history, theme controls, inspector, minimap, or zoom controls unless the product direction changes.

