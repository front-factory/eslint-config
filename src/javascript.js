import js from '@eslint/js';
import globals from 'globals';
import stylistic from '@stylistic/eslint-plugin';

export const javascript = [
    js.configs.recommended,
    {
        name: 'front-factory/base',
        plugins: {
            '@stylistic': stylistic
        },
        rules: {
            'curly': [
                'error'
            ],
            '@stylistic/arrow-parens': [
                'error',
                'as-needed',
                {
                    requireForBlockBody: true
                }
            ],
            '@stylistic/arrow-spacing': [
                'error'
            ],
            '@stylistic/brace-style': [
                'error'
            ],
            '@stylistic/comma-dangle': [
                'error'
            ],
            '@stylistic/comma-spacing': [
                'error'
            ],
            '@stylistic/eol-last': [
                'error'
            ],
            '@stylistic/indent': [
                'error',
                4
            ],
            '@stylistic/key-spacing': [
                'error'
            ],
            '@stylistic/keyword-spacing': [
                'error'
            ],
            '@stylistic/list-style': [
                'error',
                {
                    singleLine: {
                        maxItems: 0
                    },
                    overrides: {
                        '()': 'off',
                        '<>': 'off',
                        'ExportNamedDeclaration': {
                            singleLine: {
                                maxItems: 2
                            }
                        },
                        'ImportAttributes': {
                            singleLine: {
                                maxItems: 100
                            }
                        },
                        'ImportDeclaration': {
                            singleLine: {
                                maxItems: 2
                            }
                        },
                        'ObjectPattern': {
                            singleLine: {
                                maxItems: 100
                            }
                        },
                        'TSTupleType': {
                            singleLine: {
                                maxItems: 100
                            }
                        }
                    }
                }
            ],
            '@stylistic/member-delimiter-style': [
                'error'
            ],
            '@stylistic/no-multiple-empty-lines': [
                'error',
                {
                    max: 1,
                    maxEOF: 0,
                    maxBOF: 0
                }
            ],
            '@stylistic/no-trailing-spaces': [
                'error'
            ],
            '@stylistic/padding-line-between-statements': [
                'error',
                {
                    blankLine: 'always',
                    prev: '*',
                    next: 'return'
                },
                {
                    blankLine: 'always',
                    prev: [
                        'const',
                        'let',
                        'var'
                    ],
                    next: '*'
                },
                {
                    blankLine: 'any',
                    prev: [
                        'const',
                        'let',
                        'var'
                    ],
                    next: [
                        'const',
                        'let',
                        'var'
                    ]
                },
                {
                    blankLine: 'always',
                    prev: '*',
                    next: [
                        'if',
                        'for',
                        'while',
                        'switch',
                        'try'
                    ]
                },
                {
                    blankLine: 'always',
                    prev: [
                        'if',
                        'for',
                        'while',
                        'switch',
                        'try'
                    ],
                    next: '*'
                },
                {
                    blankLine: 'always',
                    prev: 'block-like',
                    next: '*'
                },
                {
                    blankLine: 'always',
                    prev: 'multiline-expression',
                    next: '*'
                },
                {
                    blankLine: 'always',
                    prev: '*',
                    next: 'function'
                },
                {
                    blankLine: 'always',
                    prev: 'function',
                    next: '*'
                },
                {
                    blankLine: 'always',
                    prev: 'directive',
                    next: '*'
                },
                {
                    blankLine: 'always',
                    prev: 'import',
                    next: '*'
                },
                {
                    blankLine: 'any',
                    prev: 'import',
                    next: 'import'
                },
                {
                    blankLine: 'always',
                    prev: '*',
                    next: 'export'
                },
                {
                    blankLine: 'always',
                    prev: 'export',
                    next: '*'
                },
                {
                    blankLine: 'any',
                    prev: 'export',
                    next: 'export'
                },
                {
                    blankLine: 'always',
                    prev: [
                        'const',
                        'var'
                    ],
                    next: 'let'
                },
                {
                    blankLine: 'always',
                    prev: 'let',
                    next: [
                        'const',
                        'var'
                    ]
                },
                {
                    blankLine: 'always',
                    prev: '*',
                    next: [
                        'multiline-const',
                        'multiline-export',
                        'multiline-expression',
                        'multiline-let',
                        'multiline-type',
                        'multiline-var',
                        {
                            selector: 'ImportDeclaration',
                            lineMode: 'multiline'
                        }
                    ]
                },
                {
                    blankLine: 'always',
                    prev: [
                        'multiline-const',
                        'multiline-export',
                        'multiline-let',
                        'multiline-type',
                        'multiline-var',
                        {
                            selector: 'ImportDeclaration',
                            lineMode: 'multiline'
                        }
                    ],
                    next: '*'
                },
                {
                    blankLine: 'always',
                    prev: {
                        selector: 'ExpressionStatement[expression.callee.type="Super"]'
                    },
                    next: '*'
                }
            ],
            '@stylistic/quote-props': [
                'error',
                'consistent-as-needed'
            ],
            '@stylistic/quotes': [
                'error',
                'single'
            ],
            '@stylistic/semi': [
                'error'
            ],
            '@stylistic/space-before-blocks': [
                'error'
            ],
            '@stylistic/space-before-function-paren': [
                'error',
                {
                    anonymous: 'always',
                    named: 'never',
                    asyncArrow: 'always'
                }
            ],
            '@stylistic/space-in-parens': [
                'error'
            ],
            '@stylistic/space-infix-ops': [
                'error'
            ],
            '@stylistic/type-annotation-spacing': [
                'error'
            ],
            '@stylistic/type-generic-spacing': [
                'error'
            ],
            '@stylistic/type-named-tuple-spacing': [
                'error'
            ]
        }
    },
    {
        name: 'front-factory/jsx',
        files: [
            '**/*.jsx',
            '**/*.tsx'
        ],
        languageOptions: {
            parserOptions: {
                ecmaFeatures: {
                    jsx: true
                }
            }
        },
        rules: {
            '@stylistic/jsx-closing-bracket-location': [
                'error'
            ],
            '@stylistic/jsx-closing-tag-location': [
                'error'
            ],
            '@stylistic/jsx-curly-brace-presence': [
                'error',
                {
                    propElementValues: 'always'
                }
            ],
            '@stylistic/jsx-curly-newline': [
                'error'
            ],
            '@stylistic/jsx-curly-spacing': [
                'error',
                'never'
            ],
            '@stylistic/jsx-equals-spacing': [
                'error'
            ],
            '@stylistic/jsx-first-prop-new-line': [
                'error'
            ],
            '@stylistic/jsx-function-call-newline': [
                'error',
                'multiline'
            ],
            '@stylistic/jsx-indent-props': [
                'error',
                4
            ],
            '@stylistic/jsx-max-props-per-line': [
                'error',
                {
                    maximum: 1,
                    when: 'multiline'
                }
            ],
            '@stylistic/jsx-one-expression-per-line': [
                'error',
                {
                    allow: 'single-child'
                }
            ],
            '@stylistic/jsx-quotes': [
                'error'
            ],
            '@stylistic/jsx-tag-spacing': [
                'error',
                {
                    afterOpening: 'never',
                    beforeClosing: 'never',
                    beforeSelfClosing: 'always',
                    closingSlash: 'never'
                }
            ],
            '@stylistic/jsx-wrap-multilines': [
                'error',
                {
                    arrow: 'parens-new-line',
                    assignment: 'parens-new-line',
                    condition: 'parens-new-line',
                    declaration: 'parens-new-line',
                    logical: 'parens-new-line',
                    prop: 'parens-new-line',
                    propertyValue: 'parens-new-line',
                    return: 'parens-new-line'
                }
            ]
        }
    }
];

const browser = {
    name: 'front-factory/browser',
    languageOptions: {
        globals: {
            ...globals.browser
        }
    }
};

const node = [
    {
        name: 'front-factory/node',
        languageOptions: {
            globals: {
                ...globals.nodeBuiltin
            }
        }
    },
    {
        name: 'front-factory/node-commonjs',
        files: [
            '**/*.cjs'
        ],
        languageOptions: {
            globals: {
                ...globals.node
            }
        }
    }
];

const universal = {
    name: 'front-factory/universal',
    languageOptions: {
        globals: {
            ...globals.browser,
            ...globals.node
        }
    }
};

export const environments = {
    browser: [
        browser
    ],
    node,
    universal: [
        universal
    ]
};
