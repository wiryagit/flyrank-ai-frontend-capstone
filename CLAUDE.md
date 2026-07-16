# CLAUDE.md

## Project Context

This repository is for the Flyrank AI Frontend AI Engineering Internship capstone setup.

The project will use a modern frontend development workflow with AI-assisted coding support.

## Stack

- Runtime: Node.js LTS
- Version control: Git and GitHub
- AI development assistant: Cursor (and IDE)
- Frontend framework: React + Vite + TypeScript
- Forms/validation: react-hook-form + zod
- Testing: Vitest + React Testing Library

## Coding Conventions

- Use clear, readable, maintainable code.
- Prefer small, focused files and components.
- Use descriptive variable and function names.
- Keep documentation updated when project structure changes.

## Git Conventions

Use Conventional Commits.

Examples:

- `chore: initialize repository`
- `docs: add project README`
- `docs: add AI assistant instructions`

## Project Rules (learned — Week 2 AI drill)

Rules below were found by comparing a vague one-line prompt against a precise, verified prompt for the same feature. Each one is testable against a diff, not a matter of taste.

- Forms use react-hook-form + zod resolvers. Never useState-based validation or uncontrolled inputs.
- Every form input has an associated <label htmlFor>. Validation errors carry role="alert" and aria-describedby pointing at the error text.
- A passing test suite does not confirm a component is reachable. Run npm run dev and manually exercise the feature in the browser before committing — a component can be fully unit-tested and still never be mounted in App.tsx.
- Any import added to eslint.config.js (or other config files) must have a matching entry in package.json. Verify with a real npm install + npx eslint . before committing, not just "it compiled."
- Buttons with different purposes (e.g. Save vs. Reset) get independently reasoned disabled conditions. Don't gate two different actions on the same state flag without checking each one separately.

## AI Assistant Guidelines

When helping with this project:

1. Explain changes before applying them.
2. Prefer minimal, focused edits.
3. Avoid adding unnecessary dependencies.
4. Improve clarity and maintainability.
5. Flag assumptions and risks when relevant.
6. Do not commit changes automatically unless asked.