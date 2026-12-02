# Contributing to agenticCodingTestV2

Every team member and agent follows the same rules in this repository.

## Team Consistency Rules
1. Commit `AGENTS.md` and `.agents/` to the repository. Do not keep project rules in a personal folder.
2. Check that personal global rules in `~/.gemini/` do not conflict with the project rules.
3. Only `@itsdguptaofficial` or `@ojasvaagarwal` can approve a change to `AGENTS.md` or `.agents/`. Use a pull request with the label `agent-config`.
4. Use one task, one branch, and one pull request.
5. Pull `main` before you start. Rebase on `main` before you open a pull request.
6. Record each design decision in `docs/decisions/`.

## Workflow Steps
1. Pick or create a task file in `tasks/` and link it to a GitHub Issue.
2. List the files you plan to touch in the task file before you edit them.
3. Create a branch from `main` named `type/T-0001-short-name`.
4. Write code that follows [conventions.md](.agents/rules/conventions.md) and [design.md](.agents/rules/design.md).
5. Write all prose in STE-style English as defined in [writing-ste.md](.agents/rules/writing-ste.md).
6. Run `python scripts/check_docs.py` and the test suite before you open a pull request.
7. Keep each pull request at 300 changed lines or fewer.
8. Request 1 review from the other team member and merge with squash.
