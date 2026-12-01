import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const standalone = join(process.cwd(), '.next', 'standalone');
const staticSource = join(process.cwd(), '.next', 'static');
const publicSource = join(process.cwd(), 'public');

if (!existsSync(standalone)) {
  throw new Error('Standalone build output not found. Run `next build` first.');
}

mkdirSync(join(standalone, '.next'), { recursive: true });
if (existsSync(staticSource)) {
  cpSync(staticSource, join(standalone, '.next', 'static'), { recursive: true });
}
if (existsSync(publicSource)) {
  cpSync(publicSource, join(standalone, 'public'), { recursive: true });
}
console.log('Standalone static and public assets copied.');
