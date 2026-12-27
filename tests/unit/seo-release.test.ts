import test from 'node:test';
import assert from 'node:assert/strict';
import { release } from '../../scripts/seo/release.mjs';

const author = { login: 'DenysTool', id: 179248966 };
const repo = { full_name: 'mosaicdyn/web-face' };
const base = { repo, ref: 'main', sha: 'main-version' };
const head = { repo, ref: 'seo/20261224-map-list', sha: 'article-version' };
const pr = {
  user: author,
  base,
  head,
  number: 42,
  state: 'open',
  draft: false,
  requested_reviewers: [],
  requested_teams: [],
  labels: [],
  mergeable: true,
  mergeable_state: 'clean',
};
const run = {
  id: 10,
  actor: author,
  event: 'pull_request',
  path: '.github/workflows/validate.yml',
  run_attempt: 1,
  conclusion: 'success',
  head_sha: head.sha,
  head_branch: head.ref,
  head_repository: repo,
  pull_requests: [pr],
};
const pages = { build_type: 'legacy', source: { branch: 'main', path: '/' } };
function fixture(overrides: Record<string, unknown> = {}) {
  const calls: unknown[] = [];
  const responses: Record<string, unknown> = {
    '/pulls/42': pr,
    '/pulls/42/reviews?per_page=100': [],
    '/actions/runs/10': run,
    '/actions/runs/10/jobs': {
      jobs: [{ name: 'validate', conclusion: 'success' }],
    },
    '/git/ref/heads/main': { object: { sha: base.sha } },
    '/pages': pages,
    '/pulls/42/merge': { merged: true, sha: 'merged' },
    '/pages/builds/latest': { status: 'built', commit: 'merged' },
    ...overrides,
  };
  const api = async (path: string, method = 'GET', body?: unknown) => {
    if (method !== 'GET') calls.push([path, method, body]);
    const response = responses[path];
    return typeof response === 'function' ? response() : response;
  };
  const invoke = (decision = 'eligible', event: unknown = run) =>
    release(event, base.sha, decision, api, async () => {});
  return { invoke, calls };
}

test('only a successful PR validation for the current same-repo publisher can merge', async () => {
  for (const changes of [
    { event: 'push' },
    { conclusion: 'failure' },
    { path: 'other.yml' },
    { head_sha: 'old' },
    { actor: { id: 4 } },
    { head_repository: { full_name: 'fork' } },
    { pull_requests: [] },
  ]) {
    const { invoke, calls } = fixture();
    await invoke('eligible', { ...run, ...changes });
    assert.deepEqual(calls, []);
  }
  for (const changes of [
    { user: { ...author, id: 999 } },
    { head: { ...head, repo: { full_name: 'fork' } } },
    { base: { ...base, sha: 'moved' } },
    { head: { ...head, sha: 'moved' } },
    { draft: true },
    { state: 'closed' },
    { mergeable: false },
    { mergeable_state: 'blocked' },
    { mergeable_state: 'unstable' },
    { labels: [{ name: 'hold' }] },
    { requested_reviewers: [author] },
  ]) {
    const { invoke, calls } = fixture({ '/pulls/42': { ...pr, ...changes } });
    await invoke();
    assert.deepEqual(calls, []);
  }
});

test('no merge after superseded checks, requested changes or a last-second push', async () => {
  let reads = 0;
  for (const overrides of [
    { '/git/ref/heads/main': { object: { sha: 'moved' } } },
    { '/pulls/42/reviews?per_page=100': [{ state: 'CHANGES_REQUESTED' }] },
    {
      '/actions/runs/10/jobs': {
        jobs: [{ name: 'validate', conclusion: 'skipped' }],
      },
    },
    { '/actions/runs/10': { ...run, run_attempt: 2 } },
    {
      '/pulls/42': () =>
        ++reads === 1 ? pr : { ...pr, head: { ...head, sha: 'moved' } },
    },
  ]) {
    const { invoke, calls } = fixture(overrides);
    await invoke();
    assert.deepEqual(calls, []);
  }
});

test('sensitive changes request review without merging, retrying a held PR is silent', async () => {
  const { invoke, calls } = fixture();
  await invoke('review');
  assert.deepEqual(calls, [
    ['/pulls/42/requested_reviewers', 'POST', { reviewers: ['Andre-Nimchuk'] }],
  ]);
  const held = fixture({
    '/pulls/42': { ...pr, requested_reviewers: [author] },
  });
  await held.invoke('review');
  assert.deepEqual(held.calls, []);
});

test('routine publication waits for green checks, pins the merge and verifies the exact Pages revision', async () => {
  let reads = 0;
  const { invoke, calls } = fixture({
    '/pulls/42': () =>
      ++reads === 1 ? { ...pr, mergeable_state: 'unstable' } : pr,
  });
  assert.equal(await invoke(), 'Published merged');
  assert.deepEqual(calls, [
    ['/pulls/42/merge', 'PUT', { sha: head.sha, merge_method: 'merge' }],
    ['/pages/builds', 'POST', undefined],
  ]);
  await assert.rejects(
    fixture({
      '/pages/builds/latest': { status: 'built', commit: 'old' },
    }).invoke(),
    /publication was not confirmed/,
  );
  const refused = fixture({ '/pulls/42/merge': { merged: false } });
  await assert.rejects(refused.invoke(), /declined/);
  assert.equal(refused.calls.length, 1);
});
