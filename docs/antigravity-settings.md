# Antigravity Settings

Antigravity local settings are not stored in this repository.
Every team member must apply these exact settings in Antigravity so all agents behave the same way.

## Required Settings
- **Model version:** `hydrogen low` (Gemini 4 Hydrogen Low)
- **Artifact review policy:** Request review on plans and major changes before execution.
- **Terminal execution policy:** Ask before running destructive commands or commands outside this repository.

## Shared Terminal Allowlist
Allow these safe read and verification commands without extra prompts:
- `git status`
- `git diff`
- `git log`
- `git pull --ff-only`
- `python scripts/check_docs.py`
- `npm test`
- `npm run lint`
