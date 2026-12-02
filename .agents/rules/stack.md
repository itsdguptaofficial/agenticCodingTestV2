---
trigger: model_decision
description: "Apply when you choose libraries, install packages, or set up the project structure."
---

# Stack Rules

## Core Stack
This project uses TypeScript 5.x with plain HTML, CSS, and TypeScript.
It uses `npm` as the package manager.
The prototype uses no database and no hosting service.

## Tooling
The project uses Vitest for unit tests.
It uses ESLint for linting and Prettier for code formatting.

## Allowed and Forbidden Libraries
You can use `lucide` (or vanilla SVG icons) for simple icons.
Do not install React, Next.js, jQuery, Moment.js, or heavy UI suites.
Do not add any paid service, tracking script, or non-MIT asset.

## Adding a New Dependency
1. Stop and ask the team for approval before you install a new package.
2. Open a pull request that explains why the package is necessary.
3. Wait for approval from `@itsdguptaofficial` or `@ojasvaagarwal` before you run `npm install`.
