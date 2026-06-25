# Refactoring Skill

## Purpose

Use this skill to improve code structure without changing product behavior.

## Use When

- A file has grown too complex.
- Ownership between FSD layers is unclear.
- Logic is duplicated across nearby files.
- A bug fix reveals confusing boundaries.

## Tasks

- Preserve public behavior.
- Move logic to the correct FSD layer.
- Extract pure helpers when they make behavior easier to test or review.
- Keep slice exports small and explicit.
- Remove accidental coupling between UI and model code.

## Constraints

- Do not refactor unrelated code.
- Do not add dependencies for refactoring alone.
- Do not introduce architecture patterns that the app does not need.
- Run `npm run build` after changes.

