import pluginVue from 'eslint-plugin-vue';
import vueObjectCurlySpacing from './rules/vue-object-curly-spacing.js';

const files = [
    '**/*.vue'
];

function toError(rules) {
    const result = {};

    for (const name of Object.keys(rules)) {
        const value = rules[name];
        const severity = Array.isArray(value) ? value[0] : value;
        const options = Array.isArray(value) ? value.slice(1) : [];

        result[name] = value;

        if (severity === 'warn') {
            result[name] = [
                'error',
                ...options
            ];
        }
    }

    return result;
}

export const vue = [
    ...pluginVue.configs['flat/recommended'].map(config => ({
        ...config,
        files: config.files ?? files,
        ...config.rules && {
            rules: toError(config.rules)
        }
    })),
    {
        name: 'front-factory/vue',
        files,
        plugins: {
            'front-factory': {
                meta: {
                    name: '@front-factory/eslint-config'
                },
                rules: {
                    'vue-object-curly-spacing': vueObjectCurlySpacing
                }
            }
        },
        rules: {
            'front-factory/vue-object-curly-spacing': [
                'error'
            ],
            'vue/arrow-spacing': [
                'error'
            ],
            'vue/brace-style': [
                'error'
            ],
            'vue/comma-spacing': [
                'error'
            ],
            'vue/dot-location': [
                'error'
            ],
            'vue/eqeqeq': [
                'error',
                'always',
                {
                    null: 'ignore'
                }
            ],
            'vue/html-indent': [
                'error',
                4
            ],
            'vue/key-spacing': [
                'error'
            ],
            'vue/keyword-spacing': [
                'error'
            ],
            'vue/object-shorthand': [
                'error'
            ],
            'vue/prefer-template': [
                'error'
            ],
            'vue/quote-props': [
                'error',
                'consistent-as-needed'
            ],
            'vue/space-in-parens': [
                'error'
            ],
            'vue/space-infix-ops': [
                'error'
            ],
            'vue/space-unary-ops': [
                'error'
            ],
            'vue/template-curly-spacing': [
                'error'
            ]
        }
    }
];
