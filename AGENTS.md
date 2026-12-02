# AGENTS.md

`agenticCodingTestV2` is a test prototype of a simple Vercel-styled portfolio website.

## Hard Constraints
- Never delete files, force-push, rewrite git history, or run commands outside this repository without approval.
- Never commit `.env` files, API keys, tokens, or credentials, and never hardcode secrets in source code.
- Do not collect personal user data or add tracking scripts, and use only MIT-compatible open-source assets.
- Use zero-cost and free tools only. Do not add paid services.
- Keep the Vercel-style dark monochrome design and STE-style documentation rules.
- Never read `package-lock.json`, `dist/`, `build/`, `node_modules/`, or `.git/`.

## STE-Style Summary
- Classify each passage as procedural or descriptive. Do not mix them.
- Procedural: use the imperative, 20 words or fewer per sentence, one instruction per sentence.
- Descriptive: use 25 words or fewer per sentence, one topic per paragraph, 6 sentences or fewer per paragraph.
- Use the active voice, articles, and simple tenses only. Use one name for one thing.

## Session Start Steps
1. Run `git pull --ff-only`.
2. Read the open task files in `tasks/`.
3. Read the rule index below.

## Approvals Required
Ask for approval before you do these actions:
- Add a new dependency or run a database migration.
- Delete a file or change more than 3 files.
- Change CI, auth, or secrets.
- Push to a remote or act outside this repository.

## Context and Mid-Task Rules
- Search before you read. Read only the needed line ranges.
- Load a rule file only when its description matches your task.
- When a new request arrives mid-task, finish the current step and commit a checkpoint.
- Create a new task file in `tasks/`, tell the user where it fits, and ask for the priority.

## Team Consistency and Git
- Commit `AGENTS.md` and `.agents/` to this repository. Check that personal rules in `~/.gemini/` do not conflict.
- Only `@itsdguptaofficial` or `@ojasvaagarwal` can approve changes to `AGENTS.md` or `.agents/` via a PR with label `agent-config`.
- Use one task, one branch, and one PR. Pull before you start and rebase on `main` before you open a PR.
- Record each design decision in `docs/decisions/`. Read [git-workflow.md](.agents/rules/git-workflow.md) for full git rules.

## Rule Index
| Rule file | When to load |
| :--- | :--- |
| `.agents/rules/stack.md` | When you choose libraries, install packages, or edit project structure |
| `.agents/rules/conventions.md` | When you write code, handle errors, write comments, or add tests |
| `.agents/rules/git-workflow.md` | When you create branches, write commits, or open pull requests |
| `.agents/rules/writing-ste.md` | When you write or edit documentation, comments, commits, or PR text |
| `.agents/rules/design.md` | Automatically loaded for `*.html`, `*.css`, and `*.ts` files |
