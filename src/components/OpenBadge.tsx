"use client";

import { useEffect, useState } from "react";
import {
  getNowInCdmx,
  getOpenStatus,
  openStatusText,
  type OpenStatus,
} from "../lib/hours";
import type { WeekHours } from "../lib/businesses";

export default function OpenBadge({ hours }: { hours: WeekHours | null }) {
  const [status, setStatus] = useState<OpenStatus>({ state: "unknown" });

  useEffect(() => {
    const update = () => setStatus(getOpenStatus(hours, getNowInCdmx()));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, [hours]);

  if (status.state === "unknown") {
    return (
      <span className="badge badge-unknown">
        Horarios no publicados en Google — consúltalos por WhatsApp
      </span>
    );
  }

  return (
    <span className={`badge ${status.state === "open" ? "badge-open" : "badge-closed"}`}>
      <span className="dot" aria-hidden="true" />
      {openStatusText(status)}
    </span>
  );
}
