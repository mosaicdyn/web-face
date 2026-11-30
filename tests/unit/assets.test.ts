import test from 'node:test';
import assert from 'node:assert/strict';
import {
  mkdtemp,
  mkdir,
  readFile,
  writeFile,
  copyFile,
  rm,
  access,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

test('asset preparation removes retired generated files and validates before replacing output', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'rushb-assets-'));
  try {
    for (const directory of [
      'scripts',
      'src/data',
      'src/assets/fonts/example',
      'public/assets/img',
      'public/licenses/fonts/retired',
    ])
      await mkdir(path.join(root, directory), { recursive: true });
    await copyFile(
      new URL('../../scripts/prepare-assets.mjs', import.meta.url),
      path.join(root, 'scripts/prepare-assets.mjs'),
    );
    await writeFile(path.join(root, 'src/assets/image.webp'), 'current image');
    await writeFile(
      path.join(root, 'src/assets/fonts/example/OFL.txt'),
      'license',
    );
    await writeFile(
      path.join(root, 'public/assets/img/retired.webp'),
      'retired',
    );
    await writeFile(
      path.join(root, 'public/licenses/fonts/retired/OFL.txt'),
      'retired',
    );
    const manifest = path.join(root, 'src/data/assets.json');
    await writeFile(
      manifest,
      JSON.stringify([{ source: 'image.webp', public: 'img/current.webp' }]),
    );
    const run = () =>
      execFileSync(
        process.execPath,
        [path.join(root, 'scripts/prepare-assets.mjs')],
        { stdio: 'pipe' },
      );
    run();
    await assert.rejects(
      access(path.join(root, 'public/assets/img/retired.webp')),
    );
    await assert.rejects(
      access(path.join(root, 'public/licenses/fonts/retired/OFL.txt')),
    );
    assert.equal(
      await readFile(path.join(root, 'public/assets/img/current.webp'), 'utf8'),
      'current image',
    );
    assert.equal(
      await readFile(
        path.join(root, 'public/licenses/fonts/example/OFL.txt'),
        'utf8',
      ),
      'license',
    );
    await writeFile(
      manifest,
      JSON.stringify([{ source: '../escape', public: 'img/current.webp' }]),
    );
    assert.throws(run);
    assert.equal(
      await readFile(path.join(root, 'public/assets/img/current.webp'), 'utf8'),
      'current image',
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
