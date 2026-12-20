// ============================================================================================= //
//                                             TESTS                                             //
// ============================================================================================= //

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ESLint } from 'eslint';
import { builtinRules } from 'eslint/use-at-your-own-risk';
import frontFactory from '../index.js';

const variants = [
    {},
    {
        env: 'browser'
    },
    {
        env: 'node'
    },
    {
        typescript: true
    },
    {
        vue: true
    },
    {
        typescript: true,
        vue: true
    }
];

function createESLint(overrideConfig) {
    return new ESLint({
        overrideConfigFile: true,
        overrideConfig
    });
}

async function lint(code, overrideConfig = frontFactory(), filePath = 'fixture.js') {
    const results = await createESLint(overrideConfig).lintText(code, {
        filePath
    });

    return results[0].messages;
}

async function undefinedNames(code, overrideConfig, filePath) {
    const messages = await lint(code, overrideConfig, filePath);

    return messages.filter(message => message.ruleId === 'no-undef').map(message => message.message);
}

function configNames(config) {
    return config.map(block => block.name);
}

test('detects installed packages by default', () => {
    // TypeScript is a devDependency of this repository, Vue is not.
    assert.deepEqual(configNames(frontFactory()), configNames(frontFactory({
        typescript: true,
        vue: false
    })));
});

test('can disable TypeScript and enable Vue explicitly', () => {
    const names = configNames(frontFactory({
        typescript: false,
        vue: true
    }));

    assert.ok(names.includes('front-factory/vue'));
    assert.ok(!names.some(name => name?.startsWith('typescript-eslint')));
    assert.ok(!names.includes('front-factory/vue-typescript'));
});

test('rejects an unknown env', () => {
    assert.throws(() => frontFactory({
        env: 'deno'
    }), /unknown env "deno"/);
});

test('does not use deprecated or unknown rules', async () => {
    const deprecated = [];

    for (const options of variants) {
        const config = frontFactory(options);

        for (const file of [
            'file.js',
            'file.jsx',
            'file.ts',
            'file.tsx',
            'file.vue'
        ]) {
            const calculated = await createESLint(config).calculateConfigForFile(file);

            if (!calculated) {
                continue;
            }

            for (const ruleId of Object.keys(calculated.rules)) {
                const severity = [
                    calculated.rules[ruleId]
                ].flat()[0];

                if ([
                    0,
                    'off'
                ].includes(severity)) {
                    continue;
                }

                const separator = ruleId.lastIndexOf('/');

                const rule = separator === -1
                    ? builtinRules.get(ruleId)
                    : calculated.plugins[ruleId.slice(0, separator)]?.rules[ruleId.slice(separator + 1)];

                assert.ok(rule, `Unknown rule ${ruleId} with ${JSON.stringify(options)} for ${file}`);

                if (rule.meta?.deprecated) {
                    deprecated.push(`${JSON.stringify(options)} ${file}: ${ruleId}`);
                }
            }
        }
    }

    assert.deepEqual([
        ...new Set(deprecated)
    ], []);
});

test('accepts code that follows the style', async () => {
    const code = `import { readFile } from 'node:fs/promises';

const items = [
    1,
    2
];

const options = {
    encoding: 'utf8'
};

export async function load(path) {
    const content = await readFile(path, options);

    if (!content) {
        return items;
    }

    return content.split('\\n').map(line => line.trim());
}

export const handler = async () => {
    await load('file.txt');
};
`;

    assert.deepEqual(await lint(code), []);
});

test('reports code that breaks the style', async () => {
    const code = 'const a=1\nconst f = function(x){return x+a}\nif(a){f( a )}\nconst o = { \'b\' : 1 };\nconst g = (x)=>x;   \nexport { f, o, g };';
    const rules = new Set((await lint(code)).map(message => message.ruleId));

    for (const rule of [
        '@stylistic/arrow-parens',
        '@stylistic/arrow-spacing',
        '@stylistic/brace-style',
        '@stylistic/eol-last',
        '@stylistic/key-spacing',
        '@stylistic/keyword-spacing',
        '@stylistic/list-style',
        '@stylistic/no-trailing-spaces',
        '@stylistic/padding-line-between-statements',
        '@stylistic/quote-props',
        '@stylistic/semi',
        '@stylistic/space-before-blocks',
        '@stylistic/space-before-function-paren',
        '@stylistic/space-in-parens',
        '@stylistic/space-infix-ops'
    ]) {
        assert.ok(rules.has(rule), `Expected ${rule} to be reported`);
    }
});

