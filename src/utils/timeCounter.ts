export interface ElapsedBreakdown {
  isFuture: boolean;
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  totalMinutes: number;
  totalHours: number;
  totalDays: number;
  secondOfMinute: number;
  nextMilestoneNumber: number;
  nextMilestoneDate: Date;
  msUntilMilestone: number;
  milestoneProgressPct: number;
  isAnniversaryWindow: boolean;
}

export function parseLocalDateTime(isoLike: string): Date {
  // Expected format: YYYY-MM-DDTHH:mm or YYYY-MM-DDTHH:mm:ss
  const match = isoLike.match(
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?/
  );
  if (!match) {
    return new Date(2025, 10, 29, 18, 0, 0, 0);
  }
  const [, y, m, d, hh, mm, ss] = match;
  return new Date(
    Number(y),
    Number(m) - 1,
    Number(d),
    Number(hh),
    Number(mm),
    Number(ss ?? '0'),
    0
  );
}

function daysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export function computeElapsedSinceMet(
  originDate: Date,
  now: Date
): ElapsedBreakdown {
  const diffMs = now.getTime() - originDate.getTime();
  const isFuture = diffMs < 0;
  const absMs = Math.abs(diffMs);

  const totalSeconds = Math.floor(absMs / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);

  const start = isFuture ? now : originDate;
  const end = isFuture ? originDate : now;

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();
  let hours = end.getHours() - start.getHours();
  let minutes = end.getMinutes() - start.getMinutes();
  let seconds = end.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    const prevMonthIndex = end.getMonth() === 0 ? 11 : end.getMonth() - 1;
    const prevMonthYear =
      end.getMonth() === 0 ? end.getFullYear() - 1 : end.getFullYear();
    days += daysInMonth(prevMonthYear, prevMonthIndex);
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  // Next anniversary milestone (same month, day, hour, minute, second)
  let nextMilestoneNumber = 1;
  let nextMilestoneDate = new Date(
    originDate.getFullYear() + 1,
    originDate.getMonth(),
    originDate.getDate(),
    originDate.getHours(),
    originDate.getMinutes(),
    originDate.getSeconds(),
    0
  );

  if (!isFuture) {
    while (nextMilestoneDate.getTime() <= now.getTime()) {
      nextMilestoneNumber += 1;
      nextMilestoneDate = new Date(
        originDate.getFullYear() + nextMilestoneNumber,
        originDate.getMonth(),
        originDate.getDate(),
        originDate.getHours(),
        originDate.getMinutes(),
        originDate.getSeconds(),
        0
      );
    }
  }

  const prevMilestoneDate = new Date(
    originDate.getFullYear() + (nextMilestoneNumber - 1),
    originDate.getMonth(),
    originDate.getDate(),
    originDate.getHours(),
    originDate.getMinutes(),
    originDate.getSeconds(),
    0
  );

  const cycleSpan = Math.max(
    1,
    nextMilestoneDate.getTime() - prevMilestoneDate.getTime()
  );
  const msIntoCycle = Math.max(0, now.getTime() - prevMilestoneDate.getTime());
  const milestoneProgressPct = Math.min(
    100,
    Math.max(0, (msIntoCycle / cycleSpan) * 100)
  );
  const msUntilMilestone = Math.max(
    0,
    nextMilestoneDate.getTime() - now.getTime()
  );

  const isAnniversaryWindow =
    now.getMonth() === originDate.getMonth() &&
    (now.getDate() === originDate.getDate() ||
      msUntilMilestone <= 24 * 60 * 60 * 1000);

  return {
    isFuture,
    years,
    months,
    days,
    hours,
    minutes,
    seconds,
    totalSeconds,
    totalMinutes,
    totalHours,
    totalDays,
    secondOfMinute: now.getSeconds(),
    nextMilestoneNumber,
    nextMilestoneDate,
    msUntilMilestone,
    milestoneProgressPct,
    isAnniversaryWindow,
  };
}

export function formatTime24To12(time24: string): string {
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function formatCountdownParts(ms: number): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {days, hours, minutes, seconds};
}
