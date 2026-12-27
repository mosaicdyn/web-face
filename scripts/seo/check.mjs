import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { safeOutput } from './output.mjs';
import { reviewReason } from './policy.mjs';

const git = (...args) =>
  execFileSync('git', args, { encoding: 'utf8', maxBuffer: 2 * 1024 * 1024 });
const commit = (ref) =>
  git('rev-parse', '--verify', '--end-of-options', ref + '^{commit}').trim();

function check(base, head) {
  if (git('merge-base', base, head).trim() !== base)
    return ['refresh', 'Update from main and wait for new CI'];
  // Read objects directly. Never check out, import or run the candidate.
  const entries = git(
    'diff',
    '--no-renames',
    '--raw',
    '-z',
    '--no-abbrev',
    base,
    head,
    '--',
  ).split('\0');
  entries.pop();
  const files = [];
  for (let i = 0; i < entries.length; i += 2) {
    const [from, to, old, id, status] = entries[i].slice(1).split(' ');
    if (
      to !== '100644' ||
      !(
        (status === 'M' && from === to) ||
        (status === 'A' && from === '000000')
      )
    )
      return ['review', 'Deletion, rename or file mode change'];
    const path = entries[i + 1];
    if (
      !/^[a-zA-Z0-9._/-]+$/.test(path) ||
      Number(git('cat-file', '-s', id)) > 1024 * 1024
    )
      return ['review', 'Unexpected file name or size'];
    files.push({
      path,
      before: status === 'A' ? '' : git('cat-file', 'blob', old),
      after: git('cat-file', 'blob', id),
    });
  }
  const manifest = JSON.parse(git('show', head + ':docs/generated-files.json'));
  const reason = reviewReason(files, manifest);
  if (reason) return ['review', reason];
  for (const { path, before, after } of files) {
    if (!path.endsWith('/index.html')) continue;
    const model =
      before ||
      git(
        'show',
        base + ':' + path.replace(/[^/]+\/index\.html$/, 'mirage/index.html'),
      );
    if (!safeOutput(model, after, !before))
      return ['review', 'Changed scripts, anchors or external targets'];
  }
  return ['eligible', 'Routine editorial changes'];
}

const [base, head] = process.argv.slice(2);
if (!base || !head) throw new Error('Expected base and head revisions');
const [decision, reason] = check(commit(base), commit(head));
console.log(decision + ' — ' + reason);
if (process.env.GITHUB_OUTPUT)
  appendFileSync(process.env.GITHUB_OUTPUT, 'decision=' + decision + '\n');
if (process.env.GITHUB_STEP_SUMMARY)
  appendFileSync(
    process.env.GITHUB_STEP_SUMMARY,
    '**' + decision + '** — ' + reason + '\n',
  );