test('parses CommonJS files as scripts', async () => {
    const code = 'const path = require(\'node:path\');\n\nmodule.exports = path.sep;\n';

    for (const options of variants) {
        assert.deepEqual(await lint(code, frontFactory(options), 'file.cjs'), [], JSON.stringify(options));
    }
});

test('browser env only defines browser globals', async () => {
    const code = 'export const values = [\n    window,\n    process\n];\n';

    assert.deepEqual(await undefinedNames(code, frontFactory({
        env: 'browser'
    })), [
        '\'process\' is not defined.'
    ]);
});

test('node env only defines Node.js globals', async () => {
    const config = frontFactory({
        env: 'node'
    });

    assert.deepEqual(await undefinedNames('export const values = [\n    window,\n    process,\n    require\n];\n', config), [
        '\'window\' is not defined.',
        '\'require\' is not defined.'
    ]);

    assert.deepEqual(await undefinedNames('module.exports = [\n    window,\n    process,\n    require\n];\n', config, 'file.cjs'), [
        '\'window\' is not defined.'
    ]);
});

test('defines browser and Node.js globals without env', async () => {
    const code = 'export const values = [\n    window,\n    process,\n    require\n];\n';

    assert.deepEqual(await undefinedNames(code, frontFactory()), []);
});

test('reports the same quality rules in JavaScript and TypeScript', async () => {
    const code = 'var a = 1;\nlet b = 2;\n\nexport const c = {\n    a: a,\n    b: \'b\' + b,\n    d: a == b\n};\n';

    for (const filePath of [
        'file.js',
        'file.ts'
    ]) {
        const rules = new Set((await lint(code, frontFactory({
            typescript: true
        }), filePath)).map(message => message.ruleId));

        for (const rule of [
            'eqeqeq',
            'no-var',
            'object-shorthand',
            'prefer-const',
            'prefer-template'
        ]) {
            assert.ok(rules.has(rule), `Expected ${rule} to be reported in ${filePath}`);
        }
    }
});

test('allows loose equality only against null', async () => {
    const code = 'export function check(a, b) {\n    return a != null && a == b;\n}\n';
    const messages = await lint(code, frontFactory(), 'file.js');

    assert.deepEqual(messages.map(({ ruleId, column }) => `${ruleId}:${column}`), [
        'eqeqeq:27'
    ]);
});

test('reports Vue rules as errors', () => {
    for (const block of frontFactory({
        vue: true
    })) {
        for (const ruleId of Object.keys(block.rules ?? {})) {
            if (ruleId.startsWith('vue/')) {
                assert.notEqual([
                    block.rules[ruleId]
                ].flat()[0], 'warn', ruleId);
            }
        }
    }
});

test('ignores build and coverage folders', async () => {
    const eslint = createESLint(frontFactory());

    for (const file of [
        'dist/file.js',
        'build/file.js',
        'coverage/file.js',
        'packages/app/dist/file.js'
    ]) {
        assert.ok(await eslint.isPathIgnored(file), file);
    }

    assert.ok(!await eslint.isPathIgnored('src/distance.js'));
});

test('requires spaces inside the curly braces of objects in Vue templates', async () => {
    const cases = {
        ':class="{active: on}"': 2,
        ':class="{ active: on}"': 1,
        ':class="{ active: on }"': 0,
        ':class="{}"': 0,
        ':class="{\n        active: on\n    }"': 0,
        'v-for="{id} in items" :key="id"': 2
    };

    const warn = console.warn;
    const warnings = [];

    console.warn = message => warnings.push(message);

    try {
        for (const attributes of Object.keys(cases)) {
            const code = `<script setup>\nconst on = true;\nconst items = [];\n</script>\n\n<template>\n    <p ${attributes}>\n        Text\n    </p>\n</template>\n`;

            const messages = await lint(code, frontFactory({
                vue: true
            }), 'MyText.vue');

            const reported = messages.filter(message => message.ruleId === 'front-factory/vue-object-curly-spacing');

            assert.equal(reported.length, cases[attributes], attributes);
        }
    } finally {
        console.warn = warn;
    }

    assert.deepEqual(warnings, []);
});
