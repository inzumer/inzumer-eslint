const PRAGMA = /^(\/\s*<reference\b|\s*(@ts-|@vitest-environment\b))/;
const FUNCTIONS = ['ArrowFunctionExpression', 'FunctionExpression', 'FunctionDeclaration'];
const JSX = ['JSXElement', 'JSXFragment'];

const isElseIf = (child, parent) => child.type === 'IfStatement' && parent.alternate === child;

const enclosingIf = (node) => {
  const { parent } = node;
  const isBoundary = !parent || FUNCTIONS.includes(parent.type);
  const isBranch = parent?.type === 'IfStatement' && !isElseIf(node, parent);
  const found = isBranch ? parent : null;

  return isBoundary || isBranch ? found : enclosingIf(parent);
};

const rule = (description, message, create) => ({
  meta: { type: 'suggestion', docs: { description }, schema: [], messages: { found: message } },
  create: (context) =>
    create((node, loc = node.loc) => context.report({ loc, messageId: 'found' }), context),
});

const isDisableComment = ({ value }) => /^\s*(eslint|oxlint)-(disable|enable)\b/.test(value);

const locationOutsideItsReach = ({ value, loc }) => {
  const below = { line: loc.end.line + 1, column: 0 };

  return value.includes('-disable-line') ? { start: below, end: below } : loc;
};

const lineGap = (previous, next) => next.loc.start.line - previous.loc.end.line;

const needsBlankLine = (previous, next) =>
  previous.type === 'IfStatement' || next.type === 'ReturnStatement';

const reportMissingBlankLines = (context, statements) => {
  const { sourceCode } = context;

  statements.slice(1).forEach((next, index) => {
    const previous = statements[index];
    const steps = [previous, ...sourceCode.getCommentsBefore(next), next];
    const isSeparated = steps.slice(1).some((step, at) => lineGap(steps[at], step) > 1);

    if (needsBlankLine(previous, next) && !isSeparated) {
      const anchorIndex = steps.slice(1, -1).filter((step) => lineGap(previous, step) === 0).length;
      const anchor = steps[anchorIndex];
      const isSameLine = lineGap(anchor, steps[anchorIndex + 1]) === 0;

      context.report({
        node: next,
        messageId: 'found',
        fix: (fixer) => fixer.insertTextAfter(anchor, isSameLine ? '\n\n' : '\n'),
      });
    }
  });
};

const KEY_HANDLERS = ['onKeyDown', 'onKeyUp', 'onKeyPress'];
const INTERACTIVE = ['button', 'input', 'option', 'select', 'summary', 'textarea'];
const PRESENTATION = ['none', 'presentation'];

const attributeNamed = (element, name) =>
  element.attributes.find((attribute) => attribute.name?.name === name);

const isHidden = (element) => {
  const attribute = attributeNamed(element, 'aria-hidden');
  const value = attribute?.value?.expression?.value ?? attribute?.value?.value ?? true;

  return Boolean(attribute) && String(value) === 'true';
};

const isOperable = (element) => {
  const { name } = element.name;
  const isComponent = !/^[a-z]/.test(name ?? '');
  const isLink = name === 'a' && Boolean(attributeNamed(element, 'href'));

  return isComponent || isLink || INTERACTIVE.includes(name);
};

const answersToKeyboard = (element, isCombobox) => {
  const role = attributeNamed(element, 'role')?.value?.value;
  const isHandledByField = isCombobox && role === 'option';
  const hasKeyHandler = KEY_HANDLERS.some((handler) => attributeNamed(element, handler));

  return (
    isOperable(element) ||
    isHandledByField ||
    hasKeyHandler ||
    isHidden(element) ||
    PRESENTATION.includes(role)
  );
};

const inzumer = {
  meta: { name: 'inzumer' },
  rules: {
    'blank-lines': {
      meta: {
        type: 'layout',
        docs: { description: 'A blank line after every `if` and before every `return`' },
        fixable: 'whitespace',
        schema: [],
        messages: { found: 'Leave a blank line after an `if` and before a `return`.' },
      },
      create: (context) => ({
        Program: ({ body }) => reportMissingBlankLines(context, body),
        BlockStatement: ({ body }) => reportMissingBlankLines(context, body),
        SwitchCase: ({ consequent }) => reportMissingBlankLines(context, consequent),
      }),
    },
    'click-events-have-key-events': rule(
      'Clickable elements also answer to the keyboard',
      'Add a keyboard handler next to `onClick`, or use a button.',
      (report, { sourceCode }) => {
        const isCombobox = sourceCode.getText().includes('aria-activedescendant');

        return {
          JSXOpeningElement: (node) => {
            const isClickable = Boolean(attributeNamed(node, 'onClick'));

            if (isClickable && !answersToKeyboard(node, isCombobox)) {
              report(node);
            }
          },
        };
      },
    ),
    'no-comments': rule(
      'No comments, JSDoc included',
      'No comments: say it with names and types.',
      (report, { sourceCode }) => ({
        Program: () =>
          sourceCode
            .getAllComments()
            .filter(({ type, value }) => type !== 'Shebang' && !PRAGMA.test(value))
            .forEach((comment) => report(comment)),
      }),
    ),
    'no-disable-comments': rule(
      'No comment turns a rule off',
      'Fix the code, or adjust the rule once in the lint config.',
      (report, { sourceCode }) => ({
        Program: () =>
          sourceCode
            .getAllComments()
            .filter(isDisableComment)
            .forEach((comment) => report(comment, locationOutsideItsReach(comment))),
      }),
    ),
    'no-nested-if': rule(
      'No `if` inside another `if`',
      'Do not nest ifs: join the conditions in a named constant.',
      (report) => ({
        IfStatement: (node) => {
          if (enclosingIf(node)) {
            report(node);
          }
        },
      }),
    ),
    'no-early-return': rule(
      'No `return` inside an `if`, except a component that returns its error or loading state',
      'No early returns: use a named condition or a lookup object.',
      (report) => ({
        ReturnStatement: (node) => {
          if (enclosingIf(node) && !JSX.includes(node.argument?.type)) {
            report(node);
          }
        },
      }),
    ),
    'no-silent-catch': rule(
      'Every `catch` reads the error',
      'Do not discard the error: log it, rethrow it or turn it into state.',
      (report) => ({
        CatchClause: (node) => {
          if (!node.param) {
            report(node);
          }
        },
        "CallExpression[callee.property.name='catch']": (node) => {
          const [handler] = node.arguments;

          if (FUNCTIONS.includes(handler?.type) && handler.params.length === 0) {
            report(handler);
          }
        },
      }),
    ),
    'no-inline-types': rule(
      'Parameter types have a name',
      'Give this type a name above the function.',
      (report) => ({ ':function > .params TSTypeLiteral': report }),
    ),
  },
};

export default inzumer;
