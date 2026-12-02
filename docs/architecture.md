# Architecture

`agenticCodingTestV2` is a static web prototype built with plain HTML, CSS, and TypeScript 5.x.

## Structure
- `src/` holds the application source files.
- `src/styles/` holds the CSS stylesheets and design tokens.
- `src/scripts/` holds the TypeScript modules.
- `public/` holds static assets such as images and icons.
- `tests/` holds Vitest unit tests.

## Runtime Model
The browser loads static HTML, compiled TypeScript, and CSS directly.
The prototype uses no backend server, no database, and no hosting platform.
The application stores no user data and runs no tracking scripts.

## Decisions
Record every architecture or design change in `docs/decisions/`.
Use [0000-template.md](decisions/0000-template.md) when you create a new decision record.
