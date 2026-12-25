import { errors, inzumerPlugin } from './plugin.js';

const LIST_ROLES = ['listbox', 'menu', 'menubar', 'radiogroup', 'tablist', 'tree', 'treegrid'];
const KEYBOARD = ['onKeyPress', 'onKeyDown', 'onKeyUp'];
const MOUSE = ['onClick', 'onMouseDown', 'onMouseUp'];
const LOADING = ['onError', 'onLoad'];

export const react = {
  plugins: ['react', 'jsx-a11y'],
  jsPlugins: [inzumerPlugin],
  rules: {
    ...errors('react', [
      'jsx-key',
      'jsx-no-comment-textnodes',
      'jsx-no-duplicate-props',
      'jsx-no-target-blank',
      'jsx-no-undef',
      'no-children-prop',
      'no-danger-with-children',
      'no-direct-mutation-state',
      'no-find-dom-node',
      'no-is-mounted',
      'no-render-return-value',
      'no-string-refs',
      'no-unescaped-entities',
      'no-unknown-property',
      'require-render-return',
      'rules-of-hooks',
    ]),
    'react/display-name': 'warn',
    'react/exhaustive-deps': 'warn',
    ...errors('jsx-a11y', [
      'alt-text',
      'anchor-has-content',
      'anchor-is-valid',
      'aria-activedescendant-has-tabindex',
      'aria-props',
      'aria-proptypes',
      'aria-role',
      'aria-unsupported-elements',
      'autocomplete-valid',
      'heading-has-content',
      'html-has-lang',
      'iframe-has-title',
      'img-redundant-alt',
      'label-has-associated-control',
      'media-has-caption',
      'mouse-events-have-key-events',
      'no-access-key',
      'no-autofocus',
      'no-distracting-elements',
      'role-has-required-aria-props',
      'role-supports-aria-props',
      'scope',
      'tabindex-no-positive',
    ]),
    'jsx-a11y/interactive-supports-focus': [
      'error',
      {
        tabbable: ['button', 'checkbox', 'link', 'searchbox', 'spinbutton', 'switch', 'textbox'],
      },
    ],
    'jsx-a11y/no-interactive-element-to-noninteractive-role': [
      'error',
      { tr: ['none', 'presentation'], canvas: ['img'] },
    ],
    'jsx-a11y/no-noninteractive-element-interactions': [
      'error',
      {
        handlers: [...MOUSE, ...KEYBOARD, ...LOADING],
        alert: KEYBOARD,
        body: LOADING,
        dialog: KEYBOARD,
        iframe: LOADING,
        img: LOADING,
      },
    ],
    'jsx-a11y/no-noninteractive-element-to-interactive-role': [
      'error',
      {
        ul: LIST_ROLES,
        ol: LIST_ROLES,
        li: ['menuitem', 'menuitemradio', 'menuitemcheckbox', 'option', 'row', 'tab', 'treeitem'],
        table: ['grid'],
        td: ['gridcell'],
        fieldset: ['radiogroup', 'presentation'],
      },
    ],
    'jsx-a11y/no-noninteractive-tabindex': [
      'error',
      { tags: [], roles: ['tabpanel'], allowExpressionValues: true },
    ],
    'jsx-a11y/no-redundant-roles': ['error', { nav: ['navigation'], td: ['gridcell'] }],
    'jsx-a11y/no-static-element-interactions': [
      'error',
      { allowExpressionValues: true, handlers: [...MOUSE, ...KEYBOARD] },
    ],
    'inzumer/click-events-have-key-events': 'error',
  },
  overrides: [
    {
      files: ['**/Switch/**'],
      rules: { 'jsx-a11y/role-has-required-aria-props': 'off' },
    },
  ],
};
