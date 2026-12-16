// Publish dates for Insights.
// A date written as YYYY-MM-DD goes live at 00:00 that morning in Asia/Kuala_Lumpur.
// Malaysia has no daylight saving, so the offset is always +08:00.

export const PUBLISH_TIMEZONE = 'Asia/Kuala_Lumpur';
const KL_OFFSET = '+08:00';

export function isPublished(pubDate: Date, now = new Date()): boolean {
  return now.getTime() >= pubDate.getTime();
}

/** Calendar day of a publish instant, as YYYY-MM-DD in Kuala Lumpur. */
export function publishDay(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: PUBLISH_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

/** ISO 8601 with an explicit +08:00 offset, for JSON-LD and meta tags. */
export function toKlIso(date: Date): string {
  const shifted = new Date(date.getTime() + 8 * 60 * 60 * 1000);
  return `${shifted.toISOString().replace(/\.\d{3}Z$/, '')}${KL_OFFSET}`;
}

export function formatPublishDate(date: Date, locale: 'en' | 'zh'): string {
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-MY', {
    timeZone: PUBLISH_TIMEZONE,
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

/**
 * Normalise frontmatter into the instant the article becomes public.
 * Bare dates (YAML timestamps and "YYYY-MM-DD") are the Kuala Lumpur calendar
 * day, not UTC midnight. A value that already carries a time is kept as that instant.
 */
export function parsePublishDate(value: unknown): Date {
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) throw new Error('Invalid date');
    return normaliseDate(value);
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
    if (dateOnly) {
      return klMidnight(Number(dateOnly[1]), Number(dateOnly[2]), Number(dateOnly[3]));
    }
    const parsed = new Date(trimmed);
    if (Number.isNaN(parsed.getTime())) throw new Error(`Invalid date: ${trimmed}`);
    return normaliseDate(parsed);
  }
  throw new Error('Invalid date');
}

function normaliseDate(value: Date): Date {
  const ymd = calendarDayIfMidnight(value);
  if (!ymd) return value;
  return klMidnight(ymd.year, ymd.month, ymd.day);
}

/** YAML date-only values arrive as midnight, either UTC or in the machine's zone. */
function calendarDayIfMidnight(value: Date): { year: number; month: number; day: number } | null {
  const utcMidnight =
    value.getUTCHours() === 0 &&
    value.getUTCMinutes() === 0 &&
    value.getUTCSeconds() === 0 &&
    value.getUTCMilliseconds() === 0;
  if (utcMidnight) {
    return { year: value.getUTCFullYear(), month: value.getUTCMonth() + 1, day: value.getUTCDate() };
  }
  const localMidnight =
    value.getHours() === 0 &&
    value.getMinutes() === 0 &&
    value.getSeconds() === 0 &&
    value.getMilliseconds() === 0;
  if (localMidnight) {
    return { year: value.getFullYear(), month: value.getMonth() + 1, day: value.getDate() };
  }
  return null;
}

function klMidnight(year: number, month: number, day: number): Date {
  const iso = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T00:00:00${KL_OFFSET}`;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime()) || publishDay(date) !== iso.slice(0, 10)) {
    throw new Error(`Invalid date: ${iso.slice(0, 10)}`);
  }
  return date;
}
