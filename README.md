# @inzumer/eslint

Shared [Oxlint](https://oxc.rs) configuration for Inzumer projects. Oxlint is written in Rust and
replaces ESLint since version 2; projects still on ESLint stay on `@inzumer/eslint@1`.

## Install

```sh
pnpm add -D @inzumer/eslint oxlint
```

Needs Node 22.18 or later.

## Usage

Combine the presets the project needs:

```ts
// oxlint.config.ts (oxlint.config.mts without "type": "module")
import { base, clean, react, testing } from '@inzumer/eslint';
import { defineConfig } from 'oxlint';

export default defineConfig({ extends: [base, react, testing, clean] });
```

| Project              | Presets                       |
| -------------------- | ----------------------------- |
| React                | `base, react, testing, clean` |
| Nest                 | `base, nest, testing, clean`  |
| TypeScript, no React | `base, testing, clean`        |

| Preset    | Adds                                                                                                                                                                                                                   |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `base`    | TypeScript, imports, unused code, blank line after `if` and before `return`                                                                                                                                            |
| `react`   | React, hooks and accessibility                                                                                                                                                                                         |
| `nest`    | Keeps value imports in injected classes (services, controllers, guards…), which Nest needs at runtime                                                                                                                  |
| `testing` | Vitest rules for the tests                                                                                                                                                                                             |
| `clean`   | Warnings: no comments (JSDoc included), no nested `if`, no early returns, no silent `catch`, named parameter types, no `as`, short files and functions. Error: comments that turn rules off, which also have no effect |

The rules of this package live under `inzumer/`. A project changes one in its own `rules`, or in
`overrides` when the preset sets it for some files only.

## Moving from version 1

1. Remove `eslint`, its plugins and `globals`; add `oxlint`.
2. Replace `eslint.config.mjs` with `oxlint.config.ts`, and `eslint .` with `oxlint`.
3. `@typescript-eslint/*` rules are `typescript/*`, and `import-x/*` are `import/*`.
4. `no-restricted-imports` patterns do not accept lookaheads: use `group`, for example
   `{ group: ['../**', '!../**/__tests__/**'] }`.
5. The templates of `.astro` files are not checked, only their scripts.

## Releases

[Changesets](https://github.com/changesets/changesets): add one (`pnpm changeset`) with each change.
On `main`, a "Version Packages" PR publishes to npm when it is merged.
