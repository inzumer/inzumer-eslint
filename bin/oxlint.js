#!/usr/bin/env node
await import(new URL('./dist/cli.js', import.meta.resolve('oxlint/package.json')).href);
