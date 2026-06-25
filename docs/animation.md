# Animation Model

The application animates Mermaid diagrams after Mermaid has rendered source code into SVG.

Mermaid is responsible for layout. The application is responsible for playback.

## Pipeline

1. Render Mermaid source into SVG.
2. Query SVG nodes and edges.
3. Normalize Mermaid version differences in SVG structure.
4. Build a playback plan.
5. Hide all future elements.
6. Play the plan step by step.

## Playback Rules

- The initial viewport must be visually empty.
- A node reveals before its outgoing edges.
- Node outline draws first.
- Node text appears after the outline.
- Node glow appears after text.
- Outgoing edges reveal after the source node completes.
- Outgoing edges are sorted left to right by their target node position.
- Child nodes reveal only after all outgoing edges from the parent have completed.

## SVG Strategy

The implementation should prefer SVG and DOM APIs:

- `querySelectorAll` for Mermaid-generated nodes and paths;
- `getTotalLength` and `getPointAtLength` for path animation;
- `getBoundingClientRect` for screen-space ordering;
- Web Animations API for timing.

Avoid hardcoding the sample diagram. The feature should work for most standard Mermaid flowcharts.

## Known Mermaid Compatibility Notes

Mermaid versions may render edges as either:

- `g.edgePath`;
- direct `path.flowchart-link` children under `.edgePaths`.

The parser should support both when practical.

## Regression Checks

For animation changes, verify:

- no node or edge is visible before Play;
- vertical edges remain visible after glow is applied;
- branch edges play left to right;
- no child node appears before its parent edge group finishes;
- no `.energy-trace` elements remain after playback.

