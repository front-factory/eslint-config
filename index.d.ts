import type { Linter } from 'eslint';

export interface Options {
    /**
     * Globals to define. Browser and Node.js globals when omitted.
     */
    env?: 'browser' | 'node';

    /**
     * Lint TypeScript files. Enabled when the `typescript` package is installed.
     */
    typescript?: boolean;

    /**
     * Lint Vue files. Enabled when the `vue` package is installed.
     */
    vue?: boolean;
}

export default function frontFactory(options?: Options): Linter.Config[];
