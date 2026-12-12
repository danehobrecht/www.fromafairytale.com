// Dates as the business sees them, whatever the visitor's own time zone.

// todayIso returns today's date in timeZone as YYYY-MM-DD, the format a
// date input's min attribute takes.
export function todayIso(timeZone, now = new Date()) {
  const format = new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
  const parts = Object.fromEntries(format.formatToParts(now).map((part) => [part.type, part.value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}
