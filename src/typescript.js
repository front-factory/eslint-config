import tseslint from 'typescript-eslint';

const files = [
    '**/*.{ts,tsx,mts,cts}'
];

const vueFiles = [
    '**/*.vue'
];

const rules = {
    '@typescript-eslint/consistent-type-imports': [
        'error'
    ]
};

export const typescript = [
    ...tseslint.configs.recommended.map(config => ({
        ...config,
        files: config.files ?? files
    })),
    {
        name: 'front-factory/typescript',
        files,
        rules
    }
];

export const vueTypescript = [
    {
        name: 'front-factory/vue-typescript',
        files: vueFiles,
        plugins: {
            '@typescript-eslint': tseslint.plugin
        },
        languageOptions: {
            parserOptions: {
                parser: tseslint.parser,
                extraFileExtensions: [
                    '.vue'
                ]
            }
        },
        rules: Object.assign({}, ...tseslint.configs.recommended.map(config => config.rules), rules)
    }
];
