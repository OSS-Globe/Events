import assert from 'node:assert/strict';
import test from 'node:test';
// @ts-expect-error Node runs the TypeScript file directly and requires the .ts extension.
import { formatEventDate } from './format-event-date.ts';

test('formats a single date with a missing or matching end', () => {
  assert.equal(formatEventDate('2026-09-15', null), 'Sep 15, 2026');
  assert.equal(formatEventDate('2026-09-15', '2026-09-15'), 'Sep 15, 2026');
});

test('rejects dates that roll over into the next month', () => {
  assert.equal(formatEventDate('2026-02-31', null), 'Invalid Date');
});

test('shares the month and year within a month', () => {
  assert.equal(formatEventDate('2026-09-15', '2026-09-17'), 'Sep 15–17, 2026');
});

test('shows both months across a month boundary', () => {
  assert.equal(formatEventDate('2026-09-30', '2026-10-02'), 'Sep 30 – Oct 2, 2026');
});

test('shows Dates TBA without a start date', () => {
  assert.equal(formatEventDate(null, null), 'Dates TBA');
});

test('keeps New Year’s Day in the stored year west of UTC', () => {
  assert.equal(formatEventDate('2026-01-01', null), 'Jan 1, 2026');
});
