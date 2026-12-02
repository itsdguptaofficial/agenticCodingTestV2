# T-0002: Define Vercel-Style Design Tokens and Base CSS

- **ID:** T-0002
- **Title:** Define Vercel-style dark monochrome tokens and base CSS
- **Owner:** `@itsdguptaofficial`
- **Status:** Open
- **Branch:** `feat/T-0002-design-tokens`
- **GitHub Issue:** `TBD (owner: itsdguptaofficial)`

## Files Touched
- `src/styles/tokens.css`
- `src/styles/base.css`
- `src/styles/layout.css`

## Acceptance Criteria
- [ ] Define CSS custom properties for `#000000` background, `#FFFFFF` text, and `#888888` muted text.
- [ ] Define font variables for `Inter` or `Geist` sans and monospace fonts.
- [ ] Define spacing scale tokens using multiples of `4px` and `8px`.
- [ ] Define responsive layout rules for `640px`, `768px`, and `1024px` breakpoints.
- [ ] Meet WCAG 2.1 AA contrast ratios across all token pairs.
- [ ] `python scripts/check_docs.py` passes.
