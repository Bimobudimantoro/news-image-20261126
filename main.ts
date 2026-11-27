// entry.png is the finished 1024x1024 page for Thursday 26 November 2026.
// One run copies those exact bytes, so two runs write the same file.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const page = readFileSync(new URL('./entry.png', import.meta.url));

if (page.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
  throw new Error('entry.png is not a PNG');
}
if (page.length > 1048576) {
  throw new Error('entry.png is over the 1 MiB gate');
}

writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'), page);
