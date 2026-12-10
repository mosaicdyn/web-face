import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

/** Build-only provenance: source changes require a paired translation review. */
export function assertSourceDigest(
  source: string,
  expected: string,
  location: string,
): void {
  const actual = createHash('sha256').update(source).digest('hex');
  if (actual !== expected)
    throw new Error(
      `${location}: English source changed; review its translations before updating provenance (${actual})`,
    );
}

export function assertReviewedSources(
  sources: Record<string, string>,
  projectRoot: URL,
): void {
  for (const [path, expected] of Object.entries(sources)) {
    assertSourceDigest(
      readFileSync(new URL(path, projectRoot), 'utf8'),
      expected,
      path,
    );
  }
}
