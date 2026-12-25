export const aliases = {
  overrides: [
    {
      files: ['**/src/**'],
      excludeFiles: ['**/__tests__/**'],
      rules: {
        'eslint/no-restricted-imports': [
          'warn',
          {
            patterns: [
              {
                group: ['../**', '!../**/__tests__/**'],
                message: 'Use a path alias (@components, @utils…) instead of ../',
              },
            ],
          },
        ],
      },
    },
  ],
};
