import { errors } from './plugin.js';

export const testing = {
  overrides: [
    {
      files: ['**/*.{test,spec}.{js,jsx,ts,tsx}', '**/{test,__tests__}/**'],
      plugins: ['vitest'],
      rules: {
        ...errors('vitest', [
          'expect-expect',
          'no-commented-out-tests',
          'no-conditional-expect',
          'no-focused-tests',
          'no-identical-title',
          'no-import-node-test',
          'no-interpolation-in-snapshots',
          'no-mocks-import',
          'no-standalone-expect',
          'no-unneeded-async-expect-function',
          'prefer-called-exactly-once-with',
          'prefer-to-be',
          'prefer-to-have-length',
          'require-local-test-context-for-concurrent-snapshots',
          'valid-describe-callback',
          'valid-expect',
          'valid-expect-in-promise',
        ]),
        'vitest/consistent-test-it': ['error', { fn: 'it' }],
        'vitest/no-disabled-tests': 'warn',
        'vitest/valid-title': [
          'warn',
          { mustMatch: { it: ['^should ', 'Test titles must start with "should "'] } },
        ],
      },
    },
  ],
};
