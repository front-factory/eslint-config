# @front-factory/eslint-config

[![npm](https://flat.badgen.net/npm/v/@front-factory/eslint-config)](https://www.npmjs.com/package/@front-factory/eslint-config)
[![Downloads](https://flat.badgen.net/npm/dt/@front-factory/eslint-config)](https://www.npmjs.com/package/@front-factory/eslint-config)
[![CI](https://github.com/front-factory/eslint-config/actions/workflows/publish.yml/badge.svg)](https://github.com/front-factory/eslint-config/actions/workflows/publish.yml)
[![License](https://flat.badgen.net/npm/license/@front-factory/eslint-config)](LICENSE.md)

> One ESLint config for JavaScript, TypeScript and Vue: recommended rules and a consistent code style, auto-fixable.

- **Zero config**: one function, TypeScript and Vue are detected automatically.
- **Lint and format**: [`@eslint/js`](https://www.npmjs.com/package/@eslint/js) recommended rules, best practices (`eqeqeq`, `prefer-const`, `import type`…) and a complete code style powered by [ESLint Stylistic](https://eslint.style). No Prettier needed.
- **JavaScript, JSX, TypeScript and Vue 3** in a single config.
- **Flat config** for ESLint 10, typed options.

## Quick Start

```sh
npm install -D eslint @front-factory/eslint-config
```

Create `eslint.config.js`:

```js
import { defineConfig } from 'eslint/config';
import frontFactory from '@front-factory/eslint-config';

export default defineConfig([
    {
        extends: [
            frontFactory()
        ]
    }
]);
```

Add the scripts to `package.json`:

```json
{
    "scripts": {
        "lint": "eslint .",
        "lint:fix": "eslint --fix ."
    }
}
```

## What's Included

| Files                                      | Rules                                                                                                        | Enabled                                                   |
|--------------------------------------------|--------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------|
| `.js` `.mjs` `.cjs` `.jsx`                 | [`@eslint/js`](https://www.npmjs.com/package/@eslint/js) recommended, best practices, code style             | Always                                                    |
| `.ts` `.tsx` `.mts` `.cts`                 | [`typescript-eslint`](https://typescript-eslint.io) recommended                                              | When `typescript` and `typescript-eslint` are installed   |
| `.vue`                                     | [`eslint-plugin-vue`](https://eslint.vuejs.org) recommended for Vue 3, `<script lang="ts">` with TypeScript  | When `vue` is installed                                   |

### TypeScript

Install TypeScript and `typescript-eslint`, nothing else to configure:

```sh
npm install -D typescript typescript-eslint
```

> [!NOTE]
> `typescript-eslint` supports TypeScript `>=4.8.4 <6.1.0`.

`dist`, `build` and `coverage` folders are ignored.

## Options

Every option is optional:

```js
frontFactory({
    env: 'browser',
    typescript: true,
    vue: true
});
```

| Option       | Type                    | Default                                                          | Description                                  |
|--------------|-------------------------|------------------------------------------------------------------|----------------------------------------------|
| `env`        | `'browser'` \| `'node'` | Browser and Node.js globals                                      | Globals allowed in the code.                 |
| `typescript` | `boolean`               | `true` when `typescript` and `typescript-eslint` are installed   | Lint TypeScript files.                       |
| `vue`        | `boolean`               | `true` when `vue` is installed                                   | Lint Vue files.                              |

With `env: 'node'`, CommonJS globals (`require`, `module`…) are only allowed in `.cjs` files.

## Recipes

### Browser App

```js
export default defineConfig([
    {
        extends: [
            frontFactory({
                env: 'browser'
            })
        ]
    }
]);
```

### Node.js App

```js
export default defineConfig([
    {
        extends: [
            frontFactory({
                env: 'node'
            })
        ]
    }
]);
```

### Override Rules

Anything after `extends` overrides the shared config:

```js
export default defineConfig([
    {
        extends: [
            frontFactory()
        ],
        rules: {
            '@stylistic/indent': [
                'error',
                2
            ]
        }
    }
]);
```

### Ignore Files

```js
import {
    defineConfig,
    globalIgnores
} from 'eslint/config';
import frontFactory from '@front-factory/eslint-config';

export default defineConfig([
    globalIgnores([
        'dist',
        'coverage'
    ]),
    {
        extends: [
            frontFactory()
        ]
    }
]);
```

## Code Style

Every style rule is auto-fixable with `eslint --fix`:

```js
// Before
import {readFile} from 'node:fs/promises'
import {join, dirname, basename} from "node:path"
const options = { 'encoding' : 'utf8', flag:'r' }
export function load(file){
const path=join(dirname(file),basename(file))
if(!path){return null}
return readFile(path,options).then((content)=>content.split('\n'))
}
```

```js
// After
import { readFile } from 'node:fs/promises';

import {
    join,
    dirname,
    basename
} from 'node:path';

const options = {
    encoding: 'utf8',
    flag: 'r'
};

export function load(file) {
    const path = join(dirname(file), basename(file));

    if (!path) {
        return null;
    }

    return readFile(path, options).then(content => content.split('\n'));
}
```

- 4 spaces, single quotes (double quotes in JSX and Vue attributes), semicolons, no trailing commas.
- One item per line in arrays, objects, and imports or exports of 3 names or more.
- Curly braces around every block, opening brace on the same line.
- Blank lines around blocks, multiline statements and `return`.
- Arrow function parentheses only when needed.

See [`test/fixtures`](test/fixtures) for complete JavaScript, TypeScript, JSX and Vue examples: each `input` file and its `output` after `eslint --fix`.

## Editor

With the [ESLint extension for VS Code](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint), fix on save in `.vscode/settings.json`:

```json
{
    "editor.codeActionsOnSave": {
        "source.fixAll.eslint": "explicit"
    }
}
```

## Migrating From v3

The package now exports a function:

```diff
  import frontFactory from '@front-factory/eslint-config';

  export default defineConfig([
-     ...frontFactory
+     {
+         extends: [
+             frontFactory()
+         ]
+     }
  ]);
```

- New style rules report errors on code that passed before: run `eslint --fix .` once.
- To lint TypeScript, install `typescript` and `typescript-eslint`.

## Requirements

- Node.js `>=22.13.0`
- ESLint `>=10.0.0`

## Contributing

```sh
npm install
npm run lint:check
npm test
npm run test:types
```

To change the code style, edit the rules in [`src`](src), then run `npm run test:update` and review the changes to the `output` files in [`test/fixtures`](test/fixtures).

Commits follow [Conventional Commits](https://www.conventionalcommits.org): releases and the [changelog](CHANGELOG.md) are generated by semantic-release.

## License

[MIT](LICENSE.md)
