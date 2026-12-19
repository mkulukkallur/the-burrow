/**
 * STRICTLY LOCAL CALENDAR (this household's choice).
 *
 * With `BURROW_CALENDAR_LOCAL_ONLY=1`, The Calendar never talks to Google:
 * every `BURROW_CAL_*` credential reads as unset, the mirror stays dormant, and
 * the one Google transport refuses before any request leaves the machine.
 * Events live only in the local SQLite database (standalone mode).
 */
export function calendarLocalOnly(): boolean {
  return process.env.BURROW_CALENDAR_LOCAL_ONLY?.trim() === '1';
}
