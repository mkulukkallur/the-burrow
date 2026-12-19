import { afterAll, describe, expect, test } from 'bun:test';
import { setHouseTimeZone } from '../client/src/wall/home/header.ts';
import { QUOTES, quoteDay, quoteFor, todaysQuote } from '../client/src/wall/home/quotes.ts';

describe("Today's thought on the wall", () => {
  setHouseTimeZone('America/New_York');
  afterAll(() => setHouseTimeZone(null));

  test('the quote day turns over at 4 am house time, not midnight', () => {
    // 20 Dec 2026 in New York is UTC-5: 03:59 local is 08:59Z, 04:00 local is 09:00Z.
    expect(quoteDay(new Date('2026-12-20T04:30:00Z'))).toBe('2026-12-19'); // 23:30 on the 19th
    expect(quoteDay(new Date('2026-12-20T08:59:00Z'))).toBe('2026-12-19'); // 03:59 on the 20th
    expect(quoteDay(new Date('2026-12-20T09:00:00Z'))).toBe('2026-12-20'); // 04:00 on the 20th
    expect(todaysQuote(new Date('2026-12-20T08:59:00Z'))).toEqual(quoteFor('2026-12-19'));
    expect(todaysQuote(new Date('2026-12-20T09:00:00Z'))).toEqual(quoteFor('2026-12-20'));
  });

  test('each day shows the next quote, and none repeats until the list has gone round', () => {
    const start = Date.parse('2027-01-01T12:00:00Z');
    const seen = new Set<string>();
    for (let i = 0; i < QUOTES.length; i++) {
      seen.add(quoteFor(new Date(start + i * 86_400_000).toISOString().slice(0, 10)).text);
    }
    expect(seen.size).toBe(QUOTES.length);
  });

  test('every quote is short enough for the card and names who said it', () => {
    for (const quote of QUOTES) {
      expect(quote.text.length).toBeLessThanOrEqual(130);
      expect(quote.by.trim().length).toBeGreaterThan(0);
    }
  });
});
