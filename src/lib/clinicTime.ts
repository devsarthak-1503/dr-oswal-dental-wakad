export type ClinicStatusTone = "open" | "closing-soon" | "closed";

export interface ClinicLiveStatus {
  tone: ClinicStatusTone;
  isOpen: boolean;
  label: string;
  compactLabel: string;
  isTodayClosedForBooking: boolean;
}

export interface BookableDay {
  isoDate: string;
  weekdayShort: string;
  weekdayFull: string;
  dayNumber: string;
  monthShort: string;
  fullLabel: string;
  isToday: boolean;
  isTomorrow: boolean;
}

export type TimeSlotId = "morning" | "evening";

export interface TimeSlotWindow {
  id: TimeSlotId;
  label: string;
  shortLabel: string;
  period: string;
  cutoffHourIST: number;
}

export const CLINIC_TIME_SLOTS: TimeSlotWindow[] = [
  {
    id: "morning",
    label: "Morning Session (11:00 AM – 2:00 PM)",
    shortLabel: "11 AM – 2 PM",
    period: "Morning",
    cutoffHourIST: 13,
  },
  {
    id: "evening",
    label: "Evening Session (5:00 PM – 8:00 PM)",
    shortLabel: "5 PM – 8 PM",
    period: "Evening",
    cutoffHourIST: 19,
  },
];

const IST_TIMEZONE = "Asia/Kolkata";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const WEEKDAY_INDEX_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export interface ISTParts {
  weekdayIndex: number;
  weekdayShort: string;
  year: number;
  monthIndex: number;
  monthShort: string;
  day: number;
  hour: number;
  minute: number;
  isoDate: string;
}

export function getISTParts(date: Date = new Date()): ISTParts {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: IST_TIMEZONE,
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== "literal") {
      map[part.type] = part.value;
    }
  }

  let hour = Number(map.hour ?? 0);
  if (hour === 24) hour = 0;

  const year = Number(map.year ?? 2026);
  const monthShort = map.month ?? "Jan";
  const monthIndex = Math.max(
    0,
    MONTH_NAMES.indexOf(monthShort as (typeof MONTH_NAMES)[number])
  );
  const day = Number(map.day ?? 1);
  const minute = Number(map.minute ?? 0);
  const weekdayShort = map.weekday ?? "Mon";
  const weekdayIndex = WEEKDAY_INDEX_MAP[weekdayShort] ?? 1;

  const mm = String(monthIndex + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");

  return {
    weekdayIndex,
    weekdayShort,
    year,
    monthIndex,
    monthShort,
    day,
    hour,
    minute,
    isoDate: `${year}-${mm}-${dd}`,
  };
}

/**
 * 6-state split-shift IST status engine:
 * - Sunday: Closed today · Opens Monday 11:00 AM
 * - Mon–Sat < 11:00 AM: Opens today at 11:00 AM
 * - Mon–Sat 11:00 AM – 1:14 PM: Open now · Morning session till 2:00 PM
 * - Mon–Sat 1:15 PM – 1:59 PM: Morning closing at 2:00 PM · Evening opens 5:00 PM
 * - Mon–Sat 2:00 PM – 4:59 PM: Afternoon break · Reopens at 5:00 PM
 * - Mon–Sat 5:00 PM – 7:59 PM: Open now · Evening session till 8:00 PM
 * - Mon–Sat 8:00 PM onwards: Closed for today · Opens next working day 11:00 AM
 */
