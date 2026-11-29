import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_INPUT,
  estimate,
  LEVELS,
  levelOf,
  validateInput,
} from '../../src/lib/elo/index.ts';

test('the static default estimate preserves the existing useful result', () => {
  const value = estimate(DEFAULT_INPUT);
  assert.equal(value.level, 6);
  assert.equal(value.next, 51);
  assert.equal(value.diff, 701);
  assert.equal(value.netwins, 29);
  assert.equal(value.matches, 281);
  assert.equal(value.days, 94);
  assert.equal(value.net, 2.5);
});

test('level boundaries and top level have explicit behavior', () => {
  for (const [level, minimum] of LEVELS) {
    assert.equal(levelOf(minimum), level);
    if (level > 1) assert.equal(levelOf(minimum - 1), level - 1);
  }
  const value = estimate({ ...DEFAULT_INPUT, elo: 6000 });
  assert.equal(value.level, 10);
  assert.equal(value.next, null);
  assert.equal(value.matches, 0);
  assert.equal(value.days, 0);
});

test('an already reached goal does not suggest climbing or divide by expected growth', () => {
  const value = estimate({ ...DEFAULT_INPUT, target: 1201, wr: 1 });
  assert.equal(value.diff, 0);
  assert.equal(value.netwins, 0);
  assert.equal(value.matches, 0);
  assert.equal(value.note, 'You are already there.');
});

test('asymmetric gains derive correct negative, zero and positive growth guidance', () => {
  const negative = estimate({ ...DEFAULT_INPUT, gain: 10, loss: 30, wr: 60 });
  assert.equal(negative.breakEven, 75);
  assert.equal(negative.net, -6);
  assert.equal(negative.matches, null);
  assert.match(negative.note, /above 75%/);
  const balanced = estimate({ ...DEFAULT_INPUT, gain: 10, loss: 30, wr: 75 });
  assert.equal(balanced.net, 0);
  assert.equal(balanced.matches, null);
  assert.match(balanced.note, /cancel out/);
  const positive = estimate({ ...DEFAULT_INPUT, gain: 10, loss: 30, wr: 80 });
  assert.equal(positive.net, 2);
  assert.equal(positive.matches, 351);
  assert.equal(positive.days, 117);
});

test('invalid finite, integer, range and goal values never silently become another input', () => {
  for (const input of [
    { ...DEFAULT_INPUT, elo: Number.NaN },
    { ...DEFAULT_INPUT, elo: Number.POSITIVE_INFINITY },
    { ...DEFAULT_INPUT, elo: 99 },
    { ...DEFAULT_INPUT, elo: 6001 },
    { ...DEFAULT_INPUT, gain: 0 },
    { ...DEFAULT_INPUT, loss: 61 },
    { ...DEFAULT_INPUT, wr: 100 },
    { ...DEFAULT_INPUT, perday: 31 },
    { ...DEFAULT_INPUT, perday: 1.5 },
    { ...DEFAULT_INPUT, target: 2000 },
  ]) {
    assert.ok(Object.keys(validateInput(input)).length);
    assert.throws(() => estimate(input), RangeError);
  }
});

test('edge-valid inputs produce finite results', () => {
  for (const input of [
    { elo: 100, target: 2001, wr: 99, perday: 30, gain: 60, loss: 1 },
    { elo: 100, target: 501, wr: 1, perday: 1, gain: 1, loss: 60 },
    { elo: 6000, target: 501, wr: 1, perday: 1, gain: 1, loss: 60 },
  ]) {
    const value = estimate(input);
    assert.ok(Number.isFinite(value.net));
    assert.ok(Number.isFinite(value.breakEven));
    assert.ok(value.matches === null || Number.isFinite(value.matches));
  }
});
