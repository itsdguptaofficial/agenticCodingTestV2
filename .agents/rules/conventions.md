---
trigger: model_decision
description: "Apply when you write code, name files or symbols, handle errors, add comments, or write tests."
---

# Code Conventions

## Folder Structure
Place source code in `src/`, styles in `src/styles/`, and TypeScript files in `src/scripts/`.
Place static assets in `public/` and test files in `tests/`.

## Naming Rules
- Use `kebab-case` for file names.
- Use `camelCase` for functions and variables.
- Use `PascalCase` for types, interfaces, and classes.
- Use `UPPER_SNAKE_CASE` for constants.

## Error Handling and Logging
1. Wrap risky operations in explicit `try/catch` blocks.
2. Render a safe fallback UI when an error occurs.
3. Log errors with `console.error` only.
4. Remove all `console.log` statements before you commit code.

## Comments
Write all comments in STE-style English.
Explain why the code does something, not what the code does.
Add JSDoc comments on all public functions.

## Testing
Write unit tests with Vitest for all logic and utility functions.
Keep line coverage at 80 percent or higher.
Run the test suite before you open a pull request.
