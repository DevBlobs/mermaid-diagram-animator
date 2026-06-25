# React Skill

## Purpose

Use this skill for React component structure, hooks, props, and UI state.

## Use When

- Components are added or modified.
- Playback controls change.
- State moves between page, widget, and feature layers.
- Accessibility labels or event handling need work.

## Tasks

- Keep components small.
- Keep UI in `ui/` files.
- Keep behavior-heavy hooks in `model/`.
- Prefer explicit props.
- Preserve the minimal control surface: Play, Pause, Loop, Speed.
- Use semantic labels where practical.

## Constraints

- Do not introduce global state for this single-page app.
- Do not add component libraries.
- Do not put Mermaid SVG traversal logic inside presentational components.
- Run `npm run build` after changes.

