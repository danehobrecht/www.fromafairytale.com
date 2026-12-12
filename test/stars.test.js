import assert from 'node:assert/strict';
import { test } from 'node:test';
import { stars } from '../src/lib/stars.js';

test('the same seed draws the same sky', () => {
  assert.deepEqual(stars(12, 7), stars(12, 7));
});

test('a different seed draws a different sky', () => {
  assert.notDeepEqual(stars(12, 7), stars(12, 8));
});

test('every star sits inside the frame, in one of three layers', () => {
  for (const star of stars(200, 1)) {
    assert.ok(star.left >= 0 && star.left <= 100);
    assert.ok(star.top >= 0 && star.top <= 100);
    assert.ok(star.width >= 9 && star.width <= 22);
    assert.ok([0, 1, 2].includes(star.layer));
  }
});
