// Requires a space after `{` and before `}` in the objects of Vue templates, like
// `@stylistic/list-style` does in scripts. eslint-plugin-vue still relies on the deprecated
// `@stylistic/object-curly-spacing` rule for this, which prints a deprecation warning.

export default {
    meta: {
        type: 'layout',
        fixable: 'whitespace',
        docs: {
            description: 'Require spaces inside the curly braces of objects in Vue templates'
        },
        schema: [],
        messages: {
            after: 'A space is required after \'{\'.',
            before: 'A space is required before \'}\'.'
        }
    },
    create(context) {
        const services = context.sourceCode.parserServices;

        if (!services?.defineTemplateBodyVisitor) {
            return {};
        }

        const tokens = services.getTemplateBodyTokenStore();

        function isTouching(left, right) {
            return left.range[1] === right.range[0];
        }

        function check(node) {
            const open = tokens.getFirstToken(node);
            const close = tokens.getLastToken(node);

            const first = tokens.getTokenAfter(open, {
                includeComments: true
            });

            const last = tokens.getTokenBefore(close, {
                includeComments: true
            });

            if (first === close) {
                return;
            }

            if (isTouching(open, first)) {
                context.report({
                    loc: open.loc,
                    messageId: 'after',
                    fix: fixer => fixer.insertTextAfter(open, ' ')
                });
            }

            if (isTouching(last, close)) {
                context.report({
                    loc: close.loc,
                    messageId: 'before',
                    fix: fixer => fixer.insertTextBefore(close, ' ')
                });
            }
        }

        return services.defineTemplateBodyVisitor({
            ObjectExpression: check,
            ObjectPattern: check
        });
    }
};
