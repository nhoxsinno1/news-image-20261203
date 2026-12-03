// News-image entry for make.fun's "Sum up 3 December's world news in one image".
// The image is entry.png beside this file; the program copies it to the
// output directory. Node 22, standard library only, no network, deterministic:
// every run writes the same bytes.
//
// Run it:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'entry.png'));
