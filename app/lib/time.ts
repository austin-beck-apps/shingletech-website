/**
 * Business-timezone helpers. Times are stored as UTC timestamps and always
 * entered/displayed in Central time, regardless of the viewer's device zone.
 */
export const BUSINESS_TZ = "America/Chicago";

export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

const partsFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: BUSINESS_TZ,
  hourCycle: "h23",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

function zoneOffsetMs(utcMs: number): number {
  const p = Object.fromEntries(
    partsFormatter.formatToParts(new Date(utcMs)).map((x) => [x.type, x.value])
  );
  const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return asUtc - utcMs;
}

/** Central wall-clock date ("2026-12-01") + time ("09:30") → UTC instant. */
export function zonedToUtc(date: string, time: string): Date {
  const [y, m, d] = date.split("-").map(Number);
  const [h, min] = time.split(":").map(Number);
  const guess = Date.UTC(y, m - 1, d, h, min);
  const offset = zoneOffsetMs(guess);
  let utc = guess - offset;
  // Re-check once: the offset can differ on the far side of a DST change.
  const offset2 = zoneOffsetMs(utc);
  if (offset2 !== offset) utc = guess - offset2;
  return new Date(utc);
}

const dateKeyFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: BUSINESS_TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** The Central-time calendar date of an instant, as "YYYY-MM-DD". */
export function dateKey(d: Date): string {
  return dateKeyFormatter.format(d);
}

export function todayKey(): string {
  return dateKey(new Date());
}

/** Calendar arithmetic on "YYYY-MM-DD" keys (noon UTC sidesteps DST edges). */
export function addDays(key: string, days: number): string {
  const [y, m, d] = key.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d, 12) + days * 86_400_000);
  return t.toISOString().slice(0, 10);
}

/** 0 = Sunday … 6 = Saturday. */
export function weekdayOf(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay();
}

export function formatTime(d: Date | string): string {
  return new Date(d).toLocaleTimeString("en-US", {
    timeZone: BUSINESS_TZ,
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatDateLong(d: Date | string): string {
  return new Date(d).toLocaleDateString("en-US", {
    timeZone: BUSINESS_TZ,
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function formatDateShort(d: Date | string): string {
  return new Date(d).toLocaleDateString("en-US", {
    timeZone: BUSINESS_TZ,
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/** Format a "YYYY-MM-DD" key without timezone drift. */
export function formatDateKey(key: string, style: "long" | "short" = "long"): string {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString("en-US", {
    timeZone: "UTC",
    weekday: style,
    month: style,
    day: "numeric",
  });
}
