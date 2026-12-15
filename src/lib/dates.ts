const weekday = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

const longDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

export function utcDate(iso: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) {
    throw new Error(`Expected an ISO date (YYYY-MM-DD), received ${iso}`);
  }
  return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
}

export function formatDate(iso: string): string {
  return longDate.format(utcDate(iso));
}

export function formatWeekday(iso: string): string {
  return weekday.format(utcDate(iso));
}

export function addUtcDays(iso: string, days: number): string {
  const date = utcDate(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function formatSpan(start: string, end: string): string {
  if (start.slice(0, 7) === end.slice(0, 7)) {
    return `${utcDate(start).getUTCDate()}–${formatDate(end)}`;
  }
  return `${formatDate(start)} – ${formatDate(end)}`;
}

/** RFC 822 date at 00:00 UTC, for RSS. Built from the story date, not the clock. */
export function rfc822(iso: string): string {
  const date = utcDate(iso);
  const day = weekdays[date.getUTCDay()];
  const month = months[date.getUTCMonth()];
  const dateNumber = String(date.getUTCDate()).padStart(2, "0");
  return `${day}, ${dateNumber} ${month} ${date.getUTCFullYear()} 00:00:00 GMT`;
}
