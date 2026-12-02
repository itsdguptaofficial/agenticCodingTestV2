# T-0006: Add Static Contact Section and Error Fallback UI

- **ID:** T-0006
- **Title:** Add static contact section and safe error fallback UI
- **Owner:** `@itsdguptaofficial`
- **Status:** Open
- **Branch:** `feat/T-0006-contact-fallback`
- **GitHub Issue:** `TBD (owner: itsdguptaofficial)`

## Files Touched
- `src/scripts/error-boundary.ts`
- `src/styles/contact.css`
- `tests/error-boundary.test.ts`

## Acceptance Criteria
- [ ] Style the static contact section with monochrome links and zero data collection.
- [ ] Wrap rendering entry points in `try/catch` blocks with a safe fallback UI.
- [ ] Log errors with `console.error` only and keep zero `console.log` calls.
- [ ] Add Vitest unit tests for error fallback rendering.
- [ ] `python scripts/check_docs.py` passes.
