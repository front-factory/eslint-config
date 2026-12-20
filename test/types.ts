import type { Linter } from 'eslint';
import frontFactory, { type Options } from '@front-factory/eslint-config';

const options: Options = {
    env: 'browser',
    typescript: true,
    vue: true
};

export const all: Linter.Config[][] = [
    frontFactory(),
    frontFactory({}),
    frontFactory(options),
    frontFactory({
        env: 'node'
    })
];
