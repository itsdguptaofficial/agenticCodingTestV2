---
trigger: model_decision
description: "Apply when you write or edit markdown documentation, code comments, commit messages, or pull request text."
---

# STE-Style Writing Standard

This project uses STE-style writing based on ASD-STE100 Issue 9 rules.
Do not claim ASD-STE100 certification.
English is a second language for team members, so keep all text plain and clear.

## Scope
Apply these rules to all `.md` files, commit messages, pull request text, and code comments.
These rules do not apply to code, identifiers, config keys, proper names, quoted errors, or license text.

## Core Rules
1. Classify each passage as procedural (instructions) or descriptive (explanation).
2. Do not mix procedural and descriptive text in one passage.
3. For procedural text, use the imperative mood, 20 words or fewer per sentence, and one instruction per sentence.
4. For descriptive text, write 25 words or fewer per sentence and 6 sentences or fewer per paragraph.
5. Keep one topic in each descriptive paragraph.
6. Use the active voice and simple tenses (present, past, future) only.
7. Always use articles (`a`, `an`, `the`, `this`).
8. Use one name for one thing, and record each term in `docs/glossary.md`.
9. Use `must` for a requirement and `can` for permission.
10. Never use `should`, `could`, `would`, `may`, or `might`.
11. Never use contractions or semicolons.
12. Put a warning before the step it applies to.
13. Use a vertical list when a sentence has more than 3 parallel items.
14. Write the result of an action when the result is important.
