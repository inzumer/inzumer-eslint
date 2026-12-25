import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ALIAS = /"@[\w-]*(\/\*)?"\s*:\s*\[/;

const read = (file) => (existsSync(file) ? readFileSync(file, 'utf8') : '');

export const readProject = (folder) => {
  const { dependencies, devDependencies, peerDependencies } = JSON.parse(
    read(join(folder, 'package.json')) || '{}',
  );
  const packages = Object.keys({ ...dependencies, ...devDependencies, ...peerDependencies });
  const uses = (...names) => names.some((name) => packages.includes(name));

  return {
    hasAliases: ALIAS.test(read(join(folder, 'tsconfig.json'))),
    hasNest: uses('@nestjs/core'),
    hasReact: uses('react', 'react-native'),
    hasUnitTests: uses('vitest', 'jest'),
  };
};
