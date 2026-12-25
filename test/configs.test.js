import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const OXLINT = fileURLToPath(new URL('../bin/oxlint.js', import.meta.url));
const PACKAGE = new URL('../index.js', import.meta.url).href;

describe('config', () => {
  let folder;

  const write = (file, content) => {
    const target = join(folder, file);

    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
  };

  const lint = (packages, file, code) => {
    const dependencies = Object.fromEntries(packages.map((name) => [name, '*']));

    write('package.json', JSON.stringify({ dependencies }));
    write('oxlint.config.mts', `export { default } from '${PACKAGE}';\n`);
    write(file, code);

    const { stdout } = spawnSync(process.execPath, [OXLINT, '-f', 'json', file], {
      cwd: folder,
      encoding: 'utf8',
    });

    return JSON.parse(stdout)
      .diagnostics.map(({ code: rule, severity }) => `${severity} ${rule}`)
      .sort();
  };

  beforeEach(() => {
    folder = mkdtempSync(join(tmpdir(), 'inzumer-eslint-'));
  });

  afterEach(() => rmSync(folder, { recursive: true }));

  it('should lint TypeScript without React rules when the project has no React', () => {
    const code = 'import { a } from \'a\';\nexport const b = <img src="b.png" />;\n';

    assert.deepEqual(lint([], 'a.tsx', code), ['error eslint(no-unused-vars)']);
  });

  it('should add hooks and accessibility when the project has React', () => {
    const code =
      'export const App = () => {\n  if (a) {\n    useState();\n  }\n\n  return <img src="a.png" />;\n};\n';

    assert.deepEqual(lint(['react'], 'a.tsx', code), [
      'error jsx-a11y(alt-text)',
      'error react-hooks(rules-of-hooks)',
    ]);
  });

  it('should allow the gridcell role in a cell and reject the redundant ones', () => {
    const code =
      'export const A = () => <td role="gridcell" />;\nexport const B = () => <button role="button" />;\n';

    assert.deepEqual(lint(['react'], 'a.tsx', code), ['error jsx-a11y(no-redundant-roles)']);
  });

  it('should add the test rules only to the tests and only with a test runner', () => {
    const code = "it.only('should add', () => {\n  expect(1).toBe(1);\n});\n";

    assert.deepEqual(lint(['vitest'], 'a.test.ts', code), ['error vitest(no-focused-tests)']);
    assert.deepEqual(lint(['vitest'], 'a.ts', code), []);
    assert.deepEqual(lint([], 'a.test.ts', code), []);
  });

  it('should keep value imports in the injected classes of Nest', () => {
    const code =
      "import { Api } from './api';\n\nexport class Users {\n  constructor(private readonly api: Api) {}\n}\n";

    assert.deepEqual(lint(['@nestjs/core'], 'users.service.ts', code), []);
    assert.deepEqual(lint(['@nestjs/core'], 'users.ts', code), [
      'error typescript(consistent-type-imports)',
    ]);
  });

  it('should ask for the aliases only when tsconfig.json has them', () => {
    const code = "import { a } from '../a';\n\nexport const b = a;\n";

    assert.deepEqual(lint([], 'src/b/b.ts', code), []);
    write('tsconfig.json', '{ "compilerOptions": { "paths": { "@utils": ["./src/utils"] } } }');
    assert.deepEqual(lint([], 'src/b/b.ts', code), ['warning eslint(no-restricted-imports)']);
  });

  it('should report circular imports', () => {
    write('b.ts', "import { a } from './a';\n\nexport const b = () => a;\n");

    const code = "import { b } from './b';\n\nexport const a = () => b;\n";

    assert.deepEqual(lint([], 'a.ts', code), ['warning import(no-cycle)']);
  });

  it('should not let a comment turn rules off', () => {
    const ignored = lint([], 'a.ts', '/* eslint-disable */\ndebug;\n');
    const reported = lint([], 'b.ts', 'debug; // oxlint-disable-line\n');

    assert.ok(ignored.includes('error eslint(no-unused-expressions)'));
    assert.ok(reported.includes('error inzumer(no-disable-comments)'));
  });
});
