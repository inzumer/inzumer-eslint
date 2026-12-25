---
'@inzumer/eslint': major
---

The presets are now for Oxlint instead of ESLint: `extends: [base, react, testing, clean]` in `oxlint.config.ts`. `react` no longer includes `base`, `nest` is new, `inzumer/no-comments` also reports JSDoc, unused variables are errors, and `clean` rejects the comments that turn rules off. The README has the steps to move from version 1.
