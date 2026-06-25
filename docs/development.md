# Development

## Setup

```bash
npm install
npm run dev
```

## Verification

Run before handing work back:

```bash
npm run build
```

For animation changes, also verify in a browser.

## Practical Development Rules

- Keep changes small and scoped.
- Preserve strict TypeScript.
- Preserve Feature-Sliced Design boundaries.
- Avoid dependency additions unless the project need is concrete.
- Prefer browser APIs over custom parsing for SVG behavior.
- Update docs when behavior or architecture changes.

## Dependency Policy

Allowed runtime dependencies should remain minimal:

- React
- React DOM
- Mermaid
- Vite-related tooling

Do not add UI component libraries, CSS frameworks, animation frameworks, or state managers without explicit approval.

## CSS Development

The app uses plain CSS. Keep the interface minimal and product-like:

- dark background;
- compact controls;
- stable panel dimensions;
- red glow as the primary visual accent.

Do not add decorative or marketing-style sections.

## Browser Verification Checklist

- Load the app.
- Confirm the diagram viewport is visually empty before Play.
- Press Play.
- Watch the first node draw, then its text, then glow.
- Confirm outgoing edges reveal after their source node.
- Confirm branch edges reveal from left to right.
- Confirm completed vertical and curved edges remain visible.

