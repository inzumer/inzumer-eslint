import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Linter } from 'eslint';

import { clean, react } from '../index.js';

const RULE = 'jsx-a11y/click-events-have-key-events';

const option = '<li role="option" aria-selected onClick={choose} />';
const combobox = `<input role="combobox" aria-activedescendant={active} />`;

const reports = (code, rule) => {
  const plugins = Object.assign({}, ...react.map((config) => config.plugins));
  const messages = new Linter().verify(
    `export const App = () => <div>${code}</div>;`,
    {
      files: ['**/*.jsx'],
      plugins,
      languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
      rules: { [rule]: 'error' },
    },
    'app.jsx',
  );

  return messages.length;
};

test('should accept the options of a combobox that handles the keyboard', () => {
  assert.equal(reports(combobox + option, RULE), 0);
});

test('should report options without a field that handles the keyboard', () => {
  assert.equal(reports(option, RULE), 1);
});

test('should report any other element that only listens to clicks', () => {
  assert.equal(reports(`${combobox}<div onClick={choose} />`, RULE), 1);
});

test('should ignore the comments that turn rules off in the clean config', () => {
  assert.equal(clean[0].linterOptions.noInlineConfig, true);
});
