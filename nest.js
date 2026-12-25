const INJECTED = [
  'controller',
  'filter',
  'gateway',
  'guard',
  'interceptor',
  'loader',
  'middleware',
  'pipe',
  'resolver',
  'seeder',
  'service',
  'strategy',
  'subscriber',
];

export const nest = {
  overrides: [
    {
      files: [`**/*.{${INJECTED.join(',')}}.ts`],
      rules: { 'typescript/consistent-type-imports': 'off' },
    },
  ],
};
