// @ts-check
const PRAGMA = /^(\/\s*<reference\b|\s*(eslint-|@ts-|@vitest-environment\b))/;
const FUNCTIONS = ['ArrowFunctionExpression', 'FunctionExpression', 'FunctionDeclaration'];
const JSX = ['JSXElement', 'JSXFragment'];

const isFunction = (node) =>
  FUNCTIONS.includes(node?.type) ||
  (node?.type === 'CallExpression' && node.arguments.some(isFunction)) ||
  (node?.type === 'TSAsExpression' && isFunction(node.expression));

const declaresFunction = (statement) => {
  const node = statement.declaration ?? statement;

  return (
    ['FunctionDeclaration', 'TSDeclareFunction'].includes(node.type) ||
    (statement.type === 'ExportDefaultDeclaration' && isFunction(node)) ||
    (node.type === 'VariableDeclaration' &&
      node.declarations.length === 1 &&
      isFunction(node.declarations[0].init))
  );
};

const isJsDoc = (comment) => comment.type === 'Block' && comment.value.startsWith('*');

/** Enclosing `if` whose branch holds the node, without leaving the current function. */
const enclosingIf = (node) => {
  let child = node;
  let parent = node.parent;

  while (parent && !FUNCTIONS.includes(parent.type)) {
    if (parent.type === 'IfStatement' && !isElseIf(child, parent)) {
      return parent;
    }

    child = parent;
    parent = parent.parent;
  }

  return null;
};

const isElseIf = (child, parent) => child.type === 'IfStatement' && parent.alternate === child;

const rule = (description, message, create) => ({
  meta: { type: 'suggestion', docs: { description }, schema: [], messages: { found: message } },
  create: (context) => create((node) => context.report({ node, messageId: 'found' }), context),
});

export const inzumer = {
  rules: {
    'no-comments': rule(
      'Only a JSDoc right above a top-level function',
      'No comments: only a JSDoc right above a top-level function.',
      (report, { sourceCode }) => ({
        Program: (program) => {
          const allowed = new Set(
            program.body
              .filter(declaresFunction)
              .map((statement) => sourceCode.getCommentsBefore(statement).at(-1))
              .filter((comment) => comment && isJsDoc(comment)),
          );

          sourceCode
            .getAllComments()
            .filter((comment) => comment.type !== 'Shebang')
            .filter((comment) => !PRAGMA.test(comment.value) && !allowed.has(comment))
            .forEach(report);
        },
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

const isOption = (element) =>
  element.attributes.some(({ name, value }) => name?.name === 'role' && value?.value === 'option');

/** Accepts the options of a combobox: the field keeps the focus and handles the keyboard for them. */
export const acceptComboboxOptions = (original) => ({
  ...original,
  create: (context) => {
    const isCombobox = context.sourceCode.getText().includes('aria-activedescendant');
    const report = (problem) => {
      const isHandledByField = isCombobox && isOption(problem.node);

      if (!isHandledByField) {
        context.report(problem);
      }
    };

    return original.create(Object.create(context, { report: { value: report } }));
  },
});
