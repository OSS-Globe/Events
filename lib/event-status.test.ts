import assert from 'node:assert/strict';
import test from 'node:test';
// @ts-expect-error Node runs the TypeScript file directly and requires the .ts extension.
import { isEventPast } from './event-status.ts';

const event = (startDate: string | null, endDate: string | null) => ({ startDate, endDate });

test('keeps an event visible throughout its end date', () => {
  const now = new Date(2026, 8, 17, 23, 59, 59);

  assert.equal(isEventPast(event('2026-09-15', '2026-09-17'), now), false);
});

test('hides an event once its end date has passed', () => {
  const now = new Date(2026, 8, 18, 0, 0, 1);

  assert.equal(isEventPast(event('2026-09-15', '2026-09-17'), now), true);
});

test('starts from the event start date at the beginning of its start date', () => {
  const now = new Date(2026, 8, 15, 12, 0, 0);

  assert.equal(isEventPast(event('2026-09-15', '2026-09-17'), now), false);
});

test('uses the start date as the last day when endDate is missing', () => {
  const now = new Date(2026, 8, 15, 12, 0, 0);

  assert.equal(isEventPast(event('2026-09-15', null), now), false);
  assert.equal(isEventPast(event('2026-09-14', null), now), true);
});

test('keeps events with no start date visible', () => {
  assert.equal(isEventPast(event(null, null), new Date(2026, 8, 15, 12, 0, 0)), false);
});
