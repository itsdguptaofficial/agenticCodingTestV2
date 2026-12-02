# T-0004: Implement Typed Project Data and DOM Renderer

- **ID:** T-0004
- **Title:** Implement typed project data, DOM renderer, and unit tests
- **Owner:** `@itsdguptaofficial`
- **Status:** Open
- **Branch:** `feat/T-0004-projects-renderer`
- **GitHub Issue:** `TBD (owner: itsdguptaofficial)`

## Files Touched
- `src/scripts/types.ts`
- `src/scripts/projects-data.ts`
- `src/scripts/render-projects.ts`
- `tests/render-projects.test.ts`

## Acceptance Criteria
- [ ] Define a `PascalCase` TypeScript interface for portfolio project items.
- [ ] Create typed sample project entries in `src/scripts/projects-data.ts`.
- [ ] Render project cards safely with `textContent` and no raw HTML injection.
- [ ] Add Vitest unit tests with 80 percent or higher line coverage.
- [ ] `python scripts/check_docs.py` passes.
