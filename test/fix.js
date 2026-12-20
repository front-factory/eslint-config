// ============================================================================================= //
//                                              FIX                                              //
// ============================================================================================= //

import { readFile } from 'node:fs/promises';
import { ESLint } from 'eslint';
import frontFactory from '../index.js';

export const extensions = [
    'js',
    'jsx',
    'ts',
    'tsx',
    'vue'
];

const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: frontFactory({
        typescript: true,
        vue: true
    }),
    fix: true
});

export function fixturePath(name, extension) {
    return new URL(`fixtures/${name}.${extension}`, import.meta.url);
}

export async function fixInput(extension) {
    const code = await readFile(fixturePath('input', extension), 'utf8');

    const results = await eslint.lintText(code, {
        filePath: `FixtureInput.${extension}`
    });

    return {
        output: results[0].output ?? code,
        messages: results[0].messages
    };
}
