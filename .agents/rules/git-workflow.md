---
trigger: model_decision
description: "Apply when you create branches, write commit messages, or open pull requests."
---

# Git Workflow

## Branches
The default branch is `main`.
Create one branch for each task from `main`.
Name each branch as `type/T-0001-short-name`.
Valid types are `feat`, `fix`, `docs`, `chore`, and `refactor`.

## Commits
Write commit messages in Conventional Commits format (`feat:`, `fix:`, `docs:`, `chore:`).
Write commit descriptions in STE-style English.

## Pull Requests
1. Pull `main` and rebase your branch before you open a pull request.
2. Keep each pull request at 300 changed lines or fewer.
3. Link the pull request to its task file in `tasks/` and its GitHub Issue.
4. Request 1 review from the other team member (`@itsdguptaofficial` or `@ojasvaagarwal`).
5. Add the `agent-config` label when a pull request changes `AGENTS.md` or `.agents/`.
6. Wait for the `docs-check` workflow to pass before you merge.
7. Merge with squash.

## Warnings
Never force-push or rewrite shared git history.
Never merge your own pull request without the required review.
