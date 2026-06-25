# Mermaid Skill

## Purpose

Use this skill when working with Mermaid source rendering, Mermaid SVG structure, or compatibility with Mermaid versions.

## Use When

- Mermaid rendering fails.
- SVG selectors stop finding nodes or edges.
- Flowchart syntax support changes.
- Diagram defaults are updated.

## Tasks

- Let Mermaid own layout.
- Let the app own playback and styling.
- Support common Mermaid flowchart SVG variants when practical.
- Prefer DOM and SVG APIs over raw string parsing.
- Keep Mermaid configuration centralized in the animation feature.

## Constraints

- Do not depend on Mermaid internals that are not visible in rendered SVG unless there is no reasonable alternative.
- Do not add support for unrelated Mermaid diagram families at the cost of flowchart reliability.
- Do not change the product from player to editor.
- Verify with at least the default flowchart after changes.

