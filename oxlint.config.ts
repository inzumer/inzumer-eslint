import { defineConfig } from 'oxlint';

import { base, clean } from './index.js';

export default defineConfig({ extends: [base, clean] });
