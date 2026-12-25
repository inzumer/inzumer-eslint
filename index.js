import { aliases } from './aliases.js';
import { base } from './base.js';
import { clean } from './clean.js';
import { nest } from './nest.js';
import { readProject } from './project.js';
import { react } from './react.js';
import { testing } from './testing.js';

const { hasAliases, hasNest, hasReact, hasUnitTests } = readProject(process.cwd());

export default {
  extends: [
    base,
    ...(hasReact ? [react] : []),
    ...(hasNest ? [nest] : []),
    ...(hasAliases ? [aliases] : []),
    ...(hasUnitTests ? [testing] : []),
    clean,
  ],
  ignorePatterns: ['**/node_modules/**', '**/public/**', '**/vendor/**'],
};
