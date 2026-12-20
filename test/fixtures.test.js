// ============================================================================================= //
//                                           FIXTURES                                            //
// ============================================================================================= //

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

import {
    extensions,
    fixInput,
    fixturePath
} from './fix.js';

for (const extension of extensions) {
    test(`fixes input.${extension} into output.${extension} (run \`npm run test:update\` after an intended change)`, async () => {
        const { output, messages } = await fixInput(extension);
        const expected = await readFile(fixturePath('output', extension), 'utf8');

        assert.deepEqual(messages, []);
        assert.equal(output, expected);
    });
}
