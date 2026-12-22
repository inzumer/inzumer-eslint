# @inzumer/eslint

## 1.3.0

### Minor Changes

- 2dd9860: Accept clicks on the options of a combobox that handles the keyboard from its field, and ignore `eslint-disable` comments in the `clean` config.

## 1.2.0

### Minor Changes

- 1101004: Add the opt-in `clean` config and the `inzumer/*` rules (no comments, nested ifs, early returns, silent catches or inline parameter types), all as warnings

## 1.1.0

### Minor Changes

- fff07a8: Blank line after every `if` and before every `return` (`@stylistic/padding-line-between-statements`). Existing code is fixed with `eslint --fix`.
