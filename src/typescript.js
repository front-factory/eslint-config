import tseslint from 'typescript-eslint';

const vueFiles = [
    '**/*.vue'
];

export const typescript = tseslint.configs.recommended.map(config => ({
    ...config,
    files: config.files ?? [
        '**/*.{ts,tsx,mts,cts}'
    ]
}));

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
        rules: Object.assign({}, ...tseslint.configs.recommended.map(config => config.rules))
    }
];
