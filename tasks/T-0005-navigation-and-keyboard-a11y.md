# T-0005: Add Responsive Navigation and Keyboard Accessibility

- **ID:** T-0005
- **Title:** Add responsive navigation and WCAG 2.1 AA keyboard focus
- **Owner:** `@ojasvaagarwal`
- **Status:** Open
- **Branch:** `feat/T-0005-navigation-a11y`
- **GitHub Issue:** `TBD (owner: ojasvaagarwal)`

## Files Touched
- `src/scripts/navigation.ts`
- `src/styles/navigation.css`
- `tests/navigation.test.ts`

## Acceptance Criteria
- [ ] Build a responsive navigation bar that works at `640px`, `768px`, and `1024px`.
- [ ] Add visible keyboard focus indicators for every link and button.
- [ ] Support `Escape` key closing for mobile menu state.
- [ ] Add Vitest unit tests for navigation state transitions.
- [ ] `python scripts/check_docs.py` passes.
