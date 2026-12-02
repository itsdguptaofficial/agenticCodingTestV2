# T-0007: Add Stack CI Workflow and Update Docs

- **ID:** T-0007
- **Title:** Add stack CI workflow and update architecture docs
- **Owner:** `@ojasvaagarwal`
- **Status:** Open
- **Branch:** `ci/T-0007-stack-ci`
- **GitHub Issue:** `TBD (owner: ojasvaagarwal)`

## Files Touched
- `.github/workflows/ci.yml`
- `README.md`
- `docs/architecture.md`

## Acceptance Criteria
- [ ] Add a GitHub Actions workflow that runs `npm test`, `npm run lint`, and TypeScript typecheck.
- [ ] Update `README.md` with local run and test instructions.
- [ ] Update `docs/architecture.md` with the final module map.
- [ ] `python scripts/check_docs.py` passes.
