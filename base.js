import { errors, inzumerPlugin } from './plugin.js';

export const base = {
  plugins: ['typescript', 'import'],
  jsPlugins: [inzumerPlugin],
  categories: { correctness: 'off' },
  rules: {
    ...errors('typescript', [
      'ban-ts-comment',
      'no-duplicate-enum-values',
      'no-empty-object-type',
      'no-extra-non-null-assertion',
      'no-misused-new',
      'no-namespace',
      'no-non-null-asserted-optional-chain',
      'no-require-imports',
      'no-this-alias',
      'no-unnecessary-type-constraint',
      'no-unsafe-declaration-merging',
      'no-unsafe-function-type',
      'no-wrapper-object-types',
      'prefer-as-const',
      'prefer-namespace-keyword',
      'triple-slash-reference',
    ]),
    ...errors('eslint', ['no-array-constructor', 'no-unused-expressions']),
    'typescript/consistent-type-imports': [
      'error',
      { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
    ],
    'typescript/no-explicit-any': 'warn',
    'typescript/no-non-null-assertion': 'warn',
    'import/no-cycle': 'warn',
    'import/no-duplicates': 'error',
    'import/no-self-import': 'error',
    'eslint/no-unused-vars': [
      'error',
      {
        vars: 'all',
        varsIgnorePattern: '^_',
        args: 'after-used',
        argsIgnorePattern: '^_',
        fix: { imports: 'safe-fix', variables: 'off' },
      },
    ],
    'eslint/no-console': ['warn', { allow: ['warn', 'error'] }],
    'eslint/eqeqeq': ['error', 'always'],
    'eslint/curly': ['error', 'all'],
    'inzumer/blank-lines': 'error',
  },
  overrides: [
    {
      files: ['**/*.d.ts'],
      rules: {
        'typescript/no-empty-object-type': ['error', { allowInterfaces: 'with-single-extends' }],
      },
    },
    {
      files: ['**/*.config.{js,cjs}'],
      rules: { 'typescript/no-require-imports': 'off' },
    },
    {
      files: ['**/logger/**'],
      rules: { 'eslint/no-console': 'off' },
    },
  ],
};
