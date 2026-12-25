# CLAUDE.md

`@inzumer/eslint`: shared Oxlint rules. Projects only import them: `index.js` picks the presets
(`base`, `react`, `nest`, `testing`, `aliases`, `clean`) from what `project.js` reads.

- No options or named exports. A new need is detected in `project.js`.
- `oxlint` is the only runtime dependency, so projects get one copy. `pnpm audit` at 0.
- No comments, JSDoc included. No nested `if`, no early returns.
- Prefer a native Oxlint rule. Write one in `rules.js` only when there is none, with a valid and an
  invalid case in `test/rules.test.js`.
- A rule that can break a consumer's lint goes in a `major` changeset; new rules start as warnings.
- `pnpm check` passes before every PR. `pnpm format` formats.
- Branch and PR to `main`, Conventional Commits, and a changeset for every published change.
- Commit or push only when asked.

## Avoid

- **Circular dependencies**: a file never imports something that ends up importing it.
- **Repeated packages**: one version of each package. `pnpm dedupe --check` must pass.
- **Private copies**: what the project already installs (React, TypeScript, tokens) is a peer
  dependency. Only what nobody else uses is a normal dependency.
- **Loading more than you use**: import one by one, never a whole registry or package for one piece.
- **Own lint or format setup**: import `@inzumer/eslint` and `@inzumer/prettier` as they are. A
  missing rule goes in their repository.
