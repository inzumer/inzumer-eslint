# @inzumer/eslint

## 2.0.1

### Patch Changes

- c9ea5ac: Allow `role="gridcell"` in `<td>`, as version 1 did: a cell is only a gridcell inside a grid.

## 2.0.0

### Major Changes

- 8e8dffa: The rules are now for Oxlint instead of ESLint and need no configuration: `export { default } from '@inzumer/eslint'` in `oxlint.config.mts`. Oxlint is included, and the React, Nest, test and alias rules turn on from the project's `package.json` and `tsconfig.json`. New: circular imports, `inzumer/no-comments` also reports JSDoc, unused variables are errors, and comments that turn rules off are rejected. The README has the steps to move from version 1.

## 1.3.0

### Minor Changes

- 2dd9860: Accept clicks on the options of a combobox that handles the keyboard from its field, and ignore `eslint-disable` comments in the `clean` config.

## 1.2.0

### Minor Changes

- 1101004: Add the opt-in `clean` config and the `inzumer/*` rules (no comments, nested ifs, early returns, silent catches or inline parameter types), all as warnings

## 1.1.0

### Minor Changes

- fff07a8: Blank line after every `if` and before every `return` (`@stylistic/padding-line-between-statements`). Existing code is fixed with `eslint --fix`.
