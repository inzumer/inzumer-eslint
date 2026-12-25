import { describe, it } from 'node:test';

import { RuleTester } from 'oxlint/plugins-dev';

import inzumer from '../rules.js';

RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({ languageOptions: { parserOptions: { lang: 'tsx' } } });
const errors = [{ messageId: 'found' }];
const toInvalid = (sample) =>
  typeof sample === 'string' ? { code: sample, errors } : { ...sample, errors };
const check = (name, valid, invalid) =>
  tester.run(name, inzumer.rules[name], { valid, invalid: invalid.map(toInvalid) });

check(
  'blank-lines',
  ['if (a) { b(); }\n\nc();', 'const f = () => {\n  b();\n\n  return c;\n};', 'if (a) { b(); }'],
  [
    { code: 'if (a) { b(); }\nc();', output: 'if (a) { b(); }\n\nc();' },
    { code: 'if (a) { b(); } c();', output: 'if (a) { b(); }\n\n c();' },
    { code: 'if (a) { b(); } // why\nc();', output: 'if (a) { b(); } // why\n\nc();' },
    {
      code: 'const f = () => {\n  b();\n  return c;\n};',
      output: 'const f = () => {\n  b();\n\n  return c;\n};',
    },
  ],
);

check(
  'click-events-have-key-events',
  [
    '<button onClick={choose} />',
    '<Card onClick={choose} />',
    '<div onClick={choose} onKeyDown={choose} />',
    '<div onClick={choose} aria-hidden />',
    '<><input aria-activedescendant={active} /><li role="option" onClick={choose} /></>',
  ],
  [
    '<li role="option" onClick={choose} />',
    '<div onClick={choose} aria-hidden="false" />',
    '<a onClick={choose} />',
    '<><input aria-activedescendant={active} /><div onClick={choose} /></>',
  ],
);

check(
  'no-comments',
  ['foo();', '#!/usr/bin/env node\nfoo();', '// @ts-expect-error\nfoo();'],
  ['// why\nfoo();', '/** Adds. */\nexport const add = (a) => a + 1;', '<p>{/* why */}</p>'],
);

check(
  'no-disable-comments',
  ['foo();', '// disable the button\nfoo();'],
  ['foo(); // eslint-disable-line', '// oxlint-disable-next-line\nfoo();', '/* oxlint-disable */'],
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
