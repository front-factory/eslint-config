// ============================================================================================= //
//                                            ESLINT                                             //
// ============================================================================================= //

import {
    defineConfig,
    globalIgnores
} from 'eslint/config';

import frontFactory from './index.js';

export default defineConfig([
    globalIgnores([
        'test/fixtures/input.*'
    ]),
    {
        extends: [
            frontFactory({
                env: 'node',
                typescript: true,
                vue: true
            })
        ]
    },
    {
        files: [
            'test/fixtures/*.vue'
        ],
        rules: {
            'vue/multi-word-component-names': 'off'
        }
    }
]);
