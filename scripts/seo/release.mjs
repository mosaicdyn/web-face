import { readFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

const repo = 'mosaicdyn/web-face';
const reviewer = 'Andre-Nimchuk';
const publisher = 179248966; // DenysTool
const isPublisher = (user) =>
  user?.id === publisher && user.login === 'DenysTool';

export function matches(run, pr, base) {
  const [link] = run.pull_requests;
  return (
    run.event === 'pull_request' &&
    run.path === '.github/workflows/validate.yml' &&
    run.conclusion === 'success' &&
    run.head_repository.full_name === repo &&
    run.pull_requests.length === 1 &&
    link.number === pr.number &&
    link.base.ref === 'main' &&
    link.base.sha === base &&
    link.head.sha === run.head_sha &&
    link.head.ref === run.head_branch &&
    pr.base.repo.full_name === repo &&
    pr.base.ref === 'main' &&
    pr.base.sha === base &&
    pr.head.repo?.full_name === repo &&
    pr.head.sha === run.head_sha &&
    pr.head.ref === run.head_branch &&
    /^seo\/\d{8}-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(pr.head.ref) &&
    isPublisher(pr.user) &&
    pr.state === 'open' &&
    pr.draft === false &&
    !pr.requested_reviewers.length &&
    !pr.requested_teams.length &&
    !pr.labels.some(({ name }) =>
      /hold|do.not.merge|no.auto|blocked/i.test(name),
    )
  );
}

export async function release(
  run,
  base,
  decision,
  api,
  wait = (ms) => sleep(ms),
) {
  if (run.pull_requests.length !== 1) return 'No unique PR';
  const path = '/pulls/' + run.pull_requests[0].number;
  const current = () => api(path);
  let pr = await current();
  if (!matches(run, pr, base)) return 'Outdated, held or outside SEO scope';
  const reviews = await api(path + '/reviews?per_page=100');
  if (
    reviews.length >= 100 ||
    reviews.some((r) => r.state === 'CHANGES_REQUESTED')
  )
    return 'Existing review needs follow-up';
  if (decision === 'review' || pr.labels.some((l) => l.name === 'seo-review')) {
    if (
      reviews.some(
        (r) =>
          r.user.login === reviewer &&
          r.state === 'APPROVED' &&
          r.commit_id === pr.head.sha,
      )
    )
      return 'Already reviewed';
    await api(path + '/requested_reviewers', 'POST', { reviewers: [reviewer] });
    return 'Requested review from ' + reviewer;
  }
  if (
    decision !== 'eligible' ||
    !(isPublisher(run.actor) || run.actor?.login === reviewer)
  )
    return 'Not eligible for automatic merge';

  // The independent push build may finish after the pull_request run.
  for (let attempt = 0; attempt < 30; attempt++) {
    if (
      !matches(run, pr, base) ||
      pr.labels.some((l) => l.name === 'seo-review')
    )
      return 'PR changed or held';
    if (
      pr.mergeable === false ||
      !['unstable', 'unknown', 'clean'].includes(pr.mergeable_state)
    )
      return 'Merge blocked';
    if (pr.mergeable && pr.mergeable_state === 'clean') break;
    await wait(15000);
    pr = await current();
  }
  if (!pr.mergeable || pr.mergeable_state !== 'clean')
    return 'Checks not green';
  const build = await api('/actions/runs/' + run.id);
  if (
    build.run_attempt !== run.run_attempt ||
    build.conclusion !== 'success' ||
    build.head_sha !== pr.head.sha ||
    build.path !== run.path
  )
    return 'Validation superseded';
  const jobs = await api('/actions/runs/' + run.id + '/jobs');
  if (
    !jobs.jobs.some((j) => j.name === 'validate' && j.conclusion === 'success')
  )
    return 'Missing validate job';
  const pages = await api('/pages');
  if (
    pages.build_type !== 'legacy' ||
    pages.source.branch !== 'main' ||
    pages.source.path !== '/'
  )
    throw new Error('Publishing configuration changed');

  const latestReviews = await api(path + '/reviews?per_page=100');
  if (
    latestReviews.length >= 100 ||
    latestReviews.some((r) => r.state === 'CHANGES_REQUESTED')
  )
    return 'Review changed';
  pr = await current();
  if ((await api('/git/ref/heads/main')).object.sha !== base)
    return 'New main revision';
  if (
    !matches(run, pr, base) ||
    pr.labels.some((l) => l.name === 'seo-review') ||
    !pr.mergeable ||
    pr.mergeable_state !== 'clean'
  )
    return 'PR changed before merge';
  const result = await api(path + '/merge', 'PUT', {
    sha: run.head_sha,
    merge_method: 'merge',
  });
  if (!result.merged) throw new Error('GitHub declined the merge');

  // Push events from GITHUB_TOKEN do not trigger legacy Pages builds.
  await api('/pages/builds', 'POST');
  for (let attempt = 0; attempt < 24; attempt++) {
    await wait(10000);
    const latest = await api('/pages/builds/latest');
    if (latest.commit !== result.sha) continue;
    if (latest.status === 'built') return 'Published ' + result.sha;
    if (latest.status === 'errored') break;
  }
  throw new Error(
    'Merged ' + result.sha + ' but Pages publication was not confirmed',
  );
}

async function api(path, method = 'GET', body) {
  const response = await fetch('https://api.github.com/repos/' + repo + path, {
    method,
    headers: {
      Authorization: 'Bearer ' + process.env.GH_TOKEN,
      Accept: 'application/vnd.github+json',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok)
    throw new Error(method + ' ' + path + ' failed (' + response.status + ')');
  return response.json();
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const { workflow_run: run } = JSON.parse(
    readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'),
  );
  console.log(
    await release(run, process.env.GITHUB_SHA, process.env.DECISION, api),
  );
}
