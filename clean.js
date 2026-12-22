// @ts-check
import { inzumer } from './rules.js';

const COMPONENT_LINES = 150;
const FUNCTION_LINES = 50;
const countLines = (max) => ['warn', { max, skipBlankLines: true, skipComments: true }];

/** @type {import('eslint').Linter.Config[]} */
export const clean = [
  {
    files: ['**/*.{js,jsx,mjs,cjs,ts,tsx}'],
    plugins: { inzumer },
    linterOptions: { noInlineConfig: true },
    rules: {
      'inzumer/no-comments': 'warn',
      'inzumer/no-nested-if': 'warn',
      'inzumer/no-early-return': 'warn',
      'inzumer/no-silent-catch': 'warn',
      'no-nested-ternary': 'warn',
      complexity: ['warn', 10],
      'max-lines': countLines(250),
      'max-lines-per-function': countLines(FUNCTION_LINES),
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      'inzumer/no-inline-types': 'warn',
      '@typescript-eslint/consistent-type-assertions': ['warn', { assertionStyle: 'never' }],
    },
  },
  {
    files: ['**/*.{jsx,tsx}'],
    rules: { 'max-lines-per-function': countLines(COMPONENT_LINES) },
  },
  {
    files: ['**/*.{test,spec}.{ts,tsx}', '**/{test,tests,__tests__}/**'],
    rules: {
      'inzumer/no-inline-types': 'off',
      '@typescript-eslint/consistent-type-assertions': 'off',
      'max-lines': 'off',
      'max-lines-per-function': 'off',
    },
  },
];
