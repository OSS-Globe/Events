export interface EventDateRange {
  startDate: string | null;
  endDate: string | null;
}

function toLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isEventPast(event: EventDateRange, now: Date = new Date()): boolean {
  if (!event.startDate) return false;

  const lastDay = event.endDate ?? event.startDate;
  return lastDay < toLocalDateKey(now);
}
