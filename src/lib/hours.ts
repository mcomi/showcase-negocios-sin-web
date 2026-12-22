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

/** Minutos desde medianoche -> "9:00" / "19:30" (24 h, como en la muestra). */
export function formatTime24(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${h}:${String(m).padStart(2, "0")}`;
}

function intervalsKey(intervals: Interval[]): string {
  return intervals.map((iv) => `${iv.open}-${iv.close}`).join(",");
}

function intervalsText24(intervals: Interval[]): string {
  if (intervals.length === 0) return "cerrado";
  return intervals
    .map((iv) =>
      iv.open === 0 && iv.close >= 1440
        ? "abierto 24 horas"
        : `de ${formatTime24(iv.open)} a ${formatTime24(iv.close)}`,
    )
    .join(" y ");
}

/** Resumen corto: "Lunes a sábado de 11:00 a 19:30. Domingo cerrado." */
export function summarizeHours(hours: WeekHours | null): string {
  if (hours === null) return "Horarios no publicados en Google. Consúltalos por WhatsApp.";
  const groups: { from: DayKey; to: DayKey; key: string; intervals: Interval[] }[] = [];
  for (const day of DAY_ORDER) {
    const intervals = hours[day] ?? [];
    const key = intervalsKey(intervals);
    const last = groups[groups.length - 1];
    if (last && last.key === key) {
      last.to = day;
    } else {
      groups.push({ from: day, to: day, key, intervals });
    }
  }
  const sentences = groups.map((g) => {
    const from = DAY_LABELS[g.from];
    const days =
      g.from === g.to
        ? from
        : DAY_ORDER.indexOf(g.to) - DAY_ORDER.indexOf(g.from) === 1
          ? `${from} y ${DAY_LABELS[g.to].toLowerCase()}`
          : `${from} a ${DAY_LABELS[g.to].toLowerCase()}`;
    return `${days} ${intervalsText24(g.intervals)}.`;
  });
  if (groups.length === 1) return `Todos los días ${intervalsText24(groups[0].intervals)}.`;
  return sentences.join(" ");
}
