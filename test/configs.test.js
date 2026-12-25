import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const OXLINT = fileURLToPath(new URL('../node_modules/oxlint/bin/oxlint', import.meta.url));
const PACKAGE = new URL('../index.js', import.meta.url).href;

describe('presets', () => {
  let folder;

  const lint = (presets, file, code) => {
    const config = join(folder, 'oxlint.config.mjs');
    const target = join(folder, file);

    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, code);
    writeFileSync(
      config,
      `import { ${presets} } from '${PACKAGE}';\nexport default { extends: [${presets}] };\n`,
    );
    const { stdout } = spawnSync(process.execPath, [OXLINT, '-c', config, '-f', 'json', target], {
      encoding: 'utf8',
    });

    return JSON.parse(stdout).diagnostics.map(({ code: rule, severity }) => `${severity} ${rule}`);
  };

  before(() => {
    folder = mkdtempSync(join(tmpdir(), 'inzumer-eslint-'));
  });

  after(() => rmSync(folder, { recursive: true }));

  it('should lint TypeScript without React rules in base', () => {
    const code = "import { a } from 'a';\nexport const b = <div onClick={run} />;\n";

    assert.deepEqual(lint('base', 'a.tsx', code), ['error eslint(no-unused-vars)']);
  });

  it('should add hooks and accessibility in react', () => {
    const code =
      'export const App = () => {\n  if (a) {\n    useState();\n  }\n\n  return <img src="a.png" />;\n};\n';

    assert.deepEqual(lint('base, react', 'a.tsx', code).sort(), [
      'error jsx-a11y(alt-text)',
      'error react-hooks(rules-of-hooks)',
    ]);
  });

  it('should add the Vitest rules only to the tests', () => {
    const code = "it.only('adds', () => {\n  expect(1).toBe(1);\n});\n";

    assert.deepEqual(lint('base, testing', 'a.test.ts', code), ['error vitest(no-focused-tests)']);
    assert.deepEqual(lint('base, testing', 'a.ts', code), []);
  });

  it('should keep value imports in the injected classes of nest', () => {
    const code =
      "import { Api } from './api';\n\nexport class Users {\n  constructor(private readonly api: Api) {}\n}\n";

    assert.deepEqual(lint('base, nest', 'users.service.ts', code), []);
    assert.deepEqual(lint('base, nest', 'users.ts', code), [
      'error typescript(consistent-type-imports)',
    ]);
  });

  it('should not let a comment turn rules off in clean', () => {
    const ignored = lint('base, clean', 'a.ts', '/* eslint-disable */\ndebug;\n');
    const reported = lint('base, clean', 'b.ts', 'debug; // oxlint-disable-line\n');

    assert.ok(ignored.includes('error eslint(no-unused-expressions)'));
    assert.ok(reported.includes('error inzumer(no-disable-comments)'));
  });
});
