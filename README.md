# @inzumer/eslint

Shared [Oxlint](https://oxc.rs) rules for Inzumer projects. Import them and there is nothing else to
configure. Projects still on ESLint stay on `@inzumer/eslint@1`.

## Use

```sh
pnpm add -D @inzumer/eslint
```

```ts
// oxlint.config.mts
export { default } from '@inzumer/eslint';
```

```json
{ "scripts": { "lint": "oxlint" } }
```

Oxlint comes with this package: do not install it in the project, so there is a single copy and a
single version. Needs Node 22.18 or later.

## What it checks

The rules are chosen from the project's `package.json` and `tsconfig.json`:

| The project has            | Rules added                                                                                                                                                                                          |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Always                     | TypeScript, unused code, circular imports, blank lines, no comments (JSDoc included), no nested `if`, no early returns, no silent `catch`, short files and functions, no comments that disable rules |
| `react` or `react-native`  | React, hooks and accessibility                                                                                                                                                                       |
| `@nestjs/core`             | Value imports allowed in injected classes, which Nest needs at runtime                                                                                                                               |
| `vitest` or `jest`         | Test rules, with titles that start with "should"                                                                                                                                                     |
| Aliases in `tsconfig.json` | Aliases instead of `../` imports in `src`                                                                                                                                                            |

Run it from the folder of that `package.json`. For a rule that only one project needs, spread the
configuration: `export default { ...config, rules: { … } }`.

## Moving from version 1

1. Remove `eslint`, its plugins and `globals`.
2. Replace `eslint.config.mjs` with the file above, and `eslint .` with `oxlint`.
3. The templates of `.astro` files are not checked, only their scripts.

## Releases

[Changesets](https://github.com/changesets/changesets): add one (`pnpm changeset`) with each change.
On `main`, a "Version Packages" PR publishes to npm when it is merged.
