import { useEffect, useState } from 'react';

export interface BusinessStatus {
  isOpen: boolean;
  label: string;
  shortLabel: string;
  detail: string;
  currentTimeFormatted: string;
}

export const BUSINESS_HOURS_SCHEDULE = [
  { days: 'Seg a Sex', hours: '17h às 23h' },
  { days: 'Sáb e Dom', hours: '11h às 23h' },
] as const;

/**
 * Single authoritative function calculating live Open/Closed status
 * in America/Sao_Paulo timezone based strictly on official hours:
 * - Monday to Friday: 17:00 to 23:00
 * - Saturday and Sunday: 11:00 to 23:00
 */
export function getBusinessStatus(date: Date = new Date()): BusinessStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  let hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  if (hour === 24) hour = 0;

  const totalMinutes = hour * 60 + minute;
  const isWeekend = weekday === 'Sat' || weekday === 'Sun';
  const openHour = isWeekend ? 11 : 17;
  const closeHour = 23;

  const currentTimeFormatted = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  const isOpen = totalMinutes >= openHour * 60 && totalMinutes < closeHour * 60;

  if (isOpen) {
    return {
      isOpen: true,
      label: 'Aberto agora',
      shortLabel: 'Aberto',
      detail: 'Fecha às 23h',
      currentTimeFormatted,
    };
  }

  // Closed — calculate exact next opening
  let detail: string;
  if (totalMinutes < openHour * 60) {
    detail = isWeekend ? 'Abre hoje às 11h' : 'Abre hoje às 17h';
  } else {
    // At or after 23:00 → opens tomorrow
    const tomorrowIsWeekend = weekday === 'Fri' || weekday === 'Sat';
    detail = tomorrowIsWeekend ? 'Abre amanhã às 11h' : 'Abre amanhã às 17h';
  }

  return {
    isOpen: false,
    label: 'Fechado agora',
    shortLabel: 'Fechado',
    detail,
    currentTimeFormatted,
  };
}

/** React hook keeping live Open/Closed status updated every 30 seconds */
export function useBusinessStatus(): BusinessStatus {
  const [status, setStatus] = useState<BusinessStatus>(() => getBusinessStatus());

  useEffect(() => {
    const sync = () => setStatus(getBusinessStatus());
    sync();
    const timer = window.setInterval(sync, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return status;
}
