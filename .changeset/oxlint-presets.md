---
'@inzumer/eslint': major
---

The rules are now for Oxlint instead of ESLint and need no configuration: `export { default } from '@inzumer/eslint'` in `oxlint.config.mts`. Oxlint is included, and the React, Nest, test and alias rules turn on from the project's `package.json` and `tsconfig.json`. New: circular imports, `inzumer/no-comments` also reports JSDoc, unused variables are errors, and comments that turn rules off are rejected. The README has the steps to move from version 1.
