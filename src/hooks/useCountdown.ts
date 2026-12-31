import { useEffect, useState } from "react";

export interface CountdownParts {
  hours: number;
  minutes: number;
  seconds: number;
  hoursLabel: string;
  minutesLabel: string;
  secondsLabel: string;
}

function pad2(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

/** Tempo restante até as 23:59:59 do dia local (não reinicia a cada recarga de página). */
export function getRemainingUntilEndOfDay(now: Date = new Date()): CountdownParts {
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  const diffMs = Math.max(0, end.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    hours,
    minutes,
    seconds,
    hoursLabel: pad2(hours),
    minutesLabel: pad2(minutes),
    secondsLabel: pad2(seconds),
  };
}

export function useDayCountdown(enabled = true): CountdownParts {
  const [parts, setParts] = useState<CountdownParts>(() => getRemainingUntilEndOfDay());

  useEffect(() => {
    if (!enabled) return;
    setParts(getRemainingUntilEndOfDay());
    const id = setInterval(() => {
      setParts(getRemainingUntilEndOfDay());
    }, 1000);
    return () => clearInterval(id);
  }, [enabled]);

  return parts;
}
