import assert from 'node:assert/strict';
import { test } from 'node:test';
import { todayIso } from '../src/lib/local-date.js';

test('uses the business time zone, not UTC', () => {
  // 2026-12-13 05:30 UTC is still the evening of the 12th in California.
  assert.equal(todayIso('America/Los_Angeles', new Date(Date.UTC(2026, 11, 13, 5, 30))), '2026-12-12');
  assert.equal(todayIso('UTC', new Date(Date.UTC(2026, 11, 13, 5, 30))), '2026-12-13');
});

test('stays on the right day across a daylight saving change', () => {
  // 2026-03-08 is the spring change in California; 2026-11-01 the fall one.
  assert.equal(todayIso('America/Los_Angeles', new Date(Date.UTC(2026, 2, 8, 12))), '2026-03-08');
  assert.equal(todayIso('America/Los_Angeles', new Date(Date.UTC(2026, 10, 1, 12))), '2026-11-01');
});

test('pads months and days to two digits', () => {
  assert.equal(todayIso('UTC', new Date(Date.UTC(2027, 0, 5, 12))), '2027-01-05');
});
