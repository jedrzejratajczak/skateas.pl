import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { headersFile } from '../src/lib/security-headers.ts';

const OUT = join(import.meta.dirname, '../out');

const pages = readdirSync(OUT, { recursive: true, encoding: 'utf8' })
  .filter(file => file.endsWith('.html'))
  .sort()
  .map(file => ({ file, html: readFileSync(join(OUT, file), 'utf8') }));

writeFileSync(join(OUT, '_headers'), headersFile(pages));
console.log(`Wrote a hashed Content-Security-Policy for ${pages.length} pages`);
