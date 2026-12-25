import { fileURLToPath } from 'node:url';

export const inzumerPlugin = {
  name: 'inzumer',
  specifier: fileURLToPath(new URL('./rules.js', import.meta.url)),
};

export const errors = (plugin, names) =>
  Object.fromEntries(names.map((name) => [`${plugin}/${name}`, 'error']));
