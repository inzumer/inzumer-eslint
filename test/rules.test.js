import { describe, it } from 'node:test';
import tsParser from '@typescript-eslint/parser';
import { RuleTester } from 'eslint';

import { inzumer } from '../rules.js';

RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({
  languageOptions: { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } },
});
const errors = [{ messageId: 'found' }];
const check = (name, valid, invalid) =>
  tester.run(name, inzumer.rules[name], {
    valid,
    invalid: invalid.map((code) => ({ code, errors })),
  });

check(
  'no-comments',
  ['/** Adds. */\nexport const add = (a) => a + 1;', '// eslint-disable-next-line\nfoo();'],
  ['// why\nfoo();', '/** Title */\nconst a = 1;'],
);

check(
  'no-nested-if',
  [
    'if (a) { b(); }',
    'if (a) { b(); } else if (c) { d(); }',
    'if (a) { run(() => { if (b) { c(); } }); }',
  ],
  ['if (a) { if (b) { c(); } }', 'if (a) { b(); } else { if (c) { d(); } }'],
);

check(
  'no-early-return',
  [
    'const f = () => { if (a) { b(); } return c; };',
    'const F = () => { if (a) { return <Loader />; } return <p />; };',
    'const f = () => { if (a) { run(() => { return b; }); } };',
  ],
  ['const f = () => { if (a) { return b; } return c; };'],
);

check(
  'no-silent-catch',
  ['try { a(); } catch (error) { log(error); }', 'a().catch((error) => log(error));'],
  ['try { a(); } catch { b(); }', 'a().catch(() => null);'],
);

check(
  'no-inline-types',
  ['const f = ({ id }: Options) => id;', 'type Options = { id: string };'],
  ['const f = ({ id }: { id: string }) => id;'],
);