export function getClinicLiveStatus(now: Date = new Date()): ClinicLiveStatus {
  const { weekdayIndex, hour, minute } = getISTParts(now);

  if (weekdayIndex === 0) {
    return {
      tone: "closed",
      isOpen: false,
      label: "Closed today · Opens Monday 11:00 AM",
      compactLabel: "Closed · Opens Mon 11 AM",
      isTodayClosedForBooking: true,
    };
  }

  if (hour < 11) {
    return {
      tone: "closed",
      isOpen: false,
      label: "Opens today at 11:00 AM",
      compactLabel: "Opens 11:00 AM",
      isTodayClosedForBooking: false,
    };
  }

  if (hour < 13 || (hour === 13 && minute < 15)) {
    return {
      tone: "open",
      isOpen: true,
      label: "Open now · Morning session till 2:00 PM",
      compactLabel: "Open till 2:00 PM",
      isTodayClosedForBooking: false,
    };
  }

  if (hour === 13 && minute >= 15) {
    return {
      tone: "closing-soon",
      isOpen: true,
      label: "Morning closing at 2:00 PM · Evening opens 5:00 PM",
      compactLabel: "Closes 2 PM · Opens 5 PM",
      isTodayClosedForBooking: false,
    };
  }

  if (hour >= 14 && hour < 17) {
    return {
      tone: "closed",
      isOpen: false,
      label: "Afternoon break · Reopens at 5:00 PM",
      compactLabel: "Reopens 5:00 PM",
      isTodayClosedForBooking: false,
    };
  }

  if (hour >= 17 && hour < 20) {
    return {
      tone: "open",
      isOpen: true,
      label: "Open now · Evening session till 8:00 PM",
      compactLabel: "Open till 8:00 PM",
      isTodayClosedForBooking: hour >= 19,
    };
  }

  return {
    tone: "closed",
    isOpen: false,
    label: "Closed for today · Opens next working day 11:00 AM",
    compactLabel: "Closed · Opens 11 AM",
    isTodayClosedForBooking: true,
  };
}

/**
 * Generates the next 6 open working days in IST (automatically skipping Sundays).
 * Always preserves weekday short name (e.g. WED, THU) alongside optional Today/Tmrw tag.
 */
export function getNextOpenDays(
  now: Date = new Date(),
  count: number = 6
): BookableDay[] {
  const istNow = getISTParts(now);
  const todayUtcMs = Date.UTC(istNow.year, istNow.monthIndex, istNow.day);

  const weekdayFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "short",
  });
  const weekdayLongFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "long",
  });

  const days: BookableDay[] = [];
  let offset = 0;

  while (days.length < count && offset < 21) {
    const candidate = new Date(todayUtcMs + offset * 86_400_000);
    const utcDay = candidate.getUTCDay();

    if (utcDay !== 0) {
      const y = candidate.getUTCFullYear();
      const m = candidate.getUTCMonth();
      const d = candidate.getUTCDate();

      const weekdayShort = weekdayFormatter.format(candidate);
      const weekdayFull = weekdayLongFormatter.format(candidate);
      const monthShort = MONTH_NAMES[m] ?? "Jan";
      const dayNumber = String(d);
      const isoDate = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

      days.push({
        isoDate,
        weekdayShort: weekdayShort.toUpperCase(),
        weekdayFull,
        dayNumber,
        monthShort,
        fullLabel: `${weekdayFull}, ${dayNumber} ${monthShort}`,
        isToday: offset === 0,
        isTomorrow: offset === 1,
      });
    }

    offset += 1;
  }

  return days;
}

export function isSlotPastForDay(
  day: BookableDay | undefined,
  slot: TimeSlotWindow,
  now: Date = new Date()
): boolean {
  if (!day || !day.isToday) return false;
  const { hour } = getISTParts(now);
  return hour >= slot.cutoffHourIST;
}

/**
 * Picks the first non-disabled date and session in IST so a visitor never lands
 * on a disabled slot. If Today has both sessions past (IST hour >= 19), defaults
 * to the next open working day and its Morning Session.
 */
export function getRecommendedDayAndSlot(now: Date = new Date()): {
  dayIso: string;
  slotId: TimeSlotId;
} {
  const days = getNextOpenDays(now, 6);
  for (const day of days) {
    const availableSlot = CLINIC_TIME_SLOTS.find(
      (slot) => !isSlotPastForDay(day, slot, now)
    );
    if (availableSlot) {
      return { dayIso: day.isoDate, slotId: availableSlot.id };
    }
  }

  return {
    dayIso: days[0]?.isoDate ?? "",
    slotId: "morning",
  };
}
