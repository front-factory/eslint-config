import pluginVue from 'eslint-plugin-vue';

const files = [
    '**/*.vue'
];

export const vue = [
    ...pluginVue.configs['flat/recommended'].map(config => ({
        ...config,
        files: config.files ?? files
    })),
    {
        name: 'front-factory/vue',
        files,
        rules: {
            'vue/html-indent': [
                'warn',
                4
            ]
        }
    }
];
