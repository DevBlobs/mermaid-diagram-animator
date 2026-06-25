# Testing Skill

## Purpose

Use this skill to verify behavior and prevent regressions.

## Use When

- Animation timing or playback order changes.
- Mermaid parsing logic changes.
- UI controls change.
- Build or TypeScript errors appear.

## Tasks

- Run `npm run build`.
- Verify browser behavior for animation changes.
- Check that the initial diagram is visually empty.
- Check that completed edges remain visible.
- Check that branch edges animate left to right.
- Check that no temporary `.energy-trace` elements remain after playback.

## Constraints

- Do not add a test framework unless the user asks or the project has enough repeated logic to justify it.
- Prefer targeted browser checks over broad snapshots.
- Do not mark work complete if animation behavior was changed but not visually verified.

