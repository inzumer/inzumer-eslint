# CLAUDE.md

`@inzumer/eslint`: shared Oxlint presets (`base`, `react`, `nest`, `testing`, `clean`). One file per
preset; the package's own rules are in `rules.js`.

- No comments, JSDoc included: names and types say it.
- No nested `if`, no early returns: name the condition in a constant.
- Prefer a native Oxlint rule. Write one in `rules.js` only when there is none, with a valid and an
  invalid case in `test/rules.test.js`.
- A rule that can break a consumer's lint goes in a `major` changeset; new rules start as warnings.
- No runtime dependencies, and `pnpm audit` at 0.
- `pnpm check` passes before every PR. `pnpm format` formats.
- Branch and PR to `main`, Conventional Commits, and a changeset for every published change.
- Commit or push only when asked.
