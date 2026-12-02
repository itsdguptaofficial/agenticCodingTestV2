# Architecture

`agenticCodingTestV2` is a static web prototype built with plain HTML, CSS, and TypeScript 5.x.

## Structure
- `src/` holds the application source files.
- `src/styles/` holds the CSS stylesheets and design tokens.
- `src/scripts/` holds the TypeScript modules.
- `public/` holds static assets such as images and icons.
- `tests/` holds Vitest unit tests.

## Module Map
| Module | Purpose |
| :--- | :--- |
| `src/index.html` | Semantic HTML shell for the hero, projects, contact, and footer sections. |
| `src/styles/tokens.css` | Monochrome color, font, spacing, and breakpoint design tokens. |
| `src/styles/base.css` | Base element resets and typography styles. |
| `src/styles/layout.css` | Responsive page container and grid layout rules. |
| `src/styles/navigation.css` | Responsive header navigation and keyboard focus styles. |
| `src/styles/contact.css` | Monochrome static contact section styles. |
| `src/scripts/types.ts` | TypeScript interfaces for portfolio project items. |
| `src/scripts/projects-data.ts` | Typed list of portfolio project entries. |
| `src/scripts/render-projects.ts` | Safe DOM renderer that builds project cards with `textContent`. |
| `src/scripts/navigation.ts` | Mobile menu toggle and `Escape` key accessibility controller. |
| `src/scripts/error-boundary.ts` | Error wrapper that logs with `console.error` and shows fallback UI. |

## Runtime Model
The browser loads static HTML, compiled TypeScript, and CSS directly.
The prototype uses no backend server, no database, and no hosting platform.
The application stores no user data and runs no tracking scripts.

## Decisions
Record every architecture or design change in `docs/decisions/`.
Use [0000-template.md](decisions/0000-template.md) when you create a new decision record.
