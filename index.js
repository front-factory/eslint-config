import {
    environments,
    ignores,
    javascript
} from './src/javascript.js';

import { vue } from './src/vue.js';

function isInstalled(name) {
    try {
        import.meta.resolve(name);

        return true;
    } catch {
        return false;
    }
}

const typescriptModule = isInstalled('typescript') && isInstalled('typescript-eslint') ? await import('./src/typescript.js') : undefined;

export default function frontFactory({ env, typescript = Boolean(typescriptModule), vue: withVue = isInstalled('vue') } = {}) {
    if (env !== undefined && ![
        'browser',
        'node'
    ].includes(env)) {
        throw new Error(`@front-factory/eslint-config: unknown env "${env}", expected "browser" or "node".`);
    }

    if (typescript && !typescriptModule) {
        throw new Error('@front-factory/eslint-config: the typescript option requires the "typescript" and "typescript-eslint" packages to be installed.');
    }

    return [
        ...ignores,
        ...javascript,
        ...environments[env ?? 'universal'],
        ...typescript ? typescriptModule.typescript : [],
        ...withVue ? vue : [],
        ...withVue && typescript ? typescriptModule.vueTypescript : []
    ];
}
