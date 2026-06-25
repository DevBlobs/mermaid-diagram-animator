# Animation Skill

## Purpose

Use this skill for playback planning, SVG reveal behavior, Web Animations API usage, and timing.

## Use When

- Playback order changes.
- Node or edge reveal behavior changes.
- Glow, path drawing, or moving energy traces change.
- Mermaid-rendered SVG compatibility changes.

## Tasks

- Keep the initial viewport visually empty.
- Reveal node outline, then text, then glow.
- Reveal outgoing edges after the source node completes.
- Sort outgoing edges left to right.
- Reveal child nodes only after the source node's outgoing edge group completes.
- Keep completed nodes and edges visible.
- Clean up temporary animation elements.

## Constraints

- Do not hardcode the default sample diagram.
- Do not show future nodes or edges as gray placeholders.
- Do not use external animation libraries.
- Verify in a browser after changes.

