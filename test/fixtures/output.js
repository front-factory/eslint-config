// ============================================================================================= //
//                                          JAVASCRIPT                                           //
// ============================================================================================= //

import fs from 'node:fs/promises';

import {
    join,
    dirname,
    basename,
    extname
} from 'node:path';

import * as url from 'node:url';
import { EventEmitter } from 'node:events';

/* ---------------------------------------- Constants ---------------------------------------- */

const ROOT = dirname(url.fileURLToPath(import.meta.url));

const EXTENSIONS = [
    '.js',
    '.ts',
    '.vue'
];

const DEFAULTS = {
    retries: 3,
    timeout: 1000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': '*/*'
    },
    tags: [
        'a',
        'b'
    ]
};

let counter = 0;

const pattern = /^[a-z]+\.(js|ts)$/i;
const message = `Root is ${ROOT} and counter is ${counter + 1}`;

/* ---------------------------------------- Functions ---------------------------------------- */

/**
 * Read a file and return its lines.
 *
 * @param {string} file The file path.
 * @returns {Promise<string[]>} The lines.
 */
export async function readLines(file) {
    const content = await fs.readFile(join(ROOT, file), 'utf8');

    return content.split('\n').filter(line => line.trim() !== '').map((line, index) => `${index}: ${line}`);
}

export function merge({ retries = DEFAULTS.retries, timeout, ...rest } = {}) {
    return {
        ...DEFAULTS,
        retries,
        timeout: timeout ?? DEFAULTS.timeout,
        ...rest
    };
}

const double = x => x * 2;
const sum = (a, b) => a + b;

const log = (value) => {
    console.log(value);

    return value;
};

function classify(file) {
    const extension = extname(file);

    switch (extension) {
        case '.js':
        case '.mjs': return 'javascript';
        case '.ts': {
            const name = basename(file, extension);

            return name.endsWith('.d') ? 'declaration' : 'typescript';
        }

        default:
            return 'other';
    }
}

export function* range(start, end) {
    for (let value = start; value < end; value++) {
        yield value;
    }
}

async function retry(task, retries = 3) {
    for (let attempt = 0; attempt < retries; attempt++) {
        try {
            return await task();
        } catch (error) {
            if (attempt === retries - 1) {
                throw new Error('Failed after retries', {
                    cause: error
                });
            }
        } finally {
            counter++;
        }
    }
}

/* ----------------------------------------- Classes ----------------------------------------- */

export class Watcher extends EventEmitter {
    #files = new Map();
    static instances = 0;

    constructor(options) {
        super();

        this.options = merge(options);
        Watcher.instances++;
    }

    get size() {
        return this.#files.size;
    }

    add(file, meta = {}) {
        if (!pattern.test(file) && !EXTENSIONS.includes(extname(file))) {
            return false;
        }

        this.#files.set(file, {
            ...meta,
            added: Date.now()
        });

        this.emit('add', file);

        return true;
    }

    async *entries() {
        for (const [
            file,
            meta
        ] of this.#files) {
            yield {
                file,
                meta
            };
        }
    }

    toJSON() {
        const result = {};

        for (const key in this.options) {
            if (Object.hasOwn(this.options, key)) {
                result[key] = this.options[key];
            }
        }

        return {
            files: [
                ...this.#files.keys()
            ],
            options: result,
            type: classify('index.js')
        };
    }
}

/* ----------------------------------------- Exports ----------------------------------------- */

export const api = {
    readLines,
    merge,
    double,
    sum,
    log,
    retry,
    async load(file) {
        return (await readLines(file)).length > 0 ? readLines(file) : [];
    },
    get counter() {
        return counter;
    },
    [Symbol.toStringTag]: 'Api'
};

export default function main(argv = process.argv.slice(2)) {
    const watcher = new Watcher({
        timeout: 500
    });

    let index = 0;

    while (index < argv.length) {
        watcher.add(argv[index]);
        index++;
    }

    const first = argv[0]?.trim() ?? 'none', last = argv.at(-1) || 'none';

    return Promise.all(argv.map(file => retry(() => readLines(file)))).then(results => results.flat()).catch((error) => {
        console.error(error);

        return [];
    }).finally(() => log({
        first,
        last,
        message,
        size: watcher.size
    }));
}
