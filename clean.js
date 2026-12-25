import { inzumerPlugin } from './plugin.js';

const COMPONENT_LINES = 150;
const FUNCTION_LINES = 50;
const countLines = (max) => ['warn', { max, skipBlankLines: true, skipComments: true }];

export const clean = {
  plugins: ['typescript'],
  jsPlugins: [inzumerPlugin],
  options: { respectEslintDisableDirectives: false },
  rules: {
    'inzumer/no-disable-comments': 'error',
    'inzumer/no-comments': 'warn',
    'inzumer/no-nested-if': 'warn',
    'inzumer/no-early-return': 'warn',
    'inzumer/no-silent-catch': 'warn',
    'eslint/no-nested-ternary': 'warn',
    'eslint/complexity': ['warn', 10],
    'eslint/max-lines': countLines(250),
    'eslint/max-lines-per-function': countLines(FUNCTION_LINES),
  },
  overrides: [
    {
      files: ['**/constants/routes/**', '**/constants/routes.ts'],
      rules: { 'inzumer/no-comments': 'off' },
    },
    {
      files: ['**/*.{ts,tsx}'],
      rules: {
        'inzumer/no-inline-types': 'warn',
        'typescript/consistent-type-assertions': ['warn', { assertionStyle: 'never' }],
      },
    },
    {
      files: ['**/*.{jsx,tsx}'],
      rules: { 'eslint/max-lines-per-function': countLines(COMPONENT_LINES) },
    },
    {
      files: ['**/*.{test,spec}.{ts,tsx}', '**/{test,tests,__tests__}/**'],
      rules: {
        'inzumer/no-inline-types': 'off',
        'typescript/consistent-type-assertions': 'off',
        'eslint/max-lines': 'off',
        'eslint/max-lines-per-function': 'off',
      },
    },
  ],
};
