// ============================================================================================= //
//                                        UPDATE FIXTURES                                        //
// ============================================================================================= //

import { writeFile } from 'node:fs/promises';

import {
    extensions,
    fixInput,
    fixturePath
} from './fix.js';

for (const extension of extensions) {
    const { output } = await fixInput(extension);

    await writeFile(fixturePath('output', extension), output);
}
