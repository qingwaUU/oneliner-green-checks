import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `Every check passed. Not one of them checked whether the app works, and in my defense, nobody asked them to.`;

// The agent's excuse, in its own voice.


const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY.trim(), 'utf8');
