import { useEffect, useState } from "react";

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isLive: boolean;
}

function compute(targetMs: number): CountdownParts {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
      isLive: true,
    };
  }
  const seconds = Math.floor(diff / 1000) % 60;
  const minutes = Math.floor(diff / (1000 * 60)) % 60;
  const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  return { days, hours, minutes, seconds, totalMs: diff, isLive: false };
}

export function useCountdown(targetISO: string): CountdownParts {
  const targetMs = new Date(targetISO).getTime();
  const [parts, setParts] = useState<CountdownParts>(() => compute(targetMs));

  useEffect(() => {
    setParts(compute(targetMs));
    const id = window.setInterval(() => setParts(compute(targetMs)), 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  return parts;
}
