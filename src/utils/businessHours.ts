export interface ClinicStatus {
  isOpen: boolean;
  dayIndex: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  dayName: string;
  hour: number;
  minute: number;
  compactLabel: 'Aberto' | 'Fechado';
  detailedLabel: string;
  nextOpeningText: string;
}

const DAY_NAMES_PT: Record<number, string> = {
  0: 'domingo',
  1: 'segunda-feira',
  2: 'terça-feira',
  3: 'quarta-feira',
  4: 'quinta-feira',
  5: 'sexta-feira',
  6: 'sábado',
};

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const OPEN_HOUR = 8;
const CLOSE_HOUR = 18;
const OPEN_DAYS = new Set([2, 3, 4, 5, 6]); // Tuesday to Saturday

/**
 * Computes the real-time Open/Closed status in America/Sao_Paulo timezone.
 * Business hours: Tuesday to Saturday, 08:00 to 18:00. Sunday and Monday closed.
 */
export function getClinicStatus(now: Date = new Date()): ClinicStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayShort = parts.find((p) => p.type === 'weekday')?.value ?? 'Tue';
  const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const dayIndex = WEEKDAY_MAP[weekdayShort] ?? 2;
  const dayName = DAY_NAMES_PT[dayIndex];

  const isOpenDay = OPEN_DAYS.has(dayIndex);
  const minutesOfDay = hour * 60 + minute;
  const openMinutes = OPEN_HOUR * 60;
  const closeMinutes = CLOSE_HOUR * 60;

  const isOpen = isOpenDay && minutesOfDay >= openMinutes && minutesOfDay < closeMinutes;

  if (isOpen) {
    return {
      isOpen: true,
      dayIndex,
      dayName,
      hour,
      minute,
      compactLabel: 'Aberto',
      detailedLabel: 'Aberto agora • Fecha às 18:00',
      nextOpeningText: 'Fecha hoje às 18:00',
    };
  }

  let nextOpeningText: string;

  if (isOpenDay && minutesOfDay < openMinutes) {
    // Before 08:00 on an open day (Tue–Sat)
    nextOpeningText = 'Abre hoje às 08:00';
  } else {
    // Either after 18:00 on an open day, or Sunday/Monday
    let daysAhead = 1;
    let nextDay = (dayIndex + 1) % 7;
    while (!OPEN_DAYS.has(nextDay) && daysAhead < 7) {
      daysAhead += 1;
      nextDay = (dayIndex + daysAhead) % 7;
    }

    if (daysAhead === 1) {
      nextOpeningText = `Abre amanhã (${DAY_NAMES_PT[nextDay]}) às 08:00`;
    } else {
      nextOpeningText = `Abre ${DAY_NAMES_PT[nextDay]} às 08:00`;
    }
  }

  return {
    isOpen: false,
    dayIndex,
    dayName,
    hour,
    minute,
    compactLabel: 'Fechado',
    detailedLabel: `Fechado agora • ${nextOpeningText}`,
    nextOpeningText,
  };
}
