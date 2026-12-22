import {
  DAY_LABELS,
  DAY_ORDER,
  type DayKey,
  type Interval,
  type WeekHours,
} from "./businesses";

/** Minutos desde medianoche -> "10:00 a. m." / "7:30 p. m." */
export function formatTime(minutes: number): string {
  const h24 = Math.floor(minutes / 60);
  const m = minutes % 60;
  const period = h24 < 12 ? "a. m." : "p. m.";
  let h12 = h24 % 12;
  if (h12 === 0) h12 = 12;
  return `${h12}:${String(m).padStart(2, "0")} ${period}`;
}

export function formatInterval(iv: Interval): string {
  if (iv.open === 0 && iv.close >= 1440) return "Abierto 24 horas";
  return `${formatTime(iv.open)} – ${formatTime(iv.close)}`;
}

export function formatDayHours(intervals: Interval[]): string {
  if (intervals.length === 0) return "Cerrado";
  return intervals.map(formatInterval).join(" y ");
}

const EN_WEEKDAY_TO_KEY: Record<string, DayKey> = {
  Mon: "monday",
  Tue: "tuesday",
  Wed: "wednesday",
  Thu: "thursday",
  Fri: "friday",
  Sat: "saturday",
  Sun: "sunday",
};

export interface NowInCdmx {
  day: DayKey;
  minutes: number;
}

/** Hora actual en America/Mexico_City (la zona de los negocios). */
export function getNowInCdmx(date = new Date()): NowInCdmx {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Mexico_City",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(date);

  let weekday = "Mon";
  let hour = 0;
  let minute = 0;
  for (const p of parts) {
    if (p.type === "weekday") weekday = p.value;
    if (p.type === "hour") hour = parseInt(p.value, 10) % 24;
    if (p.type === "minute") minute = parseInt(p.value, 10);
  }
  return { day: EN_WEEKDAY_TO_KEY[weekday] ?? "monday", minutes: hour * 60 + minute };
}

export type OpenStatus =
  | { state: "open"; closesAt: number }
  | { state: "closed"; nextDay: DayKey; nextOpenAt: number }
  | { state: "unknown" };

/** Estado abierto/cerrado para unos horarios dados, en hora de CDMX. */
export function getOpenStatus(hours: WeekHours | null, now: NowInCdmx): OpenStatus {
  if (hours === null) return { state: "unknown" };

  const today = hours[now.day] ?? [];
  for (const iv of today) {
    if (now.minutes >= iv.open && now.minutes < iv.close) {
      return { state: "open", closesAt: iv.close };
    }
  }

  // Buscar la próxima apertura en los siguientes 7 días.
  const startIdx = DAY_ORDER.indexOf(now.day);
  for (let offset = 0; offset < 7; offset++) {
    const day = DAY_ORDER[(startIdx + offset) % 7];
    const intervals = hours[day] ?? [];
    for (const iv of intervals) {
      if (offset === 0 && iv.open <= now.minutes) continue;
      return { state: "closed", nextDay: day, nextOpenAt: iv.open };
    }
  }
  return { state: "unknown" };
}

export function openStatusText(status: OpenStatus): string {
  if (status.state === "open") {
    if (status.closesAt >= 1440) return "Abierto ahora · Abierto 24 horas hoy";
    return `Abierto ahora · Cierra a las ${formatTime(status.closesAt)}`;
  }
  if (status.state === "closed") {
    return `Cerrado ahora · Abre ${DAY_LABELS[status.nextDay].toLowerCase()} a las ${formatTime(
      status.nextOpenAt,
    )}`;
  }
  return "Horarios no publicados";
}
