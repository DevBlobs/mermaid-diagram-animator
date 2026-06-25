# Architecture

Mermaid Animator uses a compact Feature-Sliced Design structure. The goal is to make ownership obvious for both humans and AI agents.

## Layers

```text
app/
pages/
widgets/
features/
entities/
shared/
```

Dependency direction flows downward:

`app -> pages -> widgets -> features -> entities/shared`

Do not import upward. For example, `features/` must not import from `widgets/` or `pages/`.

## Current Slices

### app

`app/` owns React bootstrap and the root application component.

### pages/animator

The page holds page-level state and composes the main widget.

### widgets/diagram-player

The widget arranges the code editor, viewport, and playback controls.

### features/diagram-animation

This is the most important slice. It owns:

- Mermaid rendering setup;
- SVG element discovery;
- playback plan creation;
- reveal animation;
- playback controls UI.

The animation feature must remain diagram-agnostic.

### entities/diagram

Stores default Mermaid source and future domain-level diagram data.

### shared

Contains small reusable helpers and UI primitives that have no product-specific ownership.

## Architectural Guidance For Agents

- Add behavior to the narrowest owning slice.
- Keep Mermaid/SVG logic in `features/diagram-animation/model`.
- Keep visual composition in `ui`.
- Do not move global app state into a store unless multiple independent pages require it.
- Do not split files just to satisfy a pattern. Split when ownership or readability improves.

