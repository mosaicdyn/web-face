import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const directory = new URL('../node_modules/astro/', import.meta.url);
const pkg = JSON.parse(
  readFileSync(new URL('package.json', directory), 'utf8'),
);
const result = spawnSync(
  process.execPath,
  [fileURLToPath(new URL(pkg.bin.astro, directory)), ...process.argv.slice(2)],
  {
    stdio: 'inherit',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  },
);
if (result.error) throw result.error;
process.exit(result.status ?? 1);
